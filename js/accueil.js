// VTC Rentable — Configuration à la création de compte
"use strict";

// ---------- Configuration du premier lancement : 6 étapes, obligatoires ----------
// Pas de croix ni de « Passer » : chaque étape doit être valide avant la suivante.
// Un nouveau compte n'a aucune charge automatique tant que la configuration n'est pas terminée.
// Le brouillon est gardé dans l'appareil : si l'appli se ferme, la configuration reprend à la même étape.
let onbShown = false;
const needsOnboarding = () => !!(S.cfg && S.cfg.onboarded === false);
const ONB_STEPS = ["Statut", "Véhicule", "Plateformes", "Carburant", "Détails du statut", "Vérification"];
const ONB_STATUTS = [
  ["salarie", "Salarié d'une société de rattachement", "Tu verses une commission chaque semaine"],
  ["auto", "Auto-entrepreneur", "Cotisations URSSAF sur ton chiffre d'affaires"],
  ["societe", "Société (SASU, EURL…)", "Tu mets de côté un % pour impôts et charges"]
];
const onbDefault = () => ({
  type: "", nom: "", commission: "", taux: "", provision: "",
  veh: "", carNom: "", carDate: todayIso(), carPrix: "", carAns: "3", carRev: "", loyer: "", periode: "mois", assurInclus: false,
  plats: Object.fromEntries(PLAT_CATALOG.map(p => [p.k, p.k === "uber" || p.k === "bolt"])),
  autre: "", prixL: "", conso: "", vl: false, acre: "non", acreFin: ""
});
const onbSlug = t => "p_" + t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "").slice(0, 20);

function openOnboarding() {
  onbShown = true;
  const saved = S.meta.onbDraft || {};
  let step = Number.isInteger(saved.step) && saved.step >= 0 && saved.step < ONB_STEPS.length ? saved.step : 0;
  const d = Object.assign(onbDefault(), saved.d || {});
  const persist = () => setMeta("onbDraft", { step, d }).catch(() => {});
  const statutLbl = t => (ONB_STATUTS.find(s => s[0] === t) || [, "–"])[1];

  // Recopie dans le brouillon les champs de l'étape affichée
  const read = () => {
    const val = (id, key) => { const el = $(id); if (el) d[key] = el.value; };
    if (step === 1) { val("oNom", "carNom"); val("oDate", "carDate"); val("oPrix", "carPrix"); val("oAns", "carAns"); val("oRev", "carRev"); val("oLoyer", "loyer"); if ($("oAss")) d.assurInclus = isOn("oAss"); }
    if (step === 2) { PLAT_CATALOG.forEach(p => (d.plats[p.k] = isOn("op-" + p.k))); val("oAutre", "autre"); }
    if (step === 3) { val("oPrixL", "prixL"); val("oConso", "conso"); }
    if (step === 4) { val("oRatNom", "nom"); val("oCom", "commission"); val("oTaux", "taux"); val("oProv", "provision"); if ($("oVl")) { d.vl = isOn("oVl"); val("oAcreFin", "acreFin"); } }
  };

  // Message d'erreur de l'étape, ou rien si elle est valide
  const check = () => {
    if (step === 0) return d.type ? null : "Choisis ton statut pour continuer.";
    if (step === 1) {
      if (!d.veh) return "Choisis si ta voiture est achetée ou en location.";
      if (d.veh === "location") return parse(d.loyer) > 0 ? null : "Tape le loyer de la voiture.";
      if (!d.carNom.trim()) return "Tape le nom de la voiture.";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d.carDate)) return "Choisis la date d'achat.";
      if (!(parse(d.carPrix) > 0)) return "Tape le prix d'achat.";
      const a = parse(d.carAns); if (!(a > 0 && a <= 20)) return "Tape une durée entre 1 et 20 ans.";
      const r = parse(d.carRev) || 0; if (r > 0 && r >= parse(d.carPrix)) return "La revente doit être inférieure au prix d'achat.";
      return null;
    }
    if (step === 2) {
      const t = d.autre.trim(); if (!t) return null;
      const k = onbSlug(t);
      return k === "p_" || allPlats().some(p => p.k === k || p.t.toLowerCase() === t.toLowerCase()) ? "Cette plateforme existe déjà." : null;
    }
    if (step === 3) {
      if (!(parse(d.prixL) > 0 && parse(d.prixL) < 10)) return "Tape le prix du litre.";
      if (d.conso.trim() && !(parse(d.conso) > 0 && parse(d.conso) <= 50)) return "La consommation doit être entre 0 et 50 L/100 km, ou laisse le champ vide.";
      return null;
    }
    if (step === 4) {
      if (d.type === "salarie") {
        if (!d.nom.trim()) return "Tape le nom de ta société de rattachement.";
        return parse(d.commission) > 0 ? null : "Tape la commission par semaine.";
      }
      if (d.type === "auto") {
        if (!(d.taux.trim() && parse(d.taux) >= 0 && parse(d.taux) <= 60)) return "Tape le taux de cotisations (entre 0 et 60).";
        if (d.acre !== "non" && !/^\d{4}-\d{2}-\d{2}$/.test(d.acreFin)) return "Indique la date de fin de l'ACRE.";
        return null;
      }
      return d.provision.trim() && parse(d.provision) >= 0 && parse(d.provision) <= 90 ? null : "Tape un pourcentage entre 0 et 90.";
    }
    return null;
  };

  const body = () => {
    if (step === 0) return `<h3>Ton statut</h3>
        <div class="cur">Ton statut détermine les charges calculées pour ton revenu net.</div>
        ${ONB_STATUTS.map(([id, t, s]) => `<button class="setlink onb-card" type="button" role="radio" data-st="${id}" aria-checked="${d.type === id}"><span class="stx"><b>${t}</b><small>${s}</small></span><span class="chev" aria-hidden="true">›</span></button>`).join("")}`;
    if (step === 1) return `<h3>Ta voiture</h3>
        <div class="seg two" role="radiogroup" aria-label="Véhicule">${[["achat", "Achetée"], ["location", "En location"]].map(([id, l]) => `<button type="button" role="radio" data-veh="${id}" aria-checked="${d.veh === id}">${l}</button>`).join("")}</div>
        <div id="onbAchat" ${d.veh === "achat" ? "" : "hidden"}>
          <label class="fl" for="oNom">Nom de la voiture</label>
          <input id="oNom" class="small" type="text" maxlength="40" autocomplete="off" placeholder="ex. Toyota Auris" value="${esc(d.carNom)}">
          <label class="fl" for="oDate">Date d'achat</label>
          <input id="oDate" class="small" type="date" value="${esc(d.carDate)}">
          <label class="fl" for="oPrix">Prix d'achat (€)</label>
          <input id="oPrix" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 9 122" value="${esc(d.carPrix)}">
          <label class="fl" for="oAns">Durée d'utilisation prévue (années)</label>
          <input id="oAns" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 3" value="${esc(d.carAns)}">
          <label class="fl" for="oRev">Prix de revente prévu (€, facultatif)</label>
          <input id="oRev" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 4 000" value="${esc(d.carRev)}">
        </div>
        <div id="onbLoc" ${d.veh === "location" ? "" : "hidden"}>
          <label class="fl" for="oLoyer">Loyer de la voiture (€)</label>
          <input id="oLoyer" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 900" value="${esc(d.loyer)}">
          <div class="seg two" role="radiogroup" aria-label="Loyer par">${[["mois", "/ mois"], ["semaine", "/ semaine"]].map(([id, l]) => `<button type="button" role="radio" data-per="${id}" aria-checked="${d.periode === id}">${l}</button>`).join("")}</div>
          ${tgl("oAss", d.assurInclus, "Assurance incluse dans la location", "pas de ligne assurance à part")}
        </div>`;
    if (step === 2) return `<h3>Tes plateformes</h3>
        <div class="cur">Coche celles avec lesquelles tu travailles. Course privée et pourboire restent toujours disponibles.</div>
        <div class="plist">${PLAT_CATALOG.map(p => tgl("op-" + p.k, d.plats[p.k], esc(p.t))).join("")}</div>
        <label class="fl" for="oAutre">Autre plateforme (facultatif)</label>
        <input id="oAutre" class="small" type="text" maxlength="20" autocomplete="off" placeholder="Nom de la plateforme" value="${esc(d.autre)}">`;
    if (step === 3) return `<h3>Ton carburant</h3>
        <div class="cur">Pour calculer le carburant de chaque journée au kilomètre.</div>
        <label class="fl" for="oPrixL">Prix du litre (€)</label>
        <input id="oPrixL" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 1,80" value="${esc(d.prixL)}">
        <label class="fl" for="oConso">Consommation (L/100 km)</label>
        <input id="oConso" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 5,5" value="${esc(d.conso)}">
        <div class="cur" style="margin-top:6px">Tu ne la connais pas ? Laisse vide : l'appli l'estimera à partir de tes pleins.</div>`;
    if (step === 4) {
      if (d.type === "salarie") return `<h3>Société de rattachement</h3>
          <label class="fl" for="oRatNom">Nom de la société</label>
          <input id="oRatNom" class="small" type="text" maxlength="30" autocomplete="off" placeholder="comme sur ton bon de commande Uber" value="${esc(d.nom)}">
          <label class="fl" for="oCom">Commission par semaine (€)</label>
          <input id="oCom" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 50" value="${esc(d.commission)}">`;
      if (d.type === "auto") return `<h3>Auto-entrepreneur</h3>
          <label class="fl" for="oTaux">Taux de cotisations URSSAF (%)</label>
          <input id="oTaux" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 24,6" value="${esc(d.taux)}">
          ${tgl("oVl", d.vl, "Versement libératoire", "1,7 % du CA, payé avec les cotisations")}
          <div class="pair-lbl" style="margin-top:14px">ACRE (aide à la création)</div>
          <div class="seg three" role="radiogroup" aria-label="ACRE">${[["non", "Pas d'ACRE"], ["50", "− 50 %"], ["25", "− 25 %"]].map(([id, l]) => `<button type="button" role="radio" data-acre="${id}" aria-checked="${d.acre === id}">${l}</button>`).join("")}</div>
          <div class="cur" style="margin-top:6px">La demande d'ACRE se fait au plus tard 60 jours après le début de l'activité.</div>
          <div id="onbAcreRow" ${d.acre === "non" ? "hidden" : ""}>
            <label class="fl" for="oAcreFin">ACRE jusqu'au</label>
            <input id="oAcreFin" class="small" type="date" value="${esc(d.acreFin)}">
          </div>`;
      return `<h3>Société</h3>
          <label class="fl" for="oProv">Part à mettre de côté pour impôts et charges (%)</label>
          <input id="oProv" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 25" value="${esc(d.provision)}">`;
    }
    // récapitulatif
    const platsOk = PLAT_CATALOG.filter(p => d.plats[p.k]).map(p => p.t).concat(d.autre.trim() ? [d.autre.trim()] : []);
    const detail = d.type === "salarie" ? `Commission ${esc(d.nom)} · ${esc(d.commission)} € / semaine`
      : d.type === "auto" ? `Cotisations URSSAF · ${esc(d.taux)} %${d.vl ? " · versement libératoire" : ""}${d.acre !== "non" ? " · ACRE −" + d.acre + " %" : ""}` : `Part de côté · ${esc(d.provision)} %`;
    const veh = d.veh === "location" ? `En location · ${esc(d.loyer)} € ${d.periode === "semaine" ? "/ semaine" : "/ mois"}`
      : `${esc(d.carNom)} · achetée ${esc(d.carPrix)} €`;
    return `<h3>C'est presque prêt</h3>
        <div class="cur">Vérifie tes réponses. Tu pourras tout modifier ensuite dans ☰.</div>
        <div class="list">
          <div class="item"><div>Statut<small>${statutLbl(d.type)} · ${detail}</small></div></div>
          <div class="item"><div>Voiture<small>${veh}</small></div></div>
          <div class="item"><div>Plateformes<small>${platsOk.length ? esc(platsOk.join(", ")) : "Course privée et pourboire uniquement"}</small></div></div>
          <div class="item"><div>Carburant<small>${esc(d.prixL)} € / litre · ${d.conso.trim() ? esc(d.conso) + " L/100 km" : "consommation estimée à partir des pleins"}</small></div></div>
        </div>`;
  };

  const nav = () => `<p class="onb-err" id="onbErr" hidden></p>
      <div class="stack" style="margin-top:12px">
        ${step === ONB_STEPS.length - 1 ? `<button class="btn primary" id="onbOk" type="button">Enregistrer</button>` : `<button class="btn primary" id="onbNext" type="button">Suivant</button>`}
        ${step > 0 ? `<button class="btn ghost" id="onbBack" type="button">‹ Retour</button>` : ""}
      </div>`;

  const wire = () => {
    const sh = $("sheet");
    // choix uniques : statut, véhicule, loyer
    sh.querySelectorAll("[data-st]").forEach(b => (b.onclick = () => { d.type = b.dataset.st; sh.querySelectorAll("[data-st]").forEach(x => x.setAttribute("aria-checked", String(x === b))); }));
    sh.querySelectorAll("[data-veh]").forEach(b => (b.onclick = () => {
      d.veh = b.dataset.veh; sh.querySelectorAll("[data-veh]").forEach(x => x.setAttribute("aria-checked", String(x === b)));
      $("onbAchat").hidden = d.veh !== "achat"; $("onbLoc").hidden = d.veh !== "location";
    }));
    sh.querySelectorAll("[data-per]").forEach(b => (b.onclick = () => { d.periode = b.dataset.per; sh.querySelectorAll("[data-per]").forEach(x => x.setAttribute("aria-checked", String(x === b))); }));
    sh.querySelectorAll("[data-acre]").forEach(b => (b.onclick = () => { d.acre = b.dataset.acre; sh.querySelectorAll("[data-acre]").forEach(x => x.setAttribute("aria-checked", String(x === b))); if ($("onbAcreRow")) $("onbAcreRow").hidden = d.acre === "non"; }));
    if (step === 4 && d.type === "auto" && $("oVl")) flip("oVl");
    if (step === 1 && $("oAss")) flip("oAss");
    if (step === 2) PLAT_CATALOG.forEach(p => flip("op-" + p.k));
    if ($("onbNext")) $("onbNext").onclick = next;
    if ($("onbOk")) $("onbOk").onclick = finish;
    if ($("onbBack")) $("onbBack").onclick = async () => { read(); step--; await persist(); render(); };
  };

  const render = () => {
    openSheet(`<div class="onb-steps" aria-hidden="true">${ONB_STEPS.map((_, i) => `<i class="${i < step ? "done" : i === step ? "cur" : ""}"></i>`).join("")}</div>
        <div class="onb-lbl">Étape ${step + 1} sur ${ONB_STEPS.length} · ${ONB_STEPS[step]}</div>
        ${body()}${nav()}`, null, { locked: true });
    wire();
  };

  const next = async () => {
    read();
    const e = check();
    if (e) { const el = $("onbErr"); el.textContent = e; el.hidden = false; return; }
    step++; await persist(); render();
  };

  const finish = async () => {
    read();
    const n = cfg(), monIso = iso(monday(new Date()));
    n.statut = { ...n.statut, type: d.type, depuis: monIso };
    if (d.type === "auto") {
      n.statut.taux = r2(parse(d.taux));
      n.statut.vl = !!d.vl;
      n.statut.acre = d.acre;
      n.statut.acreFin = d.acre !== "non" ? d.acreFin : "";
    }
    if (d.type === "societe") n.statut.provision = r2(parse(d.provision));
    n.rattach = d.type === "salarie" ? { on: true, nom: d.nom.trim(), montant: r2(parse(d.commission)), depuis: monIso } : { on: false, nom: "", montant: 0, depuis: monIso };
    if (d.veh === "location") n.vehicule = { ...n.vehicule, type: "location", loyer: r2(parse(d.loyer)), periode: d.periode, assurInclus: d.assurInclus, depuis: monIso };
    else {
      const car = { id: "car" + Date.now().toString(36), nom: d.carNom.trim(), date: d.carDate, prix: r2(parse(d.carPrix)), ans: r2(parse(d.carAns)), kmAchat: 0, revente: parse(d.carRev) > 0 ? r2(parse(d.carRev)) : 0 };
      n.vehicule = { ...n.vehicule, type: "achat", cars: n.vehicule.cars.concat(car), depuis: monIso };
    }
    n.plats = { ...n.plats, ...Object.fromEntries(PLAT_CATALOG.map(p => [p.k, !!d.plats[p.k]])) };
    if (d.autre.trim()) { const t = d.autre.trim().replace(/\s+/g, " "), k = onbSlug(t); n.custom = (n.custom || []).concat({ k, t }); n.plats[k] = true; }
    n.conso = parse(d.conso) > 0 ? r2(parse(d.conso)) : 0;
    n.onboarded = true;
    try {
      await setMeta("prixLitre", r2(parse(d.prixL) * 1000) / 1000);
      await saveCfg(n);
      // lignes automatiques de cette semaine recalculées avec les vraies réponses
      for (const x of S.deps.filter(x => x.auto && x.date >= monIso && /^(urssaf|ir|prov|rat)-/.test(x.id))) { await del("depenses", x.id); S.deps = S.deps.filter(q => q.id !== x.id); }
      await autoCharges(true);
      await setMeta("onbDraft", undefined);
      closeSheet(); renderAll(); toast("C'est réglé, bonne route !");
    } catch (_) { toast("Enregistrement impossible", true); }
  };

  render();
}
