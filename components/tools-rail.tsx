import { SectionCard } from "./section-card"

export function ToolsRail() {
  return (
    <SectionCard className="h-fit">
      <div className="title-sm mb-2">{"Future Tools — Coming Soon"}</div>
      <div className="space-y-3">
        {["#ffffff", "#e6e6e6", "#c3a5a5", "#ffffff"].map((bg, i) => (
          <div
            key={i}
            className="h-12 rounded-md border border-grayLight shadow-[0_8px_16px_rgba(0,0,0,0.08)]"
            style={{ background: bg }}
          />
        ))}
      </div>
    </SectionCard>
  )
}
