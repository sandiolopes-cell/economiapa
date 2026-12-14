import { cacheLife } from "next/cache";

// Séries públicas do Banco Central (SGS). Fonte: https://www3.bcb.gov.br/sgspub
const SERIES = [
  { id: 1, nome: "Dólar", sufixo: "", prefixo: "R$ ", casas: 4, nota: "venda, BCB" },
  { id: 432, nome: "Selic", sufixo: "%", prefixo: "", casas: 2, nota: "meta, a.a." },
  { id: 13522, nome: "IPCA", sufixo: "%", prefixo: "", casas: 2, nota: "12 meses" },
] as const;

export type Indicador = { nome: string; valor: string; data: string; nota: string };

async function buscar(id: number) {
  const r = await fetch(
    `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${id}/dados/ultimos/1?formato=json`,
    { signal: AbortSignal.timeout(6000) },
  );
  if (!r.ok) throw new Error(`BCB ${id}: ${r.status}`);
  const j = (await r.json()) as { data: string; valor: string }[];
  if (!j[0]) throw new Error(`BCB ${id}: vazio`);
  return j[0];
}

export async function lerIndicadores(): Promise<Indicador[]> {
  "use cache";
  cacheLife("hours");
  const res = await Promise.allSettled(SERIES.map((s) => buscar(s.id)));
  return res.flatMap((r, i) => {
    if (r.status !== "fulfilled") return [];
    const s = SERIES[i];
    const n = Number(r.value.valor);
    if (!Number.isFinite(n)) return [];
    const valor = s.prefixo + n.toLocaleString("pt-BR", { minimumFractionDigits: s.casas, maximumFractionDigits: s.casas }) + s.sufixo;
    return [{ nome: s.nome, valor, data: r.value.data.slice(0, 5), nota: s.nota }];
  });
}
