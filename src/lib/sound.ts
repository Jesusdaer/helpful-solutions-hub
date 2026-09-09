const KEY = "ajudaer:som";

export function somAtivo(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(KEY) !== "off";
}

export function alternarSom(): boolean {
  const novo = !somAtivo();
  window.localStorage.setItem(KEY, novo ? "on" : "off");
  return novo;
}

let ctx: AudioContext | null = null;

function tocar(freqs: number[], dur = 0.09) {
  if (typeof window === "undefined" || !somAtivo()) return;
  try {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = ctx ?? new Ctor();
    if (ctx.state === "suspended") void ctx.resume();
    freqs.forEach((f, i) => {
      const osc = ctx!.createOscillator();
      const gain = ctx!.createGain();
      const start = ctx!.currentTime + i * dur;
      osc.type = "sine";
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.08, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain).connect(ctx!.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    });
  } catch {
    /* áudio indisponível */
  }
}

export const som = {
  abrir: () => tocar([523, 784]),
  fechar: () => tocar([392, 262]),
  positivo: () => tocar([659, 880]),
  negativo: () => tocar([330, 247]),
  clique: () => tocar([880], 0.05),
};
