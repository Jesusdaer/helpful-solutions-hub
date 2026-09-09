import { useCallback, useEffect, useRef, useState } from "react";
import { Minus, Plus, ThumbsDown, ThumbsUp, X, ZoomIn } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RichTextView } from "@/components/ajudaer/RichText";
import { avaliarSolucao, fileUrl, type Solucao } from "@/lib/ajudaer";
import { som } from "@/lib/sound";
import { cn } from "@/lib/utils";

export type PainelAberto = {
  solucao: Solucao;
  x: number;
  y: number;
  z: number;
};

export function SolutionPanel({
  painel,
  solucoes,
  onClose,
  onFocus,
  onMove,
  onAbrirRelacionada,
}: {
  painel: PainelAberto;
  solucoes: Solucao[];
  onClose: () => void;
  onFocus: () => void;
  onMove: (x: number, y: number) => void;
  onAbrirRelacionada: (s: Solucao) => void;
}) {
  const { solucao } = painel;
  const [fonte, setFonte] = useState(15);
  const [imagens, setImagens] = useState<string[]>([]);
  const [zoom, setZoom] = useState<string | null>(null);
  const [avaliando, setAvaliando] = useState<null | boolean>(null);
  const [comentario, setComentario] = useState("");
  const arrastando = useRef<{ dx: number; dy: number } | null>(null);

  useEffect(() => {
    let vivo = true;
    void Promise.all((solucao.imagens ?? []).map((p) => fileUrl(p))).then((urls) => {
      if (vivo) setImagens(urls.filter(Boolean));
    });
    return () => {
      vivo = false;
    };
  }, [solucao.imagens]);

  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      if (!arrastando.current) return;
      onMove(
        Math.max(0, Math.min(window.innerWidth - 320, e.clientX - arrastando.current.dx)),
        Math.max(64, Math.min(window.innerHeight - 120, e.clientY - arrastando.current.dy)),
      );
    },
    [onMove],
  );

  useEffect(() => {
    const up = () => {
      arrastando.current = null;
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", up);
    };
  }, [onPointerMove]);

  const relacionadas = (solucao.referencias ?? [])
    .map((id) => solucoes.find((s) => s.id === id))
    .filter((s): s is Solucao => Boolean(s));

  async function enviarAvaliacao() {
    if (avaliando === null) return;
    try {
      await avaliarSolucao(solucao.id, avaliando, comentario);
      if (avaliando) som.positivo();
      else som.negativo();
      toast.success("Obrigado pela sua avaliação!");
    } catch {
      toast.error("Não foi possível registrar a avaliação agora.");
    }
    setAvaliando(null);
    setComentario("");
  }

  return (
    <>
      <section
        onPointerDown={onFocus}
        style={{ left: painel.x, top: painel.y, zIndex: painel.z }}
        className="fixed flex max-h-[78vh] w-[min(560px,92vw)] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-panel)]"
      >
        <header
          onPointerDown={(e) => {
            arrastando.current = { dx: e.clientX - painel.x, dy: e.clientY - painel.y };
          }}
          className="flex cursor-grab items-start gap-2 border-b border-border bg-secondary px-4 py-3 active:cursor-grabbing"
        >
          <h2 className="flex-1 font-display text-base font-semibold text-secondary-foreground">
            {solucao.titulo}
          </h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Diminuir fonte"
              onClick={() => setFonte((f) => Math.max(12, f - 1))}
              className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <Minus className="size-4" />
            </button>
            <span className="text-xs tabular-nums text-muted-foreground">{fonte}</span>
            <button
              type="button"
              aria-label="Aumentar fonte"
              onClick={() => setFonte((f) => Math.min(24, f + 1))}
              className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <Plus className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Fechar painel"
              onClick={() => {
                som.fechar();
                onClose();
              }}
              className="ml-1 rounded p-1 text-muted-foreground hover:bg-destructive hover:text-destructive-foreground"
            >
              <X className="size-4" />
            </button>
          </div>
        </header>

        <div className="overflow-y-auto px-4 py-4" style={{ fontSize: fonte }}>
          {solucao.resumo ? (
            <p className="mb-3 rounded-md bg-accent/60 px-3 py-2 text-sm text-accent-foreground">
              {solucao.resumo}
            </p>
          ) : null}
          <RichTextView html={solucao.conteudo} />

          {imagens.length > 0 ? (
            <div className="mt-4 grid grid-cols-3 gap-2">
              {imagens.map((url) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setZoom(url)}
                  className="group relative overflow-hidden rounded-md border border-border"
                >
                  <img src={url} alt="Imagem da solução" className="h-24 w-full object-cover" />
                  <span className="absolute inset-0 hidden place-items-center bg-foreground/40 text-background group-hover:grid">
                    <ZoomIn className="size-5" />
                  </span>
                </button>
              ))}
            </div>
          ) : null}

          {relacionadas.length > 0 ? (
            <div className="mt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Soluções relacionadas
              </h3>
              <ul className="mt-2 space-y-1">
                {relacionadas.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => onAbrirRelacionada(r)}
                      className="text-sm text-primary underline underline-offset-2"
                    >
                      {r.titulo}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <footer className="flex items-center justify-between gap-2 border-t border-border bg-muted/40 px-4 py-2">
          <span className="text-xs text-muted-foreground">Esta solução ajudou você?</span>
          <div className="flex gap-1">
            <Button size="sm" variant="outline" onClick={() => setAvaliando(true)}>
              <ThumbsUp className="size-4" /> Sim
            </Button>
            <Button size="sm" variant="outline" onClick={() => setAvaliando(false)}>
              <ThumbsDown className="size-4" /> Não
            </Button>
          </div>
        </footer>
      </section>

      <Dialog open={avaliando !== null} onOpenChange={(o) => !o && setAvaliando(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{avaliando ? "Que bom que ajudou!" : "Conte o que faltou"}</DialogTitle>
            <DialogDescription>
              Seu comentário é opcional e ajuda a melhorar esta solução.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            placeholder="Comentário (opcional)"
            rows={4}
          />
          <DialogFooter>
            <Button variant="ghost" onClick={() => setAvaliando(null)}>
              Cancelar
            </Button>
            <Button onClick={() => void enviarAvaliacao()}>Enviar avaliação</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={zoom !== null} onOpenChange={(o) => !o && setZoom(null)}>
        <DialogContent className={cn("max-w-3xl")}>
          <DialogHeader>
            <DialogTitle className="sr-only">Imagem ampliada</DialogTitle>
          </DialogHeader>
          {zoom ? <img src={zoom} alt="Imagem ampliada" className="w-full rounded-md" /> : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
