import type { Metadata } from "next";
import Link from "next/link";
import { listarMaterias, lerConfiguracoes } from "@/lib/content";
import { SITE, nomeEditoria } from "@/lib/site";
import { dataCurta } from "@/lib/datas";

export const metadata: Metadata = {
  title: `${SITE.nome} · Links`,
  description: "Matérias recentes e contatos do " + SITE.nome,
};

// Página para colocar na bio do Instagram. As matérias entram sozinhas, em ordem de publicação.
export default async function Links() {
  const [lista, cfg] = await Promise.all([listarMaterias(), lerConfiguracoes()]);
  const utm = "?utm_source=instagram&utm_medium=bio";
  return (
    <main className="bio">
      <header className="bio-cab">
        <Link href={`/${utm}`} className="marca">Economia<span>PA</span></Link>
        <p className="slogan">{SITE.slogan}</p>
        {cfg.instagram && <p className="bio-handle">@{cfg.instagram}</p>}
      </header>

      <h1 className="rotulo">Leia agora</h1>
      <ol className="bio-lista">
        {lista.slice(0, 6).map((m) => (
          <li key={m.slug}>
            <Link href={`/materia/${m.slug}${utm}`}>
              <span className="bio-meta">{nomeEditoria(m.editoria)} · {dataCurta(m.data)}{m.exemplo ? " · exemplo" : ""}</span>
              <span className="bio-tit">{m.titulo}</span>
            </Link>
          </li>
        ))}
      </ol>

      <nav className="bio-botoes">
        <Link href={`/${utm}`}>Capa do jornal</Link>
        {cfg.whatsapp && <a href={`https://wa.me/55${cfg.whatsapp}`}>Enviar pauta pelo WhatsApp</a>}
        {cfg.links.map((l) => <a key={l.url} href={l.url}>{l.titulo}</a>)}
        {cfg.email && <a href={`mailto:${cfg.email}`}>{cfg.email}</a>}
      </nav>
    </main>
  );
}
