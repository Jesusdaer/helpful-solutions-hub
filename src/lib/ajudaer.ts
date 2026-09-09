import { supabase } from "@/integrations/supabase/client";

export type Solucao = {
  id: string;
  titulo: string;
  resumo: string | null;
  conteudo: string;
  palavras_chave: string[];
  setor_id: string | null;
  imagens: string[];
  referencias: string[];
  acessos: number;
  publicada: boolean;
  created_at: string;
  updated_at: string;
};

export type Documento = {
  id: string;
  nome: string;
  descricao: string | null;
  arquivo_url: string;
  ordem: number;
};

export type Setor = { id: string; nome: string; descricao: string | null };

export type Gestor = {
  id: string;
  setor_id: string | null;
  nome: string;
  ramal: string | null;
  email: string | null;
  atribuicoes: string | null;
};

export type Config = {
  id: string;
  logo_url: string | null;
  banner_url: string | null;
  banner_titulo: string | null;
  banner_texto: string | null;
  assinatura: string | null;
  respostas_padrao: string[];
};

export type Broadcast = {
  id: string;
  mensagem: string;
  tipo: string;
  inicio: string;
  fim: string | null;
  ativo: boolean;
};

export const MODULOS = [
  { key: "solucoes", label: "Soluções" },
  { key: "documentos", label: "Documentos" },
  { key: "setores", label: "Setores" },
  { key: "aparencia", label: "Aparência" },
  { key: "sugestoes", label: "Sugestões" },
  { key: "avaliacoes", label: "Avaliações" },
  { key: "broadcast", label: "Broadcast" },
  { key: "coletas", label: "Coletas" },
] as const;

/* ---------------- cache local (modo offline) ---------------- */

const CACHE_PREFIX = "ajudaer:cache:";

export function cacheRead<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CACHE_PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function cacheWrite(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(value));
  } catch {
    /* armazenamento cheio: ignora */
  }
}

async function withCache<T>(key: string, run: () => Promise<T>): Promise<T> {
  try {
    const value = await run();
    cacheWrite(key, value);
    return value;
  } catch (error) {
    const cached = cacheRead<T>(key);
    if (cached !== null) return cached;
    throw error;
  }
}

/* ---------------- arquivos ---------------- */

const urlCache = new Map<string, string>();

export async function fileUrl(path: string | null | undefined): Promise<string> {
  if (!path) return "";
  if (/^https?:\/\//.test(path)) return path;
  const hit = urlCache.get(path);
  if (hit) return hit;
  const { data } = await supabase.storage.from("arquivos").createSignedUrl(path, 60 * 60 * 24 * 7);
  const url = data?.signedUrl ?? "";
  if (url) urlCache.set(path, url);
  return url;
}

export async function uploadArquivo(file: File, pasta: string): Promise<string> {
  const ext = file.name.split(".").pop() ?? "bin";
  const path = `${pasta}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("arquivos").upload(path, file, { upsert: false });
  if (error) throw error;
  return path;
}

/* ---------------- leituras públicas ---------------- */

export async function fetchSolucoes(): Promise<Solucao[]> {
  return withCache("solucoes", async () => {
    const { data, error } = await supabase
      .from("solucoes")
      .select("*")
      .order("titulo", { ascending: true });
    if (error) throw error;
    return (data ?? []) as unknown as Solucao[];
  });
}

export async function fetchDocumentos(): Promise<Documento[]> {
  return withCache("documentos", async () => {
    const { data, error } = await supabase
      .from("documentos")
      .select("*")
      .order("ordem", { ascending: true });
    if (error) throw error;
    return (data ?? []) as unknown as Documento[];
  });
}

export async function fetchSetores(): Promise<Setor[]> {
  return withCache("setores", async () => {
    const { data, error } = await supabase.from("setores").select("*").order("nome");
    if (error) throw error;
    return (data ?? []) as unknown as Setor[];
  });
}

export async function fetchGestores(): Promise<Gestor[]> {
  return withCache("gestores", async () => {
    const { data, error } = await supabase.from("gestores").select("*").order("nome");
    if (error) throw error;
    return (data ?? []) as unknown as Gestor[];
  });
}

export async function fetchConfig(): Promise<Config> {
  return withCache("config", async () => {
    const { data, error } = await supabase
      .from("configuracoes")
      .select("*")
      .eq("id", "default")
      .maybeSingle();
    if (error) throw error;
    return (data ?? {
      id: "default",
      logo_url: null,
      banner_url: null,
      banner_titulo: "AJUDAER",
      banner_texto: "Sistema de Autoatendimento de Soluções",
      assinatura: null,
      respostas_padrao: [],
    }) as unknown as Config;
  });
}

export async function fetchBroadcasts(): Promise<Broadcast[]> {
  return withCache("broadcasts", async () => {
    const agora = new Date().toISOString();
    const { data, error } = await supabase
      .from("broadcasts")
      .select("*")
      .eq("ativo", true)
      .lte("inicio", agora)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return ((data ?? []) as unknown as Broadcast[]).filter((b) => !b.fim || b.fim > agora);
  });
}

export async function fetchMaisBuscadas(): Promise<{ solucao_id: string; total: number }[]> {
  return withCache("mais-buscadas", async () => {
    const { data, error } = await supabase
      .from("solucoes")
      .select("id, acessos")
      .order("acessos", { ascending: false })
      .limit(10);
    if (error) throw error;
    return ((data ?? []) as { id: string; acessos: number }[]).map((s) => ({
      solucao_id: s.id,
      total: s.acessos,
    }));
  });
}

/* ---------------- ações públicas ---------------- */

export function registrarBusca(termo: string) {
  void supabase.rpc("registrar_busca", { _termo: termo });
}

export function registrarAcesso(solucaoId: string) {
  void supabase.rpc("registrar_acesso", { _solucao_id: solucaoId });
}

export async function avaliarSolucao(solucaoId: string, positivo: boolean, comentario: string) {
  const { error } = await supabase
    .from("avaliacoes")
    .insert({ solucao_id: solucaoId, positivo, comentario: comentario || null });
  if (error) throw error;
}

/* ---------------- envios do visitante ---------------- */

const TOKENS_KEY = "ajudaer:tokens";

export function meusTokens(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(TOKENS_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

function guardarToken(token: string) {
  const tokens = meusTokens();
  tokens.push(token);
  window.localStorage.setItem(TOKENS_KEY, JSON.stringify(tokens));
}

export async function enviarSugestao(input: {
  texto: string;
  ramal?: string;
  autor?: string;
}) {
  const token = crypto.randomUUID();
  const { error } = await supabase.from("sugestoes").insert({
    texto: input.texto,
    ramal: input.ramal || null,
    autor: input.autor || null,
    autor_token: token,
  });
  if (error) throw error;
  guardarToken(token);
}

export async function enviarColeta(input: {
  problema: string;
  solucao_sugerida?: string;
  ramal?: string;
  autor?: string;
}) {
  const token = crypto.randomUUID();
  const { error } = await supabase.from("coletas").insert({
    problema: input.problema,
    solucao_sugerida: input.solucao_sugerida || null,
    ramal: input.ramal || null,
    autor: input.autor || null,
    autor_token: token,
  });
  if (error) throw error;
  guardarToken(token);
}

export type MinhaSugestao = {
  id: string;
  texto: string;
  ramal: string | null;
  status: string;
  resposta: string | null;
  vista_autor: boolean;
  created_at: string;
  updated_at: string;
};

export type MinhaColeta = {
  id: string;
  problema: string;
  solucao_sugerida: string | null;
  ramal: string | null;
  status: string;
  resposta: string | null;
  vista_autor: boolean;
  created_at: string;
  updated_at: string;
};

export async function fetchMeusEnvios() {
  const tokens = meusTokens();
  if (tokens.length === 0) return { sugestoes: [], coletas: [] };
  const [s, c] = await Promise.all([
    supabase.rpc("minhas_sugestoes", { _tokens: tokens }),
    supabase.rpc("minhas_coletas", { _tokens: tokens }),
  ]);
  return {
    sugestoes: ((s.data ?? []) as unknown as MinhaSugestao[]),
    coletas: ((c.data ?? []) as unknown as MinhaColeta[]),
  };
}

export async function marcarEnviosVistos() {
  const tokens = meusTokens();
  if (tokens.length === 0) return;
  await supabase.rpc("marcar_vistas", { _tokens: tokens });
}

/* ---------------- busca ---------------- */

function normalizar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function textoSimples(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
}

export function buscarSolucoes(solucoes: Solucao[], termo: string): Solucao[] {
  const t = normalizar(termo.trim());
  if (t.length < 2) return [];
  const palavras = t.split(/\s+/);
  return solucoes
    .map((s) => {
      const alvo = normalizar(
        [s.titulo, s.resumo ?? "", s.palavras_chave.join(" "), textoSimples(s.conteudo)].join(" "),
      );
      const titulo = normalizar(s.titulo);
      let score = 0;
      for (const p of palavras) {
        if (titulo.includes(p)) score += 3;
        else if (alvo.includes(p)) score += 1;
        else return { s, score: -1 };
      }
      return { s, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || b.s.acessos - a.s.acessos)
    .map((r) => r.s);
}
