// VTC Rentable — Partager mon bilan (jour, semaine ou mois) en image.
// L'image est dessinée sur l'appareil (canvas) : rien n'est envoyé à un serveur. Seul ce que le chauffeur choisit de partager sort de l'appli.
const SHARE_SITE = "vtcrentable.com";
let shPer = "jour", shCur = null, shDate = null; // période choisie, dernier bilan calculé, date de référence (navigable dans la feuille)

function sharePeriod(kind) {
  const d = fromIso(shDate || curDate);
  if (kind === "semaine") {
    const mon = monday(d), sun = addDays(mon, 6);
    return { kind, from: iso(mon), to: iso(sun), label: "Semaine", titre: `Du ${pad(mon.getDate())}/${pad(mon.getMonth() + 1)} au ${pad(sun.getDate())}/${pad(sun.getMonth() + 1)}` };
  }
  if (kind === "mois") {
    const a = new Date(d.getFullYear(), d.getMonth(), 1), b = new Date(d.getFullYear(), d.getMonth() + 1, 0);
    return { kind, from: iso(a), to: iso(b), label: "Mois", titre: `${MOIS[d.getMonth()]} ${d.getFullYear()}` };
  }
  return { kind: "jour", from: iso(d), to: iso(d), label: "Jour", titre: d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) };
}

// Passe à la période précédente (-1) ou suivante (+1) : jour, semaine ou mois. Pas au-delà d'aujourd'hui.
function shStep(dir) {
  const d = fromIso(shDate || curDate);
  let n;
  if (shPer === "semaine") n = addDays(d, 7 * dir);
  else if (shPer === "mois") n = new Date(d.getFullYear(), d.getMonth() + dir, 1);
  else n = addDays(d, dir);
  if (dir > 0 && iso(n) > todayIso()) return;
  shDate = iso(n); renderShare(shPer);
}

// Heures saisies sur la période (le total d'heures n'est pas renvoyé par periodTotals)
function shHours(from, to) {
  let h = 0;
  S.days.forEach(d => { if (d.date >= from && d.date <= to && v(d, "heures") > 0) h += v(d, "heures"); });
  return h;
}

// Image 1080 × 1080 dans le style de l'onglet Mise à jour : fond sombre, cartes arrondies, vert pour le net.
function drawBilan(cv, p, t) {
  const W = 1080, H = 1080, c = cv.getContext("2d");
  cv.width = W; cv.height = H;
  const BG = "#0F1116", SURF = "#191C24", SURF2 = "#222632", LINE = "#2C3140", FG = "#F1F2F5", MUTED = "#9AA2B1",
    NET = "#3CCF7D", NEG = "#FF6B6B", ORANGE = "#F2A43A", ACCENT = "#4A78F0";
  const font = (w, s) => `${w} ${s}px -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`;
  const rr = (x, y, w, h, r, fill, stroke) => {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
  };

  c.fillStyle = BG; c.fillRect(0, 0, W, H);
  c.textBaseline = "alphabetic"; c.textAlign = "left";

  // En-tête : marque à gauche, période à droite (même logique que la barre de jour de l'appli)
  c.fillStyle = FG; c.font = font(800, 60); c.fillText("VTC", 64, 110);
  const lw = c.measureText("VTC").width;
  c.fillStyle = ORANGE; c.fillRect(64, 124, lw, 7);
  c.fillStyle = FG; c.font = font(700, 40); c.fillText("Rentable", 64 + lw + 16, 110);
  const pl = p.label.toUpperCase();
  c.font = font(700, 30); const pw = c.measureText(pl).width + 40;
  rr(W - 64 - pw, 66, pw, 56, 28, SURF2, LINE);
  c.fillStyle = ACCENT; c.fillText(pl, W - 64 - pw + 20, 104);

  // Titre de la période
  c.fillStyle = FG; c.font = font(800, 58); c.fillText(p.titre, 64, 210);
  c.fillStyle = MUTED; c.font = font(500, 32); c.fillText(`${t.jours} jour${t.jours > 1 ? "s" : ""} travaillé${t.jours > 1 ? "s" : ""}`, 64, 258);

  // Carte principale : revenu net
  rr(64, 290, W - 128, 330, 40, SURF, LINE);
  c.fillStyle = MUTED; c.font = font(700, 30); c.fillText("REVENU NET", 110, 344);
  const net = Math.round(t.net), txt = net.toLocaleString("fr-FR") + " €";
  let size = 230; c.font = font(800, size);
  while (c.measureText(txt).width > W - 240 && size > 110) { size -= 10; c.font = font(800, size); }
  c.fillStyle = net < 0 ? NEG : NET; c.fillText(txt, 110, 520);
  c.fillStyle = MUTED; c.font = font(500, 32);
  c.fillText(`CA ${eur0(t.ca)}  ·  Charges ${eur0(t.charges)}`, 110, 576);

  // Quatre cartes : €/h, €/km, heures, km (« – » si pas saisi)
  const kpis = [
    ["€ / HEURE", t.eurH != null ? perKm(t.eurH) : "–"],
    ["€ / KM", t.eurKm != null ? perKm(t.eurKm) : "–"],
    ["HEURES", t.heures ? fmtH(t.heures) : "–"],
    ["KM", t.km ? Math.round(t.km).toLocaleString("fr-FR") + " km" : "–"],
  ];
  const gap = 20, kw = (W - 128 - gap) / 2, kh = 150;
  kpis.forEach(([l, val], i) => {
    const x = 64 + (i % 2) * (kw + gap), y = 650 + Math.floor(i / 2) * (kh + gap);
    rr(x, y, kw, kh, 32, SURF, LINE);
    c.fillStyle = MUTED; c.font = font(700, 26); c.fillText(l, x + 36, y + 50);
    c.fillStyle = FG; c.font = font(800, 58); c.fillText(val, x + 36, y + 110);
  });

  // Pied : site en couleur de l'appli, sous les cartes (sans chevauchement)
  c.fillStyle = ACCENT; c.font = font(800, 44); c.fillText(SHARE_SITE, 64, H - 50);
  c.fillStyle = MUTED; c.font = font(500, 26); c.textAlign = "right";
  c.fillText("Estimation d'après mes saisies", W - 64, H - 50);
  c.textAlign = "left";
}

function shBilan(kind) {
  const p = sharePeriod(kind), t = periodTotals(p.from, p.to);
  t.heures = shHours(p.from, p.to);
  const cv = document.createElement("canvas"); drawBilan(cv, p, t);
  return { cv, p, t };
}
const shToBlob = cv => new Promise(r => cv.toBlob(r, "image/png"));
const shText = (p, t) => {
  const parts = [`Mon ${p.label.toLowerCase()} : ${eur0(t.net)} nets`];
  if (t.eurH != null) parts.push(`${perKm(t.eurH)} / h`);
  return parts.join(" · ") + ` — calculé avec VTC Rentable (${SHARE_SITE})`;
};
function shDownload(blob, name) {
  const url = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

// Feuille de partage : choix de la période, aperçu de l'image, puis l'envoi de l'image
function openShare(kind) {
  shPer = kind || shPer; shDate = curDate; // on part de la date affichée dans l'appli, puis on peut la changer dans la feuille
  openSheet(`
    <h3>Partager mon bilan</h3>
    <div class="seg seg3" role="radiogroup" aria-label="Période">
      ${[["jour", "Jour"], ["semaine", "Semaine"], ["mois", "Mois"]].map(([id, l]) => `<button type="button" role="radio" data-per="${id}" aria-checked="${shPer === id}">${l}</button>`).join("")}
    </div>
    <div class="shnav" style="display:grid;grid-template-columns:48px 1fr 48px;align-items:center;gap:8px;margin:12px 0 4px">
      <button class="icon-btn" id="shPrev" type="button" aria-label="Période précédente">‹</button>
      <div id="shTitre" style="text-align:center;font-weight:700;text-transform:capitalize"></div>
      <button class="icon-btn" id="shNext" type="button" aria-label="Période suivante">›</button>
    </div>
    <img id="shImg" alt="Aperçu de l'image à partager" style="width:100%;border-radius:18px;margin:14px 0;display:block">
    <p class="note" id="shNote"></p>
    <div class="stack">
      <button class="btn primary" id="shNative" type="button">Partager l'image</button>
      <button class="btn ghost" id="shDl" type="button">Télécharger l'image</button>
    </div>
    <p class="note">Sur téléphone, « Partager l'image » ouvre WhatsApp, Facebook ou une autre appli avec l'image jointe. Sur ordinateur, télécharge l'image puis joins-la dans WhatsApp ou Facebook.</p>`, "shNative");

  document.querySelectorAll("#sheet [data-per]").forEach(b => (b.onclick = () => renderShare(b.dataset.per)));
  $("shPrev").onclick = () => shStep(-1);
  $("shNext").onclick = () => shStep(1);
  $("shNative").onclick = shNative;
  $("shDl").onclick = async () => { if (shCur) shDownload(await shToBlob(shCur.cv), `vtc-rentable-${shCur.p.kind}.png`); };
  renderShare(shPer);
}

function renderShare(kind) {
  shPer = kind; shCur = shBilan(kind);
  document.querySelectorAll("#sheet [data-per]").forEach(b => b.setAttribute("aria-checked", String(b.dataset.per === kind)));
  $("shImg").src = shCur.cv.toDataURL("image/png");
  const vide = shCur.t.ca === 0 && shCur.t.charges === 0;
  $("shNote").textContent = vide ? "Rien à partager sur cette période : saisis d'abord tes recettes." : "";
  ["shNative", "shDl"].forEach(id => ($(id).disabled = vide));
  $("shTitre").textContent = shCur.p.titre;
  // Pas de période future au-delà d'aujourd'hui
  const nxt = shStepDate(1);
  $("shNext").disabled = nxt > todayIso();
}
// Date de la période suivante, sans bloquer (sert à désactiver le bouton « suivant »)
function shStepDate(dir) {
  const d = fromIso(shDate || curDate);
  const n = shPer === "semaine" ? addDays(d, 7 * dir) : shPer === "mois" ? new Date(d.getFullYear(), d.getMonth() + dir, 1) : addDays(d, dir);
  return iso(n);
}

async function shNative() {
  if (!shCur) return;
  const { cv, p, t } = shCur, name = `vtc-rentable-${p.kind}.png`;
  const blob = await shToBlob(cv);
  try {
    const file = new File([blob], name, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: "Mon bilan VTC Rentable", text: shText(p, t) });
      return;
    }
  } catch (e) { if (e && e.name === "AbortError") return; }
  shDownload(blob, name);
  toast("Partage direct indisponible ici : l'image est téléchargée", false);
}

// Bouton rond de partage, en bas de l'écran, au-dessus de la barre d'onglets (sur tous les écrans)
(function addShareFab() {
  if ($("shareBtn")) return;
  const b = document.createElement("button");
  b.id = "shareBtn"; b.type = "button"; b.className = "share-fab";
  b.setAttribute("aria-label", "Partager mon bilan en image");
  b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>`;
  b.onclick = () => openShare(shPer);
  document.body.appendChild(b);
})();
