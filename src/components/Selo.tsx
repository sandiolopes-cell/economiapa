export function SeloExemplo({ grande = false }: { grande?: boolean }) {
  return (
    <span className={grande ? "selo selo-g" : "selo"} title="Texto fictício, usado só para testar o layout">
      {grande ? "Exemplo · texto fictício para testar o layout. Não é notícia real." : "Exemplo"}
    </span>
  );
}
