import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

// Diagnóstico do login do painel: registra no log da Vercel o motivo quando o
// GitHub recusa a troca do código pelo token. Nunca registra valores de token,
// só o status, o código de erro e quais campos vieram na resposta.
const TOKEN_URL = "https://github.com/login/oauth/access_token";
const marcador = Symbol.for("economiapa.fetch-diagnostico");
const g = globalThis as typeof globalThis & { [marcador]?: boolean };
if (!g[marcador]) {
  g[marcador] = true;
  const fetchOriginal = globalThis.fetch;
  globalThis.fetch = async (input, init) => {
    const res = await fetchOriginal(input, init);
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    if (url.startsWith(TOKEN_URL)) {
      try {
        const dados = await res.clone().json();
        console.error("[keystatic-login]", JSON.stringify({
          status: res.status,
          erro: dados.error ?? null,
          descricao: dados.error_description ?? null,
          campos: Object.keys(dados),
          temClientSecret: Boolean(process.env.KEYSTATIC_GITHUB_CLIENT_SECRET),
        }));
      } catch {
        console.error("[keystatic-login]", JSON.stringify({ status: res.status, erro: "resposta não é JSON" }));
      }
    }
    return res;
  };
}

export const { POST, GET } = makeRouteHandler({ config });
