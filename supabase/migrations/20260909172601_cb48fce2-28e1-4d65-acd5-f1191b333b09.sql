
REVOKE EXECUTE ON FUNCTION public.set_updated_at() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.tem_permissao(uuid, text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_staff(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.registrar_busca(text) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.registrar_acesso(uuid) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.minhas_sugestoes(uuid[]) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.minhas_coletas(uuid[]) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.marcar_vistas(uuid[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION public.tem_permissao(uuid, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_staff(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.registrar_busca(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.registrar_acesso(uuid) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.minhas_sugestoes(uuid[]) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.minhas_coletas(uuid[]) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.marcar_vistas(uuid[]) TO anon, authenticated;
