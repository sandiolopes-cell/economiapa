import { cacheLife } from "next/cache";
import { XMLParser } from "fast-xml-parser";
import type { EditoriaSlug } from "./site";

// Fontes externas. Só usamos título, data e link: o leitor é mandado para o site original.
// Para adicionar um veículo, inclua o RSS aqui. `soPara: true` filtra só o que cita o Pará.
export const FONTES = [
  { nome: "Diário do Pará", url: "https://diariodopara.com.br/seu-bolso/feed/", soPara: false },
  { nome: "Agência Brasil", url: "https://agenciabrasil.ebc.com.br/rss/economia/feed.xml", soPara: true },
] as const;

export type NotaImprensa = {
  titulo: string;
  link: string;
  fonte: string;
  data: string; // ISO
  editoria: EditoriaSlug | null;
};

const PARA = /(?<!\p{L})(pará|paraense|bel[eé]m|caraj[aá]s|barcarena|marab[aá]|parauapebas|santar[eé]m|ananindeua|altamira|tucuru[ií]|castanhal|oriximin[aá]|paragominas|xingu)(?!\p{L})/iu;

const REGRAS: [EditoriaSlug, RegExp][] = [
  ["mineracao", /miner(a|ação|adora)|min[eé]rio|\bvale\b|caraj[aá]s|bauxita|alum[ií]n|ouro|garimp|cobre|n[ií]quel/i],
  ["agro", /\bagro|gado|boi|bovin|pecu[aá]ri|soja|milho|a[cç]a[ií]|cacau|safra|fazenda|frigor[ií]fic|pesca|dend[eê]/i],
  ["portos-logistica", /porto|portu[aá]ri|hidrovi|ferrovi|ferrogr|log[ií]stic|barcarena|exporta|navega/i],
  ["energia", /energia|el[eé]tric|hidrel[eé]tr|tucuru[ií]|belo monte|equatorial|tarifa de luz|conta de luz|solar|e[oó]lic|combust[ií]vel|gasolina|diesel/i],
  ["emprego-renda", /emprego|desempreg|vagas?\b|sal[aá]rio|trabalhador|\bclt\b|\binss\b|aposentad|renda|bolsa fam[ií]lia|13º/i],
  ["belem", /bel[eé]m|ananindeua|regi[aã]o metropolitana/i],
  ["negocios", /empresa|neg[oó]cio|varejo|com[eé]rcio|investiment|ind[uú]stri|startup|turismo|imposto|icms/i],
];

function classificar(texto: string): EditoriaSlug | null {
  for (const [slug, re] of REGRAS) if (re.test(texto)) return slug;
  return null;
}

const limpar = (s: unknown) =>
  String(s ?? "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

const parser = new XMLParser({ ignoreAttributes: true, processEntities: true, htmlEntities: true });

export function lerRss(xml: string, fonte: (typeof FONTES)[number]): NotaImprensa[] {
  const doc = parser.parse(xml);
  const raw = doc?.rss?.channel?.item ?? [];
  const itens = Array.isArray(raw) ? raw : [raw];
  return itens.flatMap((it: Record<string, unknown>) => {
    const titulo = limpar(it.title);
    const link = limpar(it.link);
    const data = new Date(limpar(it.pubDate));
    if (!titulo || !/^https:\/\//.test(link) || Number.isNaN(data.getTime())) return [];
    const cats = ([] as unknown[]).concat(it.category ?? []).map(limpar).join(" ");
    const resumo = limpar(it.description).slice(0, 400);
    const texto = `${titulo} ${cats} ${resumo}`;
    if (fonte.soPara && !PARA.test(texto)) return [];
    return [{ titulo, link, fonte: fonte.nome, data: data.toISOString(), editoria: classificar(`${titulo} ${cats}`) ?? classificar(texto) }];
  });
}

async function buscarFonte(fonte: (typeof FONTES)[number]) {
  // Só para testes locais sem internet: aponta para um arquivo RSS de amostra.
  if (process.env.IMPRENSA_AMOSTRA) {
    const { readFile } = await import("node:fs/promises");
    return lerRss(await readFile(process.env.IMPRENSA_AMOSTRA, "utf8"), fonte);
  }
  const r = await fetch(fonte.url, {
    headers: { "User-Agent": "EconomiaPA/1.0 (+leitor de RSS)", Accept: "application/rss+xml, application/xml, text/xml" },
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`${fonte.nome}: HTTP ${r.status}`);
  return lerRss(await r.text(), fonte);
}

// Atualiza a cada 30 minutos. Se uma fonte cair, as outras continuam aparecendo.
export async function lerImprensa(): Promise<NotaImprensa[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 1800, expire: 86400 });
  const res = await Promise.allSettled(FONTES.map(buscarFonte));
  const vistos = new Set<string>();
  return res
    .flatMap((r) => (r.status === "fulfilled" ? r.value : []))
    .filter((n) => (vistos.has(n.link) ? false : (vistos.add(n.link), true)))
    .sort((a, b) => Date.parse(b.data) - Date.parse(a.data))
    .slice(0, 40);
}
