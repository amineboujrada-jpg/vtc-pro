-- Priorité 1 (sécurité) — durcissement des droits d'exécution
-- Déjà appliqué sur le projet vtc-pro (migration p1_securite_droits_fonctions).
-- Les fonctions admin_* contrôlent déjà is_admin() en interne ; anon n'y a déjà pas accès.
-- Les fonctions site_public, sites_public_list, site_reserver restent ouvertes à anon (pages publiques).
-- Réversible : GRANT EXECUTE ON FUNCTION public.rls_auto_enable() TO anon, authenticated;

REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.exam_on_signup() FROM PUBLIC, anon, authenticated;
ALTER FUNCTION public.protect_config() SET search_path = '';
