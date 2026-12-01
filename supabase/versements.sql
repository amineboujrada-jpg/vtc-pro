-- VTC Rentable : versements faits à l'URSSAF et aux impôts (cagnotte des auto-entrepreneurs).
-- Ajoute le magasin « versements » à la table générique entries. Peut être exécuté plusieurs fois sans risque.
alter table public.entries drop constraint if exists entries_store_check;
alter table public.entries add constraint entries_store_check
  check (store in ('days','depenses','weeks','settings','resas','versements'));
