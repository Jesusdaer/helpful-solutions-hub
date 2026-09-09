import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Download, FileText, Flame, Search, Send } from "lucide-react";
import { Header } from "@/components/ajudaer/Header";
import { Onboarding } from "@/components/ajudaer/Onboarding";
import { SugestaoDialog } from "@/components/ajudaer/SugestaoDialog";
import { SolutionPanel, type PainelAberto } from "@/components/ajudaer/SolutionPanel";
import { Input } from "@/components/ui/input";
import {
  buscarSolucoes,
  fetchBroadcasts,
  fetchConfig,
  fetchDocumentos,
  fetchMeusEnvios,
  fetchSolucoes,
  fileUrl,
  registrarAcesso,
  registrarBusca,
  textoSimples,
  type Solucao,
} from "@/lib/ajudaer";
import { som } from "@/lib/sound";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AJUDAER — Busque soluções em segundos" },
      {
        name: "description",
        content:
          "Portal de autoatendimento AJUDAER: pesquise soluções, baixe documentos úteis e envie sugestões.",
      },
      { property: "og:title", content: "AJUDAER — Busque soluções em segundos" },
      {
        property: "og:description",
        content: "Pesquise soluções, baixe documentos úteis e envie sugestões.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [termo, setTermo] = useState("");
  const [debounced, setDebounced] = useState("");
  const [indice, setIndice] = useState(0);
  const [paineis, setPaineis] = useState<PainelAberto[]>([]);
  const [zTopo, setZTopo] = useState(50);
  const [sugestaoAberta, setSugestaoAberta] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const solucoes = useQuery({ queryKey: ["solucoes"], queryFn: fetchSolucoes });
  const documentos = useQuery({ queryKey: ["documentos"], queryFn: fetchDocumentos });
  const config = useQuery({ queryKey: ["config"], queryFn: fetchConfig });
  const broadcasts = useQuery({ queryKey: ["broadcasts"], queryFn: fetchBroadcasts });
  const envios = useQuery({ queryKey: ["meus-envios"], queryFn: fetchMeusEnvios });

  const naoLidas = useMemo(() => {
    const s = envios.data?.sugestoes ?? [];
    const c = envios.data?.coletas ?? [];
    return [...s, ...c].filter((e) => e.resposta && !e.vista_autor).length;
  }, [envios.data]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setDebounced(termo);
      if (termo.trim().length >= 2) registrarBusca(termo);
    }, 350);
    return () => window.clearTimeout(id);
  }, [termo]);

  const lista = solucoes.data ?? [];
  const resultados = useMemo(() => buscarSolucoes(lista, debounced), [lista, debounced]);
  const maisBuscadas = useMemo(
    () => [...lista].sort((a, b) => b.acessos - a.acessos).slice(0, 10),
    [lista],
  );

  useEffect(() => setIndice(0), [debounced]);

  const abrir = useCallback(
    (s: Solucao) => {
      som.abrir();
      registrarAcesso(s.id);
      setZTopo((z) => z + 1);
      setPaineis((atuais) => {
        if (atuais.some((p) => p.solucao.id === s.id)) {
          return atuais.map((p) => (p.solucao.id === s.id ? { ...p, z: zTopo + 1 } : p));
        }
        const desloc = atuais.length * 28;
        return [
          ...atuais,
          {
            solucao: s,
            x: Math.min(120 + desloc, Math.max(16, window.innerWidth - 600)),
            y: 110 + desloc,
            z: zTopo + 1,
          },
        ];
      });
    },
    [zTopo],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const alvo = e.target as HTMLElement | null;
      const digitando = alvo && ["INPUT", "TEXTAREA"].includes(alvo.tagName);
      if (e.key === "/" && !digitando) {
        e.preventDefault();
        inputRef.current?.focus();
        return;
      }
      if (e.key === "Escape") {
        if (paineis.length > 0) {
          som.fechar();
          setPaineis((p) => p.slice(0, -1));
        } else {
          setTermo("");
          inputRef.current?.blur();
        }
        return;
      }
      if (resultados.length === 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setIndice((i) => Math.min(resultados.length - 1, i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setIndice((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && digitando) {
        const alvoSolucao = resultados[indice];
        if (alvoSolucao) abrir(alvoSolucao);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resultados, indice, paineis.length, abrir]);

  return (
    <div className="min-h-screen bg-background">
      <Header
        config={config.data ?? null}
        naoLidas={naoLidas}
        onSugestao={() => setSugestaoAberta(true)}
      />
      <Onboarding />

      {(broadcasts.data ?? []).length > 0 ? (
        <div className="border-b border-border bg-highlight/25">
          <div className="mx-auto max-w-[1400px] space-y-1 px-4 py-2 text-sm">
            {(broadcasts.data ?? []).map((b) => (
              <p key={b.id} className="font-medium">
                {b.mensagem}
              </p>
            ))}
          </div>
        </div>
      ) : null}

      <main className="mx-auto grid max-w-[1400px] gap-6 px-4 py-6 lg:grid-cols-[260px_minmax(0,1fr)_300px]">
        <aside className="order-2 lg:order-1">
          <h2 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Documentos úteis
          </h2>
          <ul className="space-y-2">
            {(documentos.data ?? []).map((d) => (
              <li key={d.id}>
                <DocumentoLink nome={d.nome} descricao={d.descricao} caminho={d.arquivo_url} />
              </li>
            ))}
            {(documentos.data ?? []).length === 0 ? (
              <li className="rounded-lg border border-dashed border-border p-3 text-sm text-muted-foreground">
                Nenhum documento publicado ainda.
              </li>
            ) : null}
          </ul>
        </aside>

        <section className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <Banner
              titulo={config.data?.banner_titulo ?? "AJUDAER"}
              texto={config.data?.banner_texto ?? "Sistema de Autoatendimento de Soluções"}
              imagem={config.data?.banner_url ?? null}
            />
            <div className="p-4">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  ref={inputRef}
                  value={termo}
                  onChange={(e) => setTermo(e.target.value)}
                  placeholder="Descreva seu problema e pressione /"
                  aria-label="Buscar soluções"
                  className="h-14 pl-11 text-base"
                />
              </div>

              {debounced.trim().length >= 2 ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  {resultados.length} {resultados.length === 1 ? "solução" : "soluções"} para
                  <span className="font-medium text-foreground"> “{debounced.trim()}”</span>
                </p>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">
                  Use as setas para navegar e Enter para abrir. Esc fecha o último painel.
                </p>
              )}

              <ul className="mt-3 space-y-2">
                {resultados.map((s, i) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => abrir(s)}
                      onMouseEnter={() => setIndice(i)}
                      className={`w-full rounded-xl border p-3 text-left transition ${
                        i === indice
                          ? "border-primary bg-accent/60"
                          : "border-border bg-card hover:bg-accent/40"
                      }`}
                    >
                      <span className="font-display text-sm font-semibold">{s.titulo}</span>
                      <span className="mt-1 block line-clamp-2 text-sm text-muted-foreground">
                        {s.resumo || textoSimples(s.conteudo).slice(0, 160)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              to="/coleta"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm hover:bg-accent"
            >
              <Send className="size-4" /> Contribuir com a coleta
            </Link>
            <Link
              to="/minhas-sugestoes"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm hover:bg-accent"
            >
              <FileText className="size-4" /> Minhas sugestões
              {naoLidas > 0 ? (
                <span className="rounded-full bg-highlight px-1.5 text-xs font-bold text-highlight-foreground">
                  {naoLidas}
                </span>
              ) : null}
            </Link>
          </div>
        </section>

        <aside className="order-3">
          <h2 className="mb-3 flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            <Flame className="size-4" /> Mais buscadas
          </h2>
          <ol className="space-y-1.5">
            {maisBuscadas.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => abrir(s)}
                  className="flex w-full items-start gap-2 rounded-lg border border-border bg-card p-2.5 text-left text-sm hover:bg-accent/50"
                >
                  <span className="font-display text-xs font-bold text-primary">{i + 1}</span>
                  <span className="flex-1">{s.titulo}</span>
                  <span className="text-xs text-muted-foreground">{s.acessos}</span>
                </button>
              </li>
            ))}
            {maisBuscadas.length === 0 ? (
              <li className="rounded-lg border border-dashed border-border p-3 text-sm text-muted-foreground">
                Ainda não há soluções cadastradas.
              </li>
            ) : null}
          </ol>
        </aside>
      </main>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        {config.data?.assinatura ?? "AJUDAER — Sistema de Autoatendimento de Soluções"}
      </footer>

      {paineis.map((p) => (
        <SolutionPanel
          key={p.solucao.id}
          painel={p}
          solucoes={lista}
          onClose={() => setPaineis((atuais) => atuais.filter((a) => a.solucao.id !== p.solucao.id))}
          onFocus={() => {
            setZTopo((z) => z + 1);
            setPaineis((atuais) =>
              atuais.map((a) => (a.solucao.id === p.solucao.id ? { ...a, z: zTopo + 1 } : a)),
            );
          }}
          onMove={(x, y) =>
            setPaineis((atuais) =>
              atuais.map((a) => (a.solucao.id === p.solucao.id ? { ...a, x, y } : a)),
            )
          }
          onAbrirRelacionada={abrir}
        />
      ))}

      <SugestaoDialog
        aberto={sugestaoAberta}
        onOpenChange={setSugestaoAberta}
        onEnviado={() => void envios.refetch()}
      />
    </div>
  );
}

function Banner({
  titulo,
  texto,
  imagem,
}: {
  titulo: string;
  texto: string;
  imagem: string | null;
}) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    void fileUrl(imagem).then(setUrl);
  }, [imagem]);

  return (
    <div className="relative isolate overflow-hidden bg-primary px-6 py-8 text-primary-foreground">
      {url ? (
        <img src={url} alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-45" />
      ) : null}
      <h1 className="font-display text-2xl font-bold tracking-tight">{titulo}</h1>
      <p className="mt-1 text-sm opacity-90">{texto}</p>
    </div>
  );
}

function DocumentoLink({
  nome,
  descricao,
  caminho,
}: {
  nome: string;
  descricao: string | null;
  caminho: string;
}) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    void fileUrl(caminho).then(setUrl);
  }, [caminho]);

  return (
    <a
      href={url || "#"}
      target="_blank"
      rel="noreferrer"
      className="flex items-start gap-2 rounded-lg border border-border bg-card p-3 text-sm hover:bg-accent/50"
    >
      <Download className="mt-0.5 size-4 shrink-0 text-primary" />
      <span>
        <span className="block font-medium">{nome}</span>
        {descricao ? (
          <span className="block text-xs text-muted-foreground">{descricao}</span>
        ) : null}
      </span>
    </a>
  );
}
