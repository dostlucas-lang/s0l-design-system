import { tokens } from "@/tokens/data"
import { getCollection, resolve } from "@/tokens/lib"

// Contraste da WCAG entre dois tokens semânticos, calculado do snapshot do
// Figma. Cores com transparência são compostas sobre o fundo, e o fundo sobre
// Background/Primary.

type Rgba = [number, number, number, number]

function parse(hex: string): Rgba {
  const channel = (i: number) => parseInt(hex.slice(i, i + 2), 16)
  return [
    channel(1),
    channel(3),
    channel(5),
    hex.length > 7 ? channel(7) / 255 : 1,
  ]
}

function over(top: Rgba, bottom: Rgba): Rgba {
  const mix = (i: number) => top[i] * top[3] + bottom[i] * (1 - top[3])
  return [mix(0), mix(1), mix(2), 1]
}

function luminance(color: Rgba) {
  const [r, g, b] = color.slice(0, 3).map((value) => {
    const v = value / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(
  foreground: string,
  background: string,
  modes: Record<string, number>
) {
  const color = (path: string) =>
    parse(String(resolve(tokens, { collection: "Mode", path }, modes).value))
  const surface = over(color(background), color("Background/Primary"))
  const a = luminance(over(color(foreground), surface))
  const b = luminance(surface)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

/** O menor contraste do par no tema, entre os nove modos de Accent. */
export function minContrast(
  foreground: string,
  background: string,
  theme: "light" | "dark"
) {
  return Math.min(
    ...getCollection(tokens, "Accent").modes.map((_, index) =>
      contrast(foreground, background, {
        Mode: theme === "light" ? 0 : 1,
        Accent: index,
      })
    )
  )
}
