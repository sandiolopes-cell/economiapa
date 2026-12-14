import { createReader } from "@keystatic/core/reader";
import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import config from "../../keystatic.config";

const reader = createReader(process.cwd(), config);

export type Materia = {
  slug: string;
  titulo: string;
  linhaFina: string;
  editoria: string;
  posicao: "manchete" | "destaque" | "normal";
  data: string; // ISO com fuso de Belém
  autor: string;
  imagem: string | null;
  legenda: string;
  exemplo: boolean;
};

// Datas do painel vêm sem fuso ("2026-12-14T09:30"): tratamos como horário de Belém (UTC-3).
function isoBelem(v: string | null) {
  if (!v) return new Date(0).toISOString();
  const s = v.length === 16 ? `${v}:00` : v;
  return /[zZ]|[+-]\d\d:\d\d$/.test(s) ? s : `${s}-03:00`;
}

export async function listarMaterias(): Promise<Materia[]> {
  "use cache";
  const todas = await reader.collections.materias.all();
  return todas
    .filter((m) => !m.entry.rascunho)
    .map(({ slug, entry }) => ({
      slug,
      titulo: entry.titulo,
      linhaFina: entry.linhaFina,
      editoria: entry.editoria,
      posicao: entry.posicao,
      data: isoBelem(entry.data),
      autor: entry.autor || "Redação",
      imagem: entry.imagem ?? null,
      legenda: entry.legenda,
      exemplo: entry.exemplo,
    }))
    .sort((a, b) => Date.parse(b.data) - Date.parse(a.data));
}

export async function lerMateria(slug: string) {
  "use cache";
  const entry = await reader.collections.materias.read(slug, { resolveLinkedFiles: true });
  if (!entry || entry.rascunho) return null;
  const lista = await listarMaterias();
  const meta = lista.find((m) => m.slug === slug)!;
  // Transformado em JSON puro para poder ser guardado em cache.
  const corpo = JSON.parse(JSON.stringify(Markdoc.transform(entry.corpo.node))) as RenderableTreeNode;
  return { ...meta, corpo };
}

export async function lerConfiguracoes() {
  "use cache";
  const c = await reader.singletons.configuracoes.read();
  return {
    instagram: (c?.instagram ?? "").replace(/^@/, "").trim(),
    whatsapp: (c?.whatsapp ?? "").replace(/\D/g, ""),
    email: c?.email ?? "",
    links: (c?.links ?? []).filter((l) => l.titulo && l.url) as { titulo: string; url: string }[],
  };
}

export function montarCapa(lista: Materia[]) {
  const manchete = lista.find((m) => m.posicao === "manchete") ?? lista[0];
  const resto = lista.filter((m) => m !== manchete);
  const destaques = resto.filter((m) => m.posicao !== "normal").slice(0, 3);
  for (const m of resto) {
    if (destaques.length >= 3) break;
    if (!destaques.includes(m)) destaques.push(m);
  }
  const usados = new Set([manchete, ...destaques].filter(Boolean).map((m) => m!.slug));
  return { manchete, destaques, demais: lista.filter((m) => !usados.has(m.slug)) };
}
