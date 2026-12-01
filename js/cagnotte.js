// VTC Rentable — Cagnotte : ce qui reste à verser à l'URSSAF et aux impôts (auto-entrepreneur)
"use strict";

// Un versement est un paiement fait hors de l'appli, noté ici pour réduire la cagnotte.
// Il est rangé dans les dépenses sous sa propre catégorie : il ne compte jamais comme charge.
const VERSEMENT_CAT = "Versement URSSAF";
// Ce qui est dû : les lignes automatiques par semaine (URSSAF et versement libératoire), calculées sur les recettes saisies.
const CAGNOTTE_ID = /^(urssaf|ir)-/;
// Les dépenses qui ne comptent ni dans les charges ni dans le revenu net
const estHorsCharges = x => x.cat === "Démarrage" || x.cat === VERSEMENT_CAT;

// Montant dû jusqu'à « today » : une semaine en cours ne compte que les jours écoulés (depShare fait le prorata).
function cagnotteDu(deps, today) {
  return deps.reduce((a, x) => a + (CAGNOTTE_ID.test(x.id || "") ? depShare(x, "0000-01-01", today) : 0), 0);
}
// Versements faits jusqu'à « today »
function cagnotteVerse(deps, today) {
  return deps.reduce((a, x) => a + (x.cat === VERSEMENT_CAT && x.date <= today ? x.montant : 0), 0);
}
// { du, verse, reste } ; reste négatif = trop-versé
function cagnotte(deps, today) {
  const du = r2(cagnotteDu(deps, today)), verse = r2(cagnotteVerse(deps, today));
  return { du, verse, reste: r2(du - verse) };
}

function renderCagnotte() {
  const box = $("cagnotte"); if (!box) return;
  if (cfg().statut.type !== "auto") { box.innerHTML = ""; return; }
  const c = cagnotte(S.deps, todayIso());
  box.innerHTML = `<div class="sum cagnotte"><div class="lbl"><span>Cagnotte URSSAF et impôt</span></div>` +
    `<div class="net${c.reste < 0 ? " neg" : ""}">${eur0(c.reste)}</div>` +
    `<small>reste à verser · dû ${eur0(c.du)} · versé ${eur0(c.verse)}</small>` +
    `<div style="margin-top:8px"><button class="btn-add" id="cagAdd" type="button">+ Versement</button></div></div>`;
  $("cagAdd").onclick = openVersement;
}

function openVersement() {
  openSheet(`<h3>Nouveau versement</h3>
    <div class="cur">Le paiement se fait hors de l'appli ; tu le notes ici pour réduire la cagnotte.</div>
    <label class="fl" for="vDate">Date</label>
    <input id="vDate" class="small" type="date" value="${todayIso()}">
    <label class="fl" for="vMont">Montant (€)</label>
    <input id="vMont" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 300">
    <button class="btn primary" id="vOk" type="button" style="width:100%;margin-top:12px">Enregistrer le versement</button>`, "vMont");
  $("vOk").onclick = async () => {
    const m = parse($("vMont").value), date = $("vDate").value;
    if (!(m > 0)) { toast("Tape un montant", true); return; }
    if (!date) { toast("Indique la date", true); return; }
    const rec = { id: "vers-" + date + "-" + Date.now(), date, cat: VERSEMENT_CAT, grp: catGrp(VERSEMENT_CAT), desc: "Versement URSSAF / impôts", montant: r2(m) };
    try {
      await put("depenses", rec);
      S.deps = S.deps.concat(rec).sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
      closeSheet(); renderAll(); toast("Versement enregistré");
    } catch (e) { toast("Enregistrement impossible", true); }
  };
}
