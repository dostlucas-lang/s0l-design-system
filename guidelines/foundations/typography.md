# Typography

The Figma text styles are Tailwind utilities that set size, line height,
weight and letter spacing together. Combine one of them with a text color.

| Utility | Use for |
| --- | --- |
| `text-heading-x-large` | Hero numbers and presentation pages. |
| `text-heading-large` | Page title, always. |
| `text-heading-medium` | Section title. |
| `text-heading-small` | Panel and overlay titles: Modal, Drawer, Bottom Sheet. |
| `text-body-large` | Lead paragraphs. |
| `text-body-medium` | Default body text. |
| `text-body-small` | Captions, helper text, metadata. |
| `text-label-large` / `-medium` / `-small` | Short UI text: labels, tabs, table headers, card titles (`-medium`), values. |
| `text-label-x-small` | 12px. Only inside compact components (Badge, Bottom Bar), never in screens. |

Families:

- `font-primary` (Barlow) is the default for everything (`font-sans`).
- `font-secondary` (Inter) only where the Figma file uses it.
- `font-mono` (Geist Mono) for code. Keyboard keys (`Kbd`) use Barlow.

## Rules

- Always use a text style utility; never `text-sm`, `text-2xl`, `font-bold`
  or arbitrary sizes.
- Pair it with a color token: `text-heading-medium text-text-primary`,
  `text-body-small text-text-secondary`.
- One `text-heading-large` per screen. Don't skip levels for visual effect.
- Use `cn()` from the package to merge classes: it keeps both the text style
  and the text color.
