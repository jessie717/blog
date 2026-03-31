import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40", className)}
      {...props}
    />
  )
)
Card.displayName = "Card"

export { Card }
