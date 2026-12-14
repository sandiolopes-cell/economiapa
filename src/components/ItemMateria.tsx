import Link from "next/link";
import type { Materia } from "@/lib/content";
import { nomeEditoria } from "@/lib/site";
import { dataCurta } from "@/lib/datas";
import { SeloExemplo } from "./Selo";

export function Chapeu({ m, link = true }: { m: Materia; link?: boolean }) {
  return (
    <p className="chapeu">
      {link ? <Link href={`/editoria/${m.editoria}`}>{nomeEditoria(m.editoria)}</Link> : nomeEditoria(m.editoria)}
      {m.exemplo && <SeloExemplo />}
    </p>
  );
}

export function ItemMateria({ m, tamanho = "m", comLinha = true }: { m: Materia; tamanho?: "g" | "m" | "p"; comLinha?: boolean }) {
  return (
    <article className={`item item-${tamanho}`}>
      <Chapeu m={m} />
      <h3><Link href={`/materia/${m.slug}`}>{m.titulo}</Link></h3>
      {comLinha && m.linhaFina && <p className="linha-fina">{m.linhaFina}</p>}
      <p className="meta"><time dateTime={m.data}>{dataCurta(m.data)}</time></p>
    </article>
  );
}
