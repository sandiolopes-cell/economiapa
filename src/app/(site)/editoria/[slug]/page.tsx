import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listarMaterias } from "@/lib/content";
import { EDITORIAS } from "@/lib/site";
import { ItemMateria } from "@/components/ItemMateria";

export function generateStaticParams() {
  return EDITORIAS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/editoria/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ed = EDITORIAS.find((e) => e.slug === slug);
  return { title: ed?.nome ?? "Editoria" };
}

export default async function Editoria({ params }: PageProps<"/editoria/[slug]">) {
  const { slug } = await params;
  const ed = EDITORIAS.find((e) => e.slug === slug);
  if (!ed) notFound();
  const itens = (await listarMaterias()).filter((m) => m.editoria === slug);
  return (
    <section className="pag-editoria">
      <h1>{ed.nome}</h1>
      {itens.length ? (
        <div className="lista">
          {itens.map((m) => <ItemMateria key={m.slug} m={m} tamanho="m" />)}
        </div>
      ) : (
        <p className="vazio">Ainda não há matérias em {ed.nome}.</p>
      )}
    </section>
  );
}
