import { config, collection, fields, singleton } from "@keystatic/core";
import { EDITORIAS } from "./src/lib/site";

// Em desenvolvimento o painel grava direto nos arquivos do projeto.
// Em produção, grava no GitHub (cada publicação vira um commit e a Vercel
// refaz o site). Defina NEXT_PUBLIC_KEYSTATIC_REPO=usuario/repositorio na Vercel.
const repo = process.env.NEXT_PUBLIC_KEYSTATIC_REPO;

export default config({
  storage:
    process.env.NODE_ENV === "production" && repo
      ? { kind: "github", repo: repo as `${string}/${string}` }
      : { kind: "local" },
  ui: {
    brand: { name: "EconomiaPA · Redação" },
    navigation: { Conteúdo: ["materias"], Configurações: ["configuracoes"] },
  },
  collections: {
    materias: collection({
      label: "Matérias",
      slugField: "titulo",
      path: "content/materias/*",
      format: { contentField: "corpo" },
      entryLayout: "content",
      columns: ["titulo", "data"],
      schema: {
        titulo: fields.slug({
          name: { label: "Título", validation: { isRequired: true } },
          slug: { label: "Endereço (URL)", description: "Gerado a partir do título" },
        }),
        linhaFina: fields.text({
          label: "Linha fina",
          description: "Uma ou duas frases abaixo do título",
          multiline: true,
        }),
        editoria: fields.select({
          label: "Editoria",
          options: EDITORIAS.map((e) => ({ label: e.nome, value: e.slug })),
          defaultValue: "negocios",
        }),
        posicao: fields.select({
          label: "Posição na capa",
          description: "A manchete mais recente vira a principal da capa",
          options: [
            { label: "Manchete", value: "manchete" },
            { label: "Destaque", value: "destaque" },
            { label: "Normal", value: "normal" },
          ],
          defaultValue: "normal",
        }),
        data: fields.datetime({
          label: "Data e hora (horário de Belém)",
          defaultValue: { kind: "now" },
          validation: { isRequired: true },
        }),
        autor: fields.text({ label: "Autor", defaultValue: "Redação" }),
        imagem: fields.image({
          label: "Foto de capa",
          directory: "public/images/materias",
          publicPath: "/images/materias/",
        }),
        legenda: fields.text({ label: "Legenda e crédito da foto" }),
        rascunho: fields.checkbox({
          label: "Rascunho",
          description: "Marcado: a matéria não aparece no site",
          defaultValue: false,
        }),
        exemplo: fields.checkbox({
          label: "Conteúdo de exemplo",
          description: "Mostra um aviso de que o texto é fictício",
          defaultValue: false,
        }),
        corpo: fields.markdoc({ label: "Texto" }),
      },
    }),
  },
  singletons: {
    configuracoes: singleton({
      label: "Instagram e links",
      path: "content/configuracoes",
      schema: {
        instagram: fields.text({
          label: "@ do Instagram",
          description: "Sem o @. Ex.: economiapa",
        }),
        whatsapp: fields.text({
          label: "WhatsApp da redação",
          description: "Só números, com DDD. Ex.: 91999999999",
        }),
        email: fields.text({ label: "E-mail da redação" }),
        links: fields.array(
          fields.object({
            titulo: fields.text({ label: "Texto do botão" }),
            url: fields.url({ label: "Link" }),
          }),
          {
            label: "Links extras da página /links",
            itemLabel: (p) => p.fields.titulo.value || "Link",
          },
        ),
      },
    }),
  },
});
