# EconomiaPA — site do jornal

Next.js 16 + Keystatic (painel de publicação). As matérias ficam em `content/materias/*.mdoc`
e as fotos em `public/images/materias/`.

## Rodar no computador

```bash
npm install
npm run dev
```

- Site: http://localhost:3000
- Painel da redação: http://localhost:3000/keystatic (em modo local grava direto nos arquivos)
- Página para a bio do Instagram: http://localhost:3000/links
- Card 1080×1350 de cada matéria: http://localhost:3000/card/<endereco-da-materia>

## Páginas

| Rota | O que é |
| --- | --- |
| `/` | Capa: manchete, destaques, últimas e blocos por editoria |
| `/editoria/<slug>` | Lista de uma editoria (Mineração, Agro, Portos e Logística, Energia, Emprego e Renda, Negócios, Belém) |
| `/materia/<slug>` | Matéria, com botões de compartilhar e download do card do Instagram |
| `/links` | Link da bio do Instagram: últimas 6 matérias + botões (com UTM `instagram/bio`) |
| `/imprensa` | Manchetes de economia de outros veículos (RSS), com link para o original |
| `/sobre` | Sobre e expediente (tem campos a preencher) |
| `/feed.xml`, `/sitemap.xml` | RSS e sitemap (matérias de exemplo ficam fora) |

Indicadores no topo (dólar, Selic meta, IPCA 12 meses) vêm da API pública do Banco Central (SGS)
e são atualizados a cada hora. Se a API falhar, aparece um aviso no lugar.

## Notícias de outros veículos

`src/lib/imprensa.ts` lê os RSS listados em `FONTES` a cada 30 minutos e mostra só título, fonte,
data e link (o texto fica no site original). Cada manchete é encaixada numa editoria por palavras-chave.
Para testar sem internet: `IMPRENSA_AMOSTRA=caminho/do/arquivo.xml npm run dev`.

Fontes atuais: Diário do Pará (seção Seu Bolso) e Agência Brasil (Economia, filtrada para o que cita o Pará).

## Publicar na Vercel (painel funcionando online)

1. Suba o projeto para um repositório no GitHub.
2. Importe o repositório na Vercel.
3. Variáveis de ambiente na Vercel:
   - `NEXT_PUBLIC_SITE_URL` = endereço final do site (ex.: `https://economiapa.com.br`)
   - `NEXT_PUBLIC_KEYSTATIC_REPO` = `usuario/repositorio`
4. O assistente automático do Keystatic só funciona rodando local. Online, crie o GitHub App à mão
   (GitHub > Settings > Developer settings > GitHub Apps), com callback
   `https://SEU-SITE/api/keystatic/github/oauth/callback`, permissão de escrita em Contents e
   Pull requests, e instale só no repositório do site. Depois cadastre na Vercel:
   `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` (texto aleatório
   de 32+ caracteres) e `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` (nome do app na URL), e faça novo deploy.
5. Daí em diante, cada matéria salva no painel vira um commit no GitHub e a Vercel atualiza o site
   sozinha (leva 1 a 2 minutos).

Sem o passo 3 e 4, o painel online não salva (o disco da Vercel é só leitura).

## Trocar nome, editorias e cores

- Nome, slogan e editorias: `src/lib/site.ts`
- Cores e tipografia: variáveis no topo de `src/app/globals.css`
- @ do Instagram, WhatsApp, e-mail e links extras: pelo painel, em "Instagram e links"
