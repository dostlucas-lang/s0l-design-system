import { cn } from "@/lib/utils"

// Mirrors the Figma Skeleton colors: its two frames go from
// Background/Disabled/Strong to Background/Disabled/Soft. The pulse fades the
// Strong fill toward the Soft one instead of reproducing the Figma animation.
// Accessibility: a skeleton is decorative (aria-hidden) and, in high contrast
// (forced colors), outlined so it doesn't vanish. Wrap the placeholders of a
// region in SkeletonGroup: it marks the region busy and tells screen readers
// it is loading.
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-md bg-background-disabled-strong forced-colors:outline forced-colors:outline-1 forced-colors:outline-[GrayText]",
        className
      )}
      {...props}
    />
  )
}

function SkeletonGroup({
  label = "Carregando",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Read by screen readers while the group shows ("Carregando"). */
  label?: string
}) {
  return (
    <div data-slot="skeleton-group" aria-busy="true" {...props}>
      <span role="status" className="sr-only">
        {label}
      </span>
      {children}
    </div>
  )
}

export { Skeleton, SkeletonGroup }
