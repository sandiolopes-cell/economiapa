import { lerIndicadores } from "@/lib/indicadores";

export async function Indicadores() {
  const lista = await lerIndicadores();
  if (!lista.length) return <p className="ind-vazio">Indicadores do Banco Central indisponíveis no momento.</p>;
  return (
    <dl className="ind">
      {lista.map((i) => (
        <div key={i.nome} className="ind-item">
          <dt>{i.nome}</dt>
          <dd>{i.valor}</dd>
          <span className="ind-nota">{i.nota} · {i.data}</span>
        </div>
      ))}
      <a className="ind-fonte" href="https://www3.bcb.gov.br/sgspub" target="_blank" rel="noreferrer">Fonte: Banco Central</a>
    </dl>
  );
}
