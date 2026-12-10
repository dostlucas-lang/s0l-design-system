// Site de documentação de uso do S0L (`npm run docs`). Usa os componentes e o
// tema direto do código-fonte, pelo alias `@/`, como o Storybook.
import path from "node:path"

import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

const root = path.resolve(import.meta.dirname, "..")

export default defineConfig({
  root: import.meta.dirname,
  // Caminho em que o site é servido. No GitHub Pages ele fica em
  // /s0l-design-system/ (o workflow `docs.yml` define DOCS_BASE); local, na raiz.
  base: process.env.DOCS_BASE ?? "/",
  publicDir: path.join(root, "public"),
  plugins: [tailwindcss()],
  resolve: {
    alias: [{ find: /^@\//, replacement: `${root}/` }],
  },
  build: {
    outDir: path.join(root, "docs-dist"),
    emptyOutDir: true,
  },
})
