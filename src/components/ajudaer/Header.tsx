import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Lightbulb, LockKeyhole, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fileUrl, type Config } from "@/lib/ajudaer";
import { alternarSom, som, somAtivo } from "@/lib/sound";
import { aplicarTema, temaAtual, type Tema } from "@/lib/theme";

export function Header({
  config,
  naoLidas,
  onSugestao,
}: {
  config: Config | null;
  naoLidas: number;
  onSugestao: () => void;
}) {
  const [tema, setTema] = useState<Tema>("light");
  const [audio, setAudio] = useState(false);
  const [logo, setLogo] = useState("");

  useEffect(() => {
    setTema(temaAtual());
    setAudio(somAtivo());
  }, []);

  useEffect(() => {
    void fileUrl(config?.logo_url).then(setLogo);
  }, [config?.logo_url]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-3 px-4">
        <Link to="/" className="flex items-center gap-2.5">
          {logo ? (
            <img src={logo} alt="Logo AJUDAER" className="h-9 w-auto" />
          ) : (
            <span className="grid size-9 place-items-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground">
              AJ
            </span>
          )}
          <span className="font-display text-lg font-bold tracking-tight">AJUDAER</span>
        </Link>

        <div className="ml-auto flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            aria-label={audio ? "Desligar sons" : "Ligar sons"}
            onClick={() => setAudio(alternarSom())}
          >
            {audio ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Alternar tema claro e escuro"
            onClick={() => {
              const novo: Tema = tema === "dark" ? "light" : "dark";
              aplicarTema(novo);
              setTema(novo);
              som.clique();
            }}
          >
            {tema === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </Button>
          <Button asChild variant="ghost" size="icon" aria-label="Acesso administrativo">
            <Link to="/admin-login">
              <LockKeyhole className="size-5" />
            </Link>
          </Button>
          <Button onClick={onSugestao} className="relative">
            <Lightbulb className="size-4" />
            Sugestão
            {naoLidas > 0 ? (
              <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-highlight text-[11px] font-bold text-highlight-foreground">
                {naoLidas}
              </span>
            ) : null}
          </Button>
        </div>
      </div>
    </header>
  );
}
