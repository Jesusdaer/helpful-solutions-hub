
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "own roles readable" ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins manage roles" ON public.user_roles FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.admin_permissoes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  email text,
  modulo text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, modulo)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.admin_permissoes TO authenticated;
GRANT ALL ON public.admin_permissoes TO service_role;
ALTER TABLE public.admin_permissoes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read own or admin perms" ON public.admin_permissoes FOR SELECT TO authenticated USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins manage perms" ON public.admin_permissoes FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE OR REPLACE FUNCTION public.tem_permissao(_user_id uuid, _modulo text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.has_role(_user_id, 'admin')
      OR EXISTS (SELECT 1 FROM public.admin_permissoes WHERE user_id = _user_id AND modulo = _modulo)
$$;

CREATE OR REPLACE FUNCTION public.is_staff(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.has_role(_user_id, 'admin')
      OR EXISTS (SELECT 1 FROM public.admin_permissoes WHERE user_id = _user_id)
$$;

CREATE OR REPLACE FUNCTION public.set_updated_at() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

CREATE TABLE public.setores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  descricao text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.setores TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.setores TO authenticated;
GRANT ALL ON public.setores TO service_role;
ALTER TABLE public.setores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "setores publicos" ON public.setores FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "setores admin" ON public.setores FOR ALL TO authenticated USING (public.tem_permissao(auth.uid(),'setores')) WITH CHECK (public.tem_permissao(auth.uid(),'setores'));

CREATE TABLE public.gestores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  setor_id uuid REFERENCES public.setores(id) ON DELETE CASCADE,
  nome text NOT NULL,
  ramal text,
  email text,
  atribuicoes text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.gestores TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.gestores TO authenticated;
GRANT ALL ON public.gestores TO service_role;
ALTER TABLE public.gestores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "gestores publicos" ON public.gestores FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "gestores admin" ON public.gestores FOR ALL TO authenticated USING (public.tem_permissao(auth.uid(),'setores')) WITH CHECK (public.tem_permissao(auth.uid(),'setores'));

CREATE TABLE public.solucoes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo text NOT NULL,
  resumo text,
  conteudo text NOT NULL DEFAULT '',
  palavras_chave text[] NOT NULL DEFAULT '{}',
  setor_id uuid REFERENCES public.setores(id) ON DELETE SET NULL,
  imagens jsonb NOT NULL DEFAULT '[]'::jsonb,
  referencias uuid[] NOT NULL DEFAULT '{}',
  acessos integer NOT NULL DEFAULT 0,
  publicada boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.solucoes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.solucoes TO authenticated;
GRANT ALL ON public.solucoes TO service_role;
ALTER TABLE public.solucoes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "solucoes publicas" ON public.solucoes FOR SELECT TO anon USING (publicada = true);
CREATE POLICY "solucoes staff leitura" ON public.solucoes FOR SELECT TO authenticated USING (publicada = true OR public.is_staff(auth.uid()));
CREATE POLICY "solucoes admin" ON public.solucoes FOR ALL TO authenticated USING (public.tem_permissao(auth.uid(),'solucoes')) WITH CHECK (public.tem_permissao(auth.uid(),'solucoes'));
CREATE TRIGGER solucoes_updated BEFORE UPDATE ON public.solucoes FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.documentos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  descricao text,
  arquivo_url text NOT NULL,
  ordem integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.documentos TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.documentos TO authenticated;
GRANT ALL ON public.documentos TO service_role;
ALTER TABLE public.documentos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "documentos publicos" ON public.documentos FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "documentos admin" ON public.documentos FOR ALL TO authenticated USING (public.tem_permissao(auth.uid(),'documentos')) WITH CHECK (public.tem_permissao(auth.uid(),'documentos'));

CREATE TABLE public.sugestoes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  texto text NOT NULL,
  ramal text,
  autor text,
  status text NOT NULL DEFAULT 'nova',
  resposta text,
  autor_token uuid NOT NULL DEFAULT gen_random_uuid(),
  lida_admin boolean NOT NULL DEFAULT false,
  vista_autor boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.sugestoes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.sugestoes TO authenticated;
GRANT ALL ON public.sugestoes TO service_role;
ALTER TABLE public.sugestoes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sugestoes envio publico" ON public.sugestoes FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "sugestoes admin" ON public.sugestoes FOR ALL TO authenticated USING (public.tem_permissao(auth.uid(),'sugestoes')) WITH CHECK (public.tem_permissao(auth.uid(),'sugestoes'));
CREATE TRIGGER sugestoes_updated BEFORE UPDATE ON public.sugestoes FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.coletas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  problema text NOT NULL,
  solucao_sugerida text,
  ramal text,
  autor text,
  status text NOT NULL DEFAULT 'nova',
  resposta text,
  autor_token uuid NOT NULL DEFAULT gen_random_uuid(),
  lida_admin boolean NOT NULL DEFAULT false,
  vista_autor boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.coletas TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.coletas TO authenticated;
GRANT ALL ON public.coletas TO service_role;
ALTER TABLE public.coletas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "coletas envio publico" ON public.coletas FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "coletas admin" ON public.coletas FOR ALL TO authenticated USING (public.tem_permissao(auth.uid(),'coletas')) WITH CHECK (public.tem_permissao(auth.uid(),'coletas'));
CREATE TRIGGER coletas_updated BEFORE UPDATE ON public.coletas FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.avaliacoes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  solucao_id uuid REFERENCES public.solucoes(id) ON DELETE CASCADE,
  positivo boolean NOT NULL,
  comentario text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.avaliacoes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.avaliacoes TO authenticated;
GRANT ALL ON public.avaliacoes TO service_role;
ALTER TABLE public.avaliacoes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "avaliacoes envio publico" ON public.avaliacoes FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "avaliacoes admin" ON public.avaliacoes FOR ALL TO authenticated USING (public.tem_permissao(auth.uid(),'avaliacoes')) WITH CHECK (public.tem_permissao(auth.uid(),'avaliacoes'));

CREATE TABLE public.broadcasts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mensagem text NOT NULL,
  tipo text NOT NULL DEFAULT 'info',
  inicio timestamptz NOT NULL DEFAULT now(),
  fim timestamptz,
  ativo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.broadcasts TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.broadcasts TO authenticated;
GRANT ALL ON public.broadcasts TO service_role;
ALTER TABLE public.broadcasts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "broadcasts publicos" ON public.broadcasts FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "broadcasts admin" ON public.broadcasts FOR ALL TO authenticated USING (public.tem_permissao(auth.uid(),'broadcast')) WITH CHECK (public.tem_permissao(auth.uid(),'broadcast'));

CREATE TABLE public.configuracoes (
  id text PRIMARY KEY DEFAULT 'default',
  logo_url text,
  banner_url text,
  banner_titulo text,
  banner_texto text,
  assinatura text,
  respostas_padrao jsonb NOT NULL DEFAULT '[]'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.configuracoes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.configuracoes TO authenticated;
GRANT ALL ON public.configuracoes TO service_role;
ALTER TABLE public.configuracoes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "config publica" ON public.configuracoes FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "config admin" ON public.configuracoes FOR ALL TO authenticated USING (public.tem_permissao(auth.uid(),'aparencia')) WITH CHECK (public.tem_permissao(auth.uid(),'aparencia'));
INSERT INTO public.configuracoes (id, banner_titulo, banner_texto, assinatura)
VALUES ('default', 'AJUDAER', 'Sistema de Autoatendimento de Soluções', 'AJUDAER — Sistema de Autoatendimento de Soluções');

CREATE TABLE public.buscas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  termo text NOT NULL,
  solucao_id uuid REFERENCES public.solucoes(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.buscas TO authenticated;
GRANT ALL ON public.buscas TO service_role;
ALTER TABLE public.buscas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "buscas admin" ON public.buscas FOR ALL TO authenticated USING (public.is_staff(auth.uid())) WITH CHECK (public.is_staff(auth.uid()));

CREATE OR REPLACE FUNCTION public.registrar_busca(_termo text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF length(coalesce(_termo,'')) >= 2 THEN
    INSERT INTO public.buscas (termo) VALUES (lower(trim(_termo)));
  END IF;
END; $$;
GRANT EXECUTE ON FUNCTION public.registrar_busca(text) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.registrar_acesso(_solucao_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  UPDATE public.solucoes SET acessos = acessos + 1 WHERE id = _solucao_id;
  INSERT INTO public.buscas (termo, solucao_id)
  SELECT lower(titulo), id FROM public.solucoes WHERE id = _solucao_id;
END; $$;
GRANT EXECUTE ON FUNCTION public.registrar_acesso(uuid) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.minhas_sugestoes(_tokens uuid[])
RETURNS TABLE (id uuid, texto text, ramal text, status text, resposta text, vista_autor boolean, created_at timestamptz, updated_at timestamptz)
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  SELECT s.id, s.texto, s.ramal, s.status, s.resposta, s.vista_autor, s.created_at, s.updated_at
  FROM public.sugestoes s WHERE s.autor_token = ANY(_tokens) ORDER BY s.created_at DESC
$$;
GRANT EXECUTE ON FUNCTION public.minhas_sugestoes(uuid[]) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.minhas_coletas(_tokens uuid[])
RETURNS TABLE (id uuid, problema text, solucao_sugerida text, ramal text, status text, resposta text, vista_autor boolean, created_at timestamptz, updated_at timestamptz)
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  SELECT c.id, c.problema, c.solucao_sugerida, c.ramal, c.status, c.resposta, c.vista_autor, c.created_at, c.updated_at
  FROM public.coletas c WHERE c.autor_token = ANY(_tokens) ORDER BY c.created_at DESC
$$;
GRANT EXECUTE ON FUNCTION public.minhas_coletas(uuid[]) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.marcar_vistas(_tokens uuid[])
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  UPDATE public.sugestoes SET vista_autor = true WHERE autor_token = ANY(_tokens);
  UPDATE public.coletas SET vista_autor = true WHERE autor_token = ANY(_tokens);
END; $$;
GRANT EXECUTE ON FUNCTION public.marcar_vistas(uuid[]) TO anon, authenticated;

CREATE POLICY "arquivos leitura publica" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'arquivos');
CREATE POLICY "arquivos envio staff" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'arquivos' AND public.is_staff(auth.uid()));
CREATE POLICY "arquivos update staff" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'arquivos' AND public.is_staff(auth.uid()));
CREATE POLICY "arquivos delete staff" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'arquivos' AND public.is_staff(auth.uid()));
