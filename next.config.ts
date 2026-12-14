import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Arquivos lidos do disco em tempo de execução (matérias, fontes do card do Instagram, fotos).
  outputFileTracingIncludes: {
    "/**": ["./content/**/*"],
    "/card/[slug]": [
      "./node_modules/@fontsource/newsreader/files/newsreader-latin-{400,700}-normal.woff",
      "./node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff",
      "./public/images/**/*",
    ],
  },
};

export default nextConfig;
