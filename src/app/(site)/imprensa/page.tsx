import type { Metadata } from "next";
import { lerImprensa, FONTES } from "@/lib/imprensa";
import { ListaImprensa } from "@/components/NaImprensa";

export const metadata: Metadata = {
  title: "Na imprensa",
  description: "Manchetes de economia do Pará publicadas por outros veículos, com link para o original.",
};

export default async function Imprensa() {
  const itens = await lerImprensa();
  return (
    <section className="pag-editoria">
      <h1>Na imprensa</h1>
      <p className="imp-intro">
        Manchetes de economia publicadas por outros veículos. O texto completo fica no site de cada um.
        Fontes: {FONTES.map((f) => f.nome).join(", ")}. Atualizado a cada 30 minutos.
      </p>
      {itens.length ? <ListaImprensa itens={itens} /> : <p className="vazio">As fontes não responderam agora. Tente de novo em alguns minutos.</p>}
    </section>
  );
}
