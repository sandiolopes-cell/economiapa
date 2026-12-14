import Link from "next/link";
import Image from "next/image";
import { listarMaterias, montarCapa } from "@/lib/content";
import { EDITORIAS } from "@/lib/site";
import { dataCurta } from "@/lib/datas";
import { ItemMateria, Chapeu } from "@/components/ItemMateria";
import { lerImprensa } from "@/lib/imprensa";
import { NaImprensa } from "@/components/NaImprensa";

export default async function Capa() {
  const [lista, imprensa] = await Promise.all([listarMaterias(), lerImprensa()]);
  if (!lista.length) {
    return <p className="vazio">Nenhuma matéria publicada ainda. Publique a primeira em <Link href="/keystatic">/keystatic</Link>.</p>;
  }
  const { manchete, destaques, demais } = montarCapa(lista);
  const porEditoria = EDITORIAS.map((e) => ({ ...e, itens: demais.filter((m) => m.editoria === e.slug).slice(0, 3) })).filter((e) => e.itens.length);

  return (
    <>
      <section className="capa">
        <article className="manchete">
          <Chapeu m={manchete} />
          <h2><Link href={`/materia/${manchete.slug}`}>{manchete.titulo}</Link></h2>
          {manchete.linhaFina && <p className="linha-fina">{manchete.linhaFina}</p>}
          {manchete.imagem && (
            <figure>
              <Image src={manchete.imagem} alt={manchete.legenda || manchete.titulo} width={1200} height={750} priority />
              {manchete.legenda && <figcaption>{manchete.legenda}</figcaption>}
            </figure>
          )}
          <p className="meta"><time dateTime={manchete.data}>{dataCurta(manchete.data)}</time> · {manchete.autor}</p>
        </article>
        <div className="destaques">
          {destaques.map((m) => <ItemMateria key={m.slug} m={m} tamanho="m" />)}
        </div>
      </section>

      <NaImprensa itens={imprensa.slice(0, 6)} />

      <div className="faixa-sec">
        <section className="ultimas">
          <h2 className="rotulo">Últimas</h2>
          <ol>
            {lista.slice(0, 8).map((m) => (
              <li key={m.slug}>
                <time dateTime={m.data}>{dataCurta(m.data)}</time>
                <Link href={`/materia/${m.slug}`}>{m.titulo}</Link>
              </li>
            ))}
          </ol>
        </section>
        <div className="secoes">
          {porEditoria.map((e) => (
            <section key={e.slug} className="secao">
              <h2 className="rotulo"><Link href={`/editoria/${e.slug}`}>{e.nome}</Link></h2>
              <div className="secao-itens">
                {e.itens.map((m) => <ItemMateria key={m.slug} m={m} tamanho="p" comLinha={false} />)}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
