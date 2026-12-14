import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { lerConfiguracoes } from "@/lib/content";

export const metadata: Metadata = { title: "Sobre e expediente" };

export default async function Sobre() {
  const cfg = await lerConfiguracoes();
  return (
    <article className="materia">
      <header className="materia-cab"><h1>Sobre o {SITE.nome}</h1></header>
      <div className="corpo">
        <p>O {SITE.nome} cobre a economia do Pará: mineração, agro, portos e logística, energia, emprego e renda, negócios e a economia de Belém.</p>
        <p className="pendente">[A preencher: linha editorial, quem faz o jornal, CNPJ ou responsável, política de correções.]</p>
        <h2>Expediente</h2>
        <p className="pendente">[A preencher: editor responsável, reportagem, contato comercial.]</p>
        <h2>Contato</h2>
        <p>
          {cfg.email ? <a href={`mailto:${cfg.email}`}>{cfg.email}</a> : <span className="pendente">[e-mail da redação]</span>}
          {cfg.whatsapp && <> · <a href={`https://wa.me/55${cfg.whatsapp}`}>WhatsApp</a></>}
        </p>
      </div>
    </article>
  );
}
