import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { lerMateria, listarMaterias } from "@/lib/content";
import { SITE, nomeEditoria } from "@/lib/site";
import { dataCurta } from "@/lib/datas";

// Card 1080×1350 (4:5) pronto para postar no feed do Instagram.
export async function generateStaticParams() {
  return (await listarMaterias()).map((m) => ({ slug: m.slug }));
}

const fonte = (p: string) => readFile(path.join(process.cwd(), "node_modules/@fontsource", p));

export async function GET(_req: Request, ctx: RouteContext<"/card/[slug]">) {
  const { slug } = await ctx.params;
  const m = await lerMateria(slug);
  if (!m) return new Response("Não encontrado", { status: 404 });

  const [serif7, serif4, sans6] = await Promise.all([
    fonte("newsreader/files/newsreader-latin-700-normal.woff"),
    fonte("newsreader/files/newsreader-latin-400-normal.woff"),
    fonte("ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff"),
  ]);

  let foto: string | null = null;
  if (m.imagem) {
    try {
      const buf = await readFile(path.join(process.cwd(), "public", m.imagem));
      const ext = path.extname(m.imagem).slice(1).replace("jpg", "jpeg");
      foto = `data:image/${ext};base64,${buf.toString("base64")}`;
    } catch {}
  }

  const tam = m.titulo.length > 110 ? 62 : m.titulo.length > 70 ? 74 : 88;
  const dominio = SITE.url.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div style={{ width: 1080, height: 1350, display: "flex", flexDirection: "column", background: "#F2EEE5", color: "#17150F", fontFamily: "Sans" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "56px 72px 28px", borderBottom: "3px solid #17150F", margin: "0 72px", paddingLeft: 0, paddingRight: 0 }}>
          <div style={{ display: "flex", fontFamily: "Serif", fontWeight: 700, fontSize: 52, letterSpacing: -1 }}>
            Economia<span style={{ color: "#F2EEE5", background: "#A3161A", padding: "0 10px", marginLeft: 4 }}>PA</span>
          </div>
          <div style={{ fontSize: 24, letterSpacing: 3, textTransform: "uppercase", color: "#A3161A" }}>{nomeEditoria(m.editoria)}</div>
        </div>
        {foto && <img src={foto} width={936} height={480} style={{ margin: "40px 72px 0", objectFit: "cover" }} alt="" />}
        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: foto ? "flex-start" : "flex-end", padding: "40px 72px 64px" }}>
          {m.exemplo && <div style={{ display: "flex", fontSize: 22, letterSpacing: 2, textTransform: "uppercase", color: "#A3161A", marginBottom: 18 }}>Exemplo · texto fictício</div>}
          <div style={{ fontFamily: "Serif", fontWeight: 700, fontSize: foto ? Math.round(tam * 0.78) : tam, lineHeight: 1.04, letterSpacing: -1.5 }}>{m.titulo}</div>
          {m.linhaFina && !foto && (
            <div style={{ fontFamily: "SerifR", fontSize: 34, lineHeight: 1.3, marginTop: 32, color: "#3d3a33" }}>{m.linhaFina}</div>
          )}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", margin: "0 72px", padding: "28px 0 56px", borderTop: "1px solid #17150F", fontSize: 24 }}>
          <span>{dataCurta(m.data)}</span>
          <span>Leia em {dominio}</span>
        </div>
      </div>
    ),
    {
      width: 1080,
      height: 1350,
      fonts: [
        { name: "Serif", data: serif7, weight: 700 },
        { name: "SerifR", data: serif4, weight: 400 },
        { name: "Sans", data: sans6, weight: 600 },
      ],
      headers: { "Content-Disposition": `inline; filename="${m.slug}-instagram.png"` },
    },
  );
}
