import type { MetadataRoute } from "next";
import { listarMaterias } from "@/lib/content";
import { SITE, EDITORIAS } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lista = (await listarMaterias()).filter((m) => !m.exemplo);
  return [
    { url: SITE.url, changeFrequency: "hourly", priority: 1 },
    ...EDITORIAS.map((e) => ({ url: `${SITE.url}/editoria/${e.slug}`, changeFrequency: "daily" as const })),
    ...lista.map((m) => ({ url: `${SITE.url}/materia/${m.slug}`, lastModified: m.data })),
  ];
}
