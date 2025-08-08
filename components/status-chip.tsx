import { cn } from "@/lib/utils"

export function StatusChip({
  status = "todo",
}: {
  status?: "todo" | "in-progress" | "complete"
}) {
  const label =
    status === "todo" ? "Todo" : status === "in-progress" ? "In Progress" : "Complete"
  const color =
    status === "todo"
      ? "bg-blueGray text-white"
      : status === "in-progress"
      ? "bg-roseSecondary text-white"
      : "bg-mauve text-white"
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        color
      )}
    >
      {label}
    </span>
  )
}
