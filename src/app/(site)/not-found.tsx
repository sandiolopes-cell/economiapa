import Link from "next/link";
export default function NaoEncontrado() {
  return <p className="vazio">Página não encontrada. <Link href="/">Voltar à capa</Link>.</p>;
}
