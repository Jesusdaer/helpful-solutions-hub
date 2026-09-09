import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const KEY = "ajudaer:onboarding";

const PASSOS = [
  {
    titulo: "Bem-vindo ao AJUDAER",
    texto: "Aqui você encontra soluções prontas para os problemas do dia a dia.",
  },
  {
    titulo: "Busque em tempo real",
    texto: "Digite na barra central. Aperte a tecla / a qualquer momento para focar a busca.",
  },
  {
    titulo: "Abra quantas soluções quiser",
    texto: "Cada solução abre em um painel que você pode arrastar, empilhar e ampliar a fonte.",
  },
  {
    titulo: "Participe",
    texto: "Envie sugestões, contribua com a coleta e avalie cada solução que usar.",
  },
];

export function Onboarding() {
  const [aberto, setAberto] = useState(false);
  const [passo, setPasso] = useState(0);

  useEffect(() => {
    if (window.localStorage.getItem(KEY) !== "visto") setAberto(true);
  }, []);

  function fechar() {
    window.localStorage.setItem(KEY, "visto");
    setAberto(false);
  }

  const atual = PASSOS[passo]!;

  return (
    <Dialog open={aberto} onOpenChange={(o) => !o && fechar()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{atual.titulo}</DialogTitle>
          <DialogDescription>{atual.texto}</DialogDescription>
        </DialogHeader>
        <div className="flex justify-center gap-1.5">
          {PASSOS.map((p, i) => (
            <span
              key={p.titulo}
              className={
                i === passo ? "h-1.5 w-6 rounded-full bg-primary" : "h-1.5 w-1.5 rounded-full bg-border"
              }
            />
          ))}
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={fechar}>
            Pular
          </Button>
          {passo < PASSOS.length - 1 ? (
            <Button onClick={() => setPasso((p) => p + 1)}>
              Próximo ({passo + 1}/{PASSOS.length})
            </Button>
          ) : (
            <Button onClick={fechar}>Começar</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
