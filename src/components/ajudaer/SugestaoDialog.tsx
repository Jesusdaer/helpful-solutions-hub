import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { enviarSugestao } from "@/lib/ajudaer";

export function SugestaoDialog({
  aberto,
  onOpenChange,
  onEnviado,
}: {
  aberto: boolean;
  onOpenChange: (o: boolean) => void;
  onEnviado: () => void;
}) {
  const [texto, setTexto] = useState("");
  const [ramal, setRamal] = useState("");
  const [autor, setAutor] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar() {
    if (texto.trim().length < 5) {
      toast.error("Escreva um pouco mais sobre a sua sugestão.");
      return;
    }
    setEnviando(true);
    try {
      await enviarSugestao({ texto: texto.trim(), ramal, autor });
      toast.success("Sugestão enviada. Acompanhe em Minhas sugestões.");
      setTexto("");
      setRamal("");
      setAutor("");
      onOpenChange(false);
      onEnviado();
    } catch {
      toast.error("Não foi possível enviar agora. Tente novamente.");
    }
    setEnviando(false);
  }

  return (
    <Dialog open={aberto} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Enviar sugestão</DialogTitle>
          <DialogDescription>
            Conte o que pode melhorar no portal ou qual solução está faltando.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="sug-texto">Sua sugestão</Label>
            <Textarea
              id="sug-texto"
              rows={5}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="sug-autor">Seu nome (opcional)</Label>
              <Input id="sug-autor" value={autor} onChange={(e) => setAutor(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sug-ramal">Ramal (opcional)</Label>
              <Input id="sug-ramal" value={ramal} onChange={(e) => setRamal(e.target.value)} />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button disabled={enviando} onClick={() => void enviar()}>
            Enviar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
