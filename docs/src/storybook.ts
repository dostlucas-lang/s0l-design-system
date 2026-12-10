// Endereço do Storybook do Design System. Por padrão, o Storybook publicado
// na Vercel. Para apontar para outro (ex.: o local, `npm run storybook`),
// defina VITE_STORYBOOK_URL ao rodar ou gerar a documentação:
//
//   VITE_STORYBOOK_URL=http://localhost:6006 npm run docs
export const STORYBOOK_URL = (
  import.meta.env.VITE_STORYBOOK_URL ?? "https://s0l-design-system.vercel.app"
).replace(/\/$/, "")

/**
 * Link para a página de Docs de um componente no Storybook, a partir do
 * `title` da story (ex.: "Components/Button" → components-button--docs).
 */
export function storybookDocsUrl(storyTitle: string) {
  const id = storyTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
  return `${STORYBOOK_URL}/?path=/docs/${id}--docs`
}
