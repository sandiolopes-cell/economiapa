import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import Markdoc from "@markdoc/markdoc";
import { notFound } from "next/navigation";
import { lerMateria, listarMaterias } from "@/lib/content";
import { SITE, nomeEditoria } from "@/lib/site";
import { dataHoraCompleta } from "@/lib/datas";
import { Chapeu, ItemMateria } from "@/components/ItemMateria";
import { SeloExemplo } from "@/components/Selo";
import { Compartilhar } from "@/components/Compartilhar";

export async function generateStaticParams() {
  return (await listarMaterias()).map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/materia/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = await lerMateria(slug);
  if (!m) return {};
  const img = m.imagem ?? `/card/${m.slug}`;
  return {
    title: m.titulo,
    description: m.linhaFina,
    openGraph: { type: "article", title: m.titulo, description: m.linhaFina, publishedTime: m.data, section: nomeEditoria(m.editoria), images: [img] },
    twitter: { card: "summary_large_image" },
    robots: m.exemplo ? { index: false } : undefined,
  };
}

export default async function MateriaPage({ params }: PageProps<"/materia/[slug]">) {
  const { slug } = await params;
  const m = await lerMateria(slug);
  if (!m) notFound();
  const corpo = Markdoc.renderers.react(m.corpo, React);
  const relacionadas = (await listarMaterias()).filter((x) => x.editoria === m.editoria && x.slug !== m.slug).slice(0, 3);
  const url = `${SITE.url}/materia/${m.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: m.titulo,
    description: m.linhaFina,
    datePublished: m.data,
    articleSection: nomeEditoria(m.editoria),
    author: { "@type": "Person", name: m.autor },
    publisher: { "@type": "NewsMediaOrganization", name: SITE.nome },
    image: [`${SITE.url}${m.imagem ?? `/card/${m.slug}`}`],
    mainEntityOfPage: url,
  };

  return (
    <article className="materia">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="materia-cab">
        <Chapeu m={{ ...m, exemplo: false }} />
        {m.exemplo && <SeloExemplo grande />}
        <h1>{m.titulo}</h1>
        {m.linhaFina && <p className="linha-fina">{m.linhaFina}</p>}
        <p className="meta">Por <strong>{m.autor}</strong> · <time dateTime={m.data}>{dataHoraCompleta(m.data)}</time></p>
      </header>
      {m.imagem && (
        <figure className="materia-foto">
          <Image src={m.imagem} alt={m.legenda || m.titulo} width={1600} height={1000} priority />
          {m.legenda && <figcaption>{m.legenda}</figcaption>}
        </figure>
      )}
      <div className="corpo">{corpo}</div>
      <Compartilhar url={url} titulo={m.titulo} cardUrl={`/card/${m.slug}`} />
      {relacionadas.length > 0 && (
        <aside className="relacionadas">
          <h2 className="rotulo">Mais em <Link href={`/editoria/${m.editoria}`}>{nomeEditoria(m.editoria)}</Link></h2>
          <div className="secao-itens">
            {relacionadas.map((r) => <ItemMateria key={r.slug} m={r} tamanho="p" comLinha={false} />)}
          </div>
        </aside>
      )}
    </article>
  );
}
