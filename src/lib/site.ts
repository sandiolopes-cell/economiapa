// Dados centrais do jornal. Troque aqui o nome e a URL quando estiverem definidos.
export const SITE = {
  nome: "EconomiaPA",
  slogan: "Economia do Pará, com dados e contexto",
  cidade: "Belém",
  // URL pública do site (usada em links de compartilhamento, sitemap e RSS).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  fuso: "America/Belem",
} as const;

export const EDITORIAS = [
  { slug: "mineracao", nome: "Mineração" },
  { slug: "agro", nome: "Agro" },
  { slug: "portos-logistica", nome: "Portos e Logística" },
  { slug: "energia", nome: "Energia" },
  { slug: "emprego-renda", nome: "Emprego e Renda" },
  { slug: "negocios", nome: "Negócios" },
  { slug: "belem", nome: "Belém" },
] as const;

export type EditoriaSlug = (typeof EDITORIAS)[number]["slug"];

export function nomeEditoria(slug: string) {
  return EDITORIAS.find((e) => e.slug === slug)?.nome ?? slug;
}
