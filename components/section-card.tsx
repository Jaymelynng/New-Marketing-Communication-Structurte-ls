import { cn } from "@/lib/utils"

// Consistent section shell with your 3D shadow and light border
export function SectionCard({
  className,
  children,
  padded = true,
  as: Comp = "div",
}: {
  className?: string
  children: React.ReactNode
  padded?: boolean
  as?: any
}) {
  return (
    <Comp
      className={cn(
        "rounded-xl border border-grayLight bg-white shadow-[0_8px_16px_rgba(0,0,0,0.08)]",
        padded && "p-4",
        className
      )}
    >
      {children}
    </Comp>
  )
}
