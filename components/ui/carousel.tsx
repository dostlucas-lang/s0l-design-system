"use client"

import * as React from "react"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"
import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@/components/ui/icon"

// Mirrors the Figma Carousel: the Slot (CarouselContent with the slides) and,
// 24px below, the Controls: Button Ghost arrows at both ends and the
// Indicators between them. Items (2 / 3 / 4 / 5 / > 5) × Current Item come
// from the slides and the selected one. Above 5 slides only 5 indicators
// show, and an end one shrinks to 8px while more slides sit past it.

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type CarouselProps = {
  /** Embla options. `loop` is on by default, so the arrows never dead-end. */
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  setApi?: (api: CarouselApi) => void
  /**
   * Names each slide for screen readers ("1 de 5"), unless the slide has its
   * own aria-label. Pass one in the product's language.
   */
  getSlideLabel?: (index: number, count: number) => string
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: CarouselApi
  scrollPrev: () => void
  scrollNext: () => void
  scrollTo: (index: number) => void
  canScrollPrev: boolean
  canScrollNext: boolean
  /** Number of slides (Figma Items) and the selected one (Current Item). */
  count: number
  selectedIndex: number
}

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }

  return context
}

// Reads one value from Embla, refreshed on every select / reInit.
function useEmblaValue<T>(
  api: CarouselApi,
  read: (api: NonNullable<CarouselApi>) => T,
  fallback: T
) {
  const subscribe = React.useCallback(
    (onChange: () => void) => {
      api?.on("select", onChange)
      api?.on("reInit", onChange)
      return () => {
        api?.off("select", onChange)
        api?.off("reInit", onChange)
      }
    },
    [api]
  )

  return React.useSyncExternalStore(
    subscribe,
    () => (api ? read(api) : fallback),
    () => fallback
  )
}

const defaultSlideLabel = (index: number, count: number) =>
  `${index + 1} de ${count}`

const reducedMotionQuery = "(prefers-reduced-motion: reduce)"

function usePrefersReducedMotion() {
  return React.useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(reducedMotionQuery)
      query.addEventListener("change", onChange)
      return () => query.removeEventListener("change", onChange)
    },
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false
  )
}

function Carousel({
  opts,
  setApi,
  plugins,
  getSlideLabel = defaultSlideLabel,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel({ loop: true, ...opts }, plugins)

  const canScrollPrev = useEmblaValue(api, (api) => api.canScrollPrev(), false)
  const canScrollNext = useEmblaValue(api, (api) => api.canScrollNext(), false)
  const count = useEmblaValue(api, (api) => api.scrollSnapList().length, 0)
  const selectedIndex = useEmblaValue(api, (api) => api.selectedScrollSnap(), 0)

  // Reduced motion: the arrows jump to the slide instead of sliding.
  const jump = usePrefersReducedMotion()
  const scrollPrev = React.useCallback(() => api?.scrollPrev(jump), [api, jump])
  const scrollNext = React.useCallback(() => api?.scrollNext(jump), [api, jump])
  const scrollTo = React.useCallback(
    (index: number) => api?.scrollTo(index, jump),
    [api, jump]
  )

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        scrollPrev()
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        scrollNext()
      }
    },
    [scrollPrev, scrollNext]
  )

  React.useEffect(() => {
    if (!api || !setApi) return
    setApi(api)
  }, [api, setApi])

  // Slide names ("2 de 5"): the slides don't know their own index.
  React.useEffect(() => {
    if (!api) return
    const label = () => {
      const slides = api.slideNodes()
      slides.forEach((slide, index) => {
        if (slide.hasAttribute("aria-labelledby")) return
        if (slide.dataset.label === "own") return
        if (slide.hasAttribute("aria-label") && !slide.dataset.label) {
          slide.dataset.label = "own"
          return
        }
        slide.dataset.label = "auto"
        slide.setAttribute("aria-label", getSlideLabel(index, slides.length))
      })
    }
    label()
    api.on("reInit", label)
    return () => {
      api.off("reInit", label)
    }
  }, [api, getSlideLabel])

  const contextValue = React.useMemo(
    () => ({
      carouselRef,
      api,
      scrollPrev,
      scrollNext,
      scrollTo,
      canScrollPrev,
      canScrollNext,
      count,
      selectedIndex,
    }),
    [
      carouselRef,
      api,
      scrollPrev,
      scrollNext,
      scrollTo,
      canScrollPrev,
      canScrollNext,
      count,
      selectedIndex,
    ]
  )

  return (
    <CarouselContext.Provider value={contextValue}>
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn("flex w-full flex-col gap-6", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        // The region needs a name: pass aria-label (or aria-labelledby).
        {...(!props["aria-labelledby"] && { "aria-label": "Carrossel" })}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

// Figma Slot: the slides, 16px apart when more than one is in view.
//
// The viewport clips the slides out of view, but it reaches 8px past the
// Slot on every side (-m-2 p-2, so the layout doesn't move) and doesn't cut
// what sits there: shadows (Card), focus outlines. The 16px between slides
// keeps the next one out of that 8px. Embla measures the container, not the
// viewport, so the padding doesn't shift the snaps.
function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef } = useCarousel()

  return (
    <div
      ref={carouselRef}
      className="-m-2 overflow-hidden p-2"
      data-slot="carousel-content"
    >
      <div className={cn("-ml-4 flex", className)} {...props} />
    </div>
  )
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn("min-w-0 shrink-0 grow-0 basis-full pl-4", className)}
      {...props}
    />
  )
}

// Figma Button Ghost: 40px, 20px arrow in Icon/Primary.
function CarouselPrevious({
  className,
  label = "Slide anterior",
  ...props
}: React.ComponentProps<typeof Button> & { label?: string }) {
  const { scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      data-slot="carousel-previous"
      variant="ghost"
      size="md"
      iconOnly
      aria-label={label}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      className={cn("touch-manipulation text-icon-primary", className)}
      {...props}
    >
      <HugeiconsIcon icon={ArrowLeft02Icon} />
    </Button>
  )
}

function CarouselNext({
  className,
  label = "Próximo slide",
  ...props
}: React.ComponentProps<typeof Button> & { label?: string }) {
  const { scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      data-slot="carousel-next"
      variant="ghost"
      size="md"
      iconOnly
      aria-label={label}
      disabled={!canScrollNext}
      onClick={scrollNext}
      className={cn("touch-manipulation text-icon-primary", className)}
      {...props}
    >
      <HugeiconsIcon icon={ArrowRight02Icon} />
    </Button>
  )
}

// At most 5 indicators, keeping the selected one in the middle when it can.
const MAX_INDICATORS = 5

function getIndicatorWindow(count: number, selectedIndex: number) {
  if (count <= MAX_INDICATORS) {
    return Array.from({ length: count }, (_, index) => ({
      index,
      overflow: false,
    }))
  }

  const start = Math.min(
    Math.max(selectedIndex - Math.floor(MAX_INDICATORS / 2), 0),
    count - MAX_INDICATORS
  )
  const end = start + MAX_INDICATORS - 1

  return Array.from({ length: MAX_INDICATORS }, (_, offset) => {
    const index = start + offset
    // Figma Overflow: an end indicator with more slides past it.
    const overflow =
      (index === start && start > 0) || (index === end && end < count - 1)
    return { index, overflow }
  })
}

// Figma Indicators: 12px dots 12px apart, Background/Accent/Strong for the
// selected slide and Background/Disabled/Strong for the rest; an Overflow
// one is 8px. They only show where the carousel is: the arrows and the
// keyboard move it, so the dots aren't controls. Screen readers get the
// position from a hidden "Slide 2 of 5" text, announced when it changes.
function CarouselIndicators({
  className,
  getLabel = (index, count) => `Slide ${index + 1} de ${count}`,
  ...props
}: React.ComponentProps<"div"> & {
  /** The position read by screen readers, such as "Slide 2 of 5". */
  getLabel?: (index: number, count: number) => string
}) {
  const { count, selectedIndex } = useCarousel()

  return (
    <div
      data-slot="carousel-indicators"
      className={cn("flex items-center gap-3", className)}
      {...props}
    >
      {count > 0 && (
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {getLabel(selectedIndex, count)}
        </span>
      )}
      {getIndicatorWindow(count, selectedIndex).map(({ index, overflow }) => {
        const active = index === selectedIndex
        return (
          <span
            key={index}
            aria-hidden="true"
            data-slot="carousel-indicator"
            data-active={active || undefined}
            data-overflow={overflow || undefined}
            className="size-3 shrink-0 rounded-full bg-background-disabled-strong data-overflow:size-2 data-active:bg-background-accent-strong"
          />
        )
      })}
    </div>
  )
}

// Figma Controls: the arrows at both ends and the Indicators in the middle.
function CarouselControls({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="carousel-controls"
      className={cn("flex items-center justify-between", className)}
      {...props}
    >
      <CarouselPrevious />
      <CarouselIndicators />
      <CarouselNext />
    </div>
  )
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselIndicators,
  CarouselControls,
  useCarousel,
}
