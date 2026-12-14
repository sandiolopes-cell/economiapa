import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import "../globals.css";
import { serif, sans, mono } from "@/lib/fonts";
import { SITE, EDITORIAS } from "@/lib/site";
import { lerConfiguracoes } from "@/lib/content";
import { DataHoje } from "@/components/DataHoje";
import { Indicadores } from "@/components/Indicadores";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.nome} · ${SITE.slogan}`, template: `%s · ${SITE.nome}` },
  description: "Jornal de economia do Pará: mineração, agro, portos, energia, emprego e negócios.",
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const cfg = await lerConfiguracoes();
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <header className="topo">
          <div className="faixa wrap">
            <DataHoje />
            <span className="faixa-dir">
              {cfg.instagram && (
                <a href={`https://instagram.com/${cfg.instagram}`} target="_blank" rel="noreferrer">Instagram @{cfg.instagram}</a>
              )}
              <Link href="/feed.xml">RSS</Link>
            </span>
          </div>
          <div className="cabeca wrap">
            <Link href="/" className="marca" aria-label={`${SITE.nome}, página inicial`}>
              Economia<span>PA</span>
            </Link>
            <p className="slogan">{SITE.slogan}</p>
          </div>
          <nav className="editorias wrap" aria-label="Editorias">
            {EDITORIAS.map((e) => (
              <Link key={e.slug} href={`/editoria/${e.slug}`}>{e.nome}</Link>
            ))}
            <Link href="/imprensa" className="nav-imp">Na imprensa</Link>
          </nav>
          <div className="wrap">
            <Suspense fallback={<p className="ind-vazio">Carregando indicadores…</p>}>
              <Indicadores />
            </Suspense>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="rodape">
          <div className="wrap rodape-in">
            <p className="marca marca-p">Economia<span>PA</span></p>
            <nav>
              <Link href="/sobre">Sobre e expediente</Link>
              <Link href="/links">Links</Link>
              <Link href="/feed.xml">RSS</Link>
              {cfg.instagram && <a href={`https://instagram.com/${cfg.instagram}`}>Instagram</a>}
              {cfg.email && <a href={`mailto:${cfg.email}`}>{cfg.email}</a>}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
