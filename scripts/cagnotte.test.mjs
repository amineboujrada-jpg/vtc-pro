// Tests de la cagnotte : node --test scripts/cagnotte.test.mjs
// Charge les vraies fonctions du dépôt (utils.js, la partie « depShare » de pdf.js, cagnotte.js) dans un contexte isolé.
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { test } from "node:test";
import assert from "node:assert/strict";

const read = f => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const utils = read("js/utils.js");
const pdf = read("js/pdf.js");
// De WEEKLY_DEP jusqu'à periodTotals : les règles de répartition des charges de la semaine
const slice = pdf.slice(pdf.indexOf("const WEEKLY_DEP"), pdf.indexOf("function periodTotals"));
const ctx = createContext({ console });
runInContext(utils + "\n" + slice + "\n" + read("js/cagnotte.js") + "\n;this.cagnotte = cagnotte; this.estHorsCharges = estHorsCharges;", ctx);
const { cagnotte, estHorsCharges } = ctx;

// Une semaine complète (lundi 2026-11-30 → dimanche 2026-12-06), charges URSSAF et impôt
const semaine = [
  { id: "urssaf-2026-12-06", date: "2026-12-06", cat: "Cotisations URSSAF", montant: 120 },
  { id: "ir-2026-12-06", date: "2026-12-06", cat: "Impôt", montant: 9 }
];

test("rien de dû ni versé : reste à zéro", () => {
  const c = cagnotte([], "2026-12-01");
  assert.deepEqual({ du: c.du, verse: c.verse, reste: c.reste }, { du: 0, verse: 0, reste: 0 });
});

test("versement déduit du dû", () => {
  const deps = [...semaine, { id: "vers-1", date: "2026-12-01", cat: "Versement URSSAF", montant: 100 }];
  const c = cagnotte(deps, "2026-12-06");
  assert.equal(c.du, 129);
  assert.equal(c.verse, 100);
  assert.equal(c.reste, 29);
});

test("le versement n'est pas compté comme charge", () => {
  assert.equal(estHorsCharges({ cat: "Versement URSSAF" }), true);
  assert.equal(estHorsCharges({ cat: "Démarrage" }), true);
  assert.equal(estHorsCharges({ cat: "Cotisations URSSAF" }), false);
});

test("semaine en cours : seulement les jours écoulés", () => {
  // Au mercredi 2026-12-02 : 3 jours sur 7 de la semaine (lundi 30/11 à mercredi 2/12, dont 1 et 2 décembre)
  const c = cagnotte(semaine, "2026-12-02");
  assert.equal(c.du, r(129 * 3 / 7));
});

test("versement supérieur au dû : reste négatif (trop-versé)", () => {
  const deps = [...semaine, { id: "vers-2", date: "2026-12-06", cat: "Versement URSSAF", montant: 200 }];
  assert.equal(cagnotte(deps, "2026-12-06").reste, -71);
});

test("versement dans le futur : pas encore compté", () => {
  const deps = [{ id: "vers-3", date: "2026-12-20", cat: "Versement URSSAF", montant: 50 }];
  assert.equal(cagnotte(deps, "2026-12-06").verse, 0);
});

function r(x) { return Math.round(x * 100) / 100; }
