// VTC Rentable — Partager mon bilan (jour, semaine ou mois) en image.
// L'image est dessinée sur l'appareil (canvas) : rien n'est envoyé à un serveur. Seul ce que le chauffeur choisit de partager sort de l'appli.
const SHARE_SITE = "vtcrentable.com";
let shPer = "jour", shCur = null; // période choisie et dernier bilan calculé

function sharePeriod(kind) {
  const d = fromIso(curDate);
  if (kind === "semaine") {
    const mon = monday(d), sun = addDays(mon, 6);
    return { kind, from: iso(mon), to: iso(sun), label: "Semaine", titre: `Du ${pad(mon.getDate())}/${pad(mon.getMonth() + 1)} au ${pad(sun.getDate())}/${pad(sun.getMonth() + 1)}` };
  }
  if (kind === "mois") {
    const a = new Date(d.getFullYear(), d.getMonth(), 1), b = new Date(d.getFullYear(), d.getMonth() + 1, 0);
    return { kind, from: iso(a), to: iso(b), label: "Mois", titre: `${MOIS[d.getMonth()]} ${d.getFullYear()}` };
  }
  return { kind: "jour", from: curDate, to: curDate, label: "Jour", titre: d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) };
}

// Heures saisies sur la période (le total d'heures n'est pas renvoyé par periodTotals)
function shHours(from, to) {
  let h = 0;
  S.days.forEach(d => { if (d.date >= from && d.date <= to && v(d, "heures") > 0) h += v(d, "heures"); });
  return h;
}

// Image 1080 × 1080 aux couleurs de l'appli (thème sombre). VTC Rentable en petit, en bas.
function drawBilan(cv, p, t) {
  const W = 1080, H = 1080, c = cv.getContext("2d");
  cv.width = W; cv.height = H;
  const FG = "#F1F2F5", MUTED = "#9AA2B1", SURF = "#191C24", NET = "#3CCF7D", NEG = "#FF6B6B", ORANGE = "#F2A43A", BG = "#0F1116";
  const font = (w, s) => `${w} ${s}px -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`;

  c.fillStyle = BG; c.fillRect(0, 0, W, H);

  // Marque : « VTC » blanc avec soulignement orange, comme le logo
  c.fillStyle = FG; c.font = font(800, 76); c.textBaseline = "alphabetic"; c.textAlign = "left";
  c.fillText("VTC", 80, 140);
  const lw = c.measureText("VTC").width;
  c.fillStyle = ORANGE; c.fillRect(80, 156, lw, 9);
  c.fillStyle = FG; c.font = font(700, 44); c.fillText("Rentable", 80 + lw + 24, 140);

  // Période et nombre de jours travaillés
  c.textAlign = "right";
  c.fillStyle = MUTED; c.font = font(600, 34); c.fillText(p.label.toUpperCase(), W - 80, 120);
  c.fillStyle = FG; c.font = font(600, 36); c.fillText(p.titre, W - 80, 170);
  c.fillStyle = MUTED; c.font = font(500, 30); c.fillText(`${t.jours} jour${t.jours > 1 ? "s" : ""} travaillé${t.jours > 1 ? "s" : ""}`, W - 80, 215);
  c.textAlign = "left";

  // Revenu net : le chiffre principal
  c.fillStyle = MUTED; c.font = font(500, 38); c.fillText("Revenu net", 80, 330);
  const net = Math.round(t.net), txt = net.toLocaleString("fr-FR") + " €";
  let size = 240; c.font = font(800, size);
  while (c.measureText(txt).width > 920 && size > 120) { size -= 10; c.font = font(800, size); }
  c.fillStyle = net < 0 ? NEG : NET; c.fillText(txt, 80, 330 + size * 0.85);

  // Tuiles : deux lignes de trois, toujours les mêmes emplacements (« – » si pas de donnée)
  const tile = (x, y, w, h, lab, val) => {
    c.fillStyle = SURF; c.fillRect(x, y, w, h);
    c.fillStyle = MUTED; c.font = font(500, 28); c.fillText(lab, x + 28, y + 48);
    c.fillStyle = FG; c.font = font(700, 46); c.fillText(val, x + 28, y + 104);
  };
  const dash = x => (x == null ? "–" : x);
  const rowA = [["Chiffre d'affaires", eur0(t.ca)], ["Charges", eur0(t.charges)], ["Heures", t.heures ? fmtH(t.heures) : "–"]];
  const rowB = [["€ / heure", dash(t.eurH != null ? perKm(t.eurH) : null)], ["€ / km", dash(t.eurKm != null ? perKm(t.eurKm) : null)], ["Km", t.km ? Math.round(t.km).toLocaleString("fr-FR") : "–"]];
  const gap = 20, w = (920 - 2 * gap) / 3;
  rowA.forEach(([l, v], i) => tile(80 + i * (w + gap), 400, w, 130, l, v));
  rowB.forEach(([l, v], i) => tile(80 + i * (w + gap), 550, w, 130, l, v));

  // Pied : site
  c.fillStyle = FG; c.font = font(700, 40); c.fillText(SHARE_SITE, 80, H - 80);
  c.fillStyle = MUTED; c.font = font(500, 28); c.textAlign = "right";
  c.fillText("Estimation d'après mes saisies", W - 80, H - 80);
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
  shPer = kind || shPer;
  openSheet(`
    <h3>Partager mon bilan</h3>
    <div class="seg seg3" role="radiogroup" aria-label="Période">
      ${[["jour", "Jour"], ["semaine", "Semaine"], ["mois", "Mois"]].map(([id, l]) => `<button type="button" role="radio" data-per="${id}" aria-checked="${shPer === id}">${l}</button>`).join("")}
    </div>
    <img id="shImg" alt="Aperçu de l'image à partager" style="width:100%;border-radius:14px;margin:14px 0;display:block">
    <p class="note" id="shNote"></p>
    <div class="stack">
      <button class="btn primary" id="shNative" type="button">Partager l'image</button>
      <button class="btn ghost" id="shDl" type="button">Télécharger l'image</button>
    </div>
    <p class="note">Sur téléphone, « Partager l'image » ouvre WhatsApp, Facebook ou une autre appli avec l'image jointe. Sur ordinateur, télécharge l'image puis joins-la dans WhatsApp ou Facebook.</p>`, "shNative");

  document.querySelectorAll("#sheet [data-per]").forEach(b => (b.onclick = () => renderShare(b.dataset.per)));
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

$("shareBtn").onclick = () => openShare(shPer);
