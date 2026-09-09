const KEY = "ajudaer:tema";

export type Tema = "light" | "dark";

export function temaAtual(): Tema {
  if (typeof window === "undefined") return "light";
  return (window.localStorage.getItem(KEY) as Tema | null) ?? "light";
}

export function aplicarTema(tema: Tema) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", tema === "dark");
  window.localStorage.setItem(KEY, tema);
}
