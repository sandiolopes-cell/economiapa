import Link from "next/link";
import type { NotaImprensa } from "@/lib/imprensa";
import { nomeEditoria } from "@/lib/site";
import { dataCurta } from "@/lib/datas";

export function ListaImprensa({ itens, comEditoria = true }: { itens: NotaImprensa[]; comEditoria?: boolean }) {
  return (
    <ol className="imp-lista">
      {itens.map((n) => (
        <li key={n.link}>
          <p className="imp-meta">
            <span className="imp-fonte">{n.fonte}</span>
            <time dateTime={n.data}>{dataCurta(n.data)}</time>
            {comEditoria && n.editoria && <span>{nomeEditoria(n.editoria)}</span>}
          </p>
          <a href={n.link} target="_blank" rel="noopener" className="imp-tit">
            {n.titulo}<span className="imp-seta" aria-label="(abre no site original)"> ↗</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function NaImprensa({ itens, titulo = "Na imprensa", verTodas = true }: { itens: NotaImprensa[]; titulo?: string; verTodas?: boolean }) {
  if (!itens.length) return null;
  return (
    <section className="imprensa">
      <div className="imp-cab">
        <h2 className="rotulo">{titulo}</h2>
        {verTodas && <Link href="/imprensa">Ver todas</Link>}
      </div>
      <ListaImprensa itens={itens} />
      <p className="imp-nota">Manchetes de outros veículos, com link para a matéria original.</p>
    </section>
  );
}
