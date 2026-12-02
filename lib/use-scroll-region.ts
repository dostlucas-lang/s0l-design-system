import * as React from "react"

// A scrolling area with no focusable content can't be scrolled with the
// keyboard (WCAG 2.1.1). While it overflows and holds nothing focusable,
// it joins the Tab order so the arrow keys and Page Up / Down scroll it.
const focusableSelector =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'

export function useScrollRegion<T extends HTMLElement>(
  forwardedRef?: React.Ref<T>
) {
  const [node, setNode] = React.useState<T | null>(null)
  const [scrollable, setScrollable] = React.useState(false)

  React.useEffect(() => {
    if (!node) return
    const update = () =>
      setScrollable(
        node.scrollHeight > node.clientHeight + 1 &&
          !Array.from(node.querySelectorAll(focusableSelector)).some(
            (child) => child !== node
          )
      )
    update()
    const resize = new ResizeObserver(update)
    resize.observe(node)
    const mutation = new MutationObserver(update)
    mutation.observe(node, { childList: true, subtree: true })
    return () => {
      resize.disconnect()
      mutation.disconnect()
    }
  }, [node])

  const attach = React.useCallback(
    (element: T | null) => {
      setNode(element)
      assignRef(forwardedRef, element)
    },
    [forwardedRef]
  )

  return [attach, scrollable ? 0 : undefined] as const
}

function assignRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") ref(value)
  else if (ref) (ref as React.RefObject<T | null>).current = value
}

// The focus ring of a scrolling area, drawn inside its edges.
export const scrollRegionFocusClassName =
  "focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-border-accent-strong focus-visible:outline-solid"

// Warns in development when a dialog has no accessible name (no Title,
// aria-label or aria-labelledby): screen readers only announce "dialog".
export function useDialogNameWarning<T extends HTMLElement>(component: string) {
  const ref = React.useRef<T>(null)
  React.useEffect(() => {
    const env = (globalThis as { process?: { env?: { NODE_ENV?: string } } })
      .process?.env?.NODE_ENV
    if (env === "production") return
    const frame = requestAnimationFrame(() => {
      const node = ref.current
      if (!node) return
      const named =
        node.getAttribute("aria-label")?.trim() ||
        node
          .getAttribute("aria-labelledby")
          ?.split(/\s+/)
          .some((id) => document.getElementById(id)?.textContent?.trim())
      if (!named) {
        console.warn(
          `[S0L] ${component} sem nome acessível: use o título (${component}Title) ou aria-label.`
        )
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [component])
  return ref
}
