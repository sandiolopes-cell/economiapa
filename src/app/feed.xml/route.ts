import { listarMaterias } from "@/lib/content";
import { SITE, nomeEditoria } from "@/lib/site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET() {
  const lista = (await listarMaterias()).filter((m) => !m.exemplo).slice(0, 30);
  const itens = lista.map((m) => `
    <item>
      <title>${esc(m.titulo)}</title>
      <link>${SITE.url}/materia/${m.slug}</link>
      <guid>${SITE.url}/materia/${m.slug}</guid>
      <category>${esc(nomeEditoria(m.editoria))}</category>
      <pubDate>${new Date(m.data).toUTCString()}</pubDate>
      <description>${esc(m.linhaFina ?? "")}</description>
    </item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>${esc(SITE.nome)}</title><link>${SITE.url}</link>
  <description>${esc(SITE.slogan)}</description><language>pt-BR</language>${itens}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
