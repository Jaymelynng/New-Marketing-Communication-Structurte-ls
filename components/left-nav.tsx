"use client"

import { Star, Camera, Share2, Palette, Calculator, Lightbulb } from 'lucide-react'

export function LeftNav({
active = "Ambassador Hub",
}: {
active?: "Dashboard" | "Ambassador Hub" | "Content Ideas Hub"
}) {
const itemBase =
  "w-full text-left h-11 px-3 py-2 rounded-md text-sm transition-shadow"
const neutral =
  "bg-white border border-grayLight shadow-[0_8px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.10)]"
const activeStyles =
  "text-white shadow-[0_10px_18px_rgba(179,141,141,0.35)] border border-[#b38d8d66]"

const tools = [
  {
    label: "Instagram Guide",
    href: "https://example.com/instagram-guide",
    tint: "rgba(180,143,143,0.24)", // mauve
    Icon: Camera,
  },
  {
    label: "Facebook Toolkit",
    href: "https://example.com/facebook-toolkit",
    tint: "rgba(173,178,198,0.24)", // blueGray
    Icon: Share2,
  },
  {
    label: "SharePoint",
    href: "https://example.com/sharepoint",
    tint: "rgba(230,230,230,0.9)", // offWhite
    Icon: Share2,
  },
  {
    label: "Canva",
    href: "https://example.com/canva",
    tint: "#ffffff", // white
    Icon: Palette,
  },
  {
    label: "Tuition Estimator",
    href: "#",
    tint: "#ffffff",
    Icon: Calculator,
    comingSoon: true,
  },
  {
    label: "Submit your tool idea",
    href: "https://example.com/submit-tool",
    tint: "#ffffff",
    Icon: Lightbulb,
    comingSoon: false,
  },
] as const

return (
  <aside
    className="sticky top-0 hidden h-screen w-[280px] shrink-0 border-r border-grayLight/90 p-5 lg:block overflow-y-auto"
    style={{
      background:
        "linear-gradient(180deg, #d6c5bf 0%, rgba(214,197,191,0.92) 40%, rgba(214,197,191,0.75) 100%)",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45)",
    }}
    aria-label="Sidebar navigation and tools"
  >
    {/* Big Title */}
    <div className="mb-6">
      <div
        className="inline-flex h-9 w-9 items-center justify-center rounded-md text-white text-sm align-middle mr-2"
        style={{
          background: "linear-gradient(180deg,#b48f8f,#b38d8d)",
          boxShadow: "0 6px 14px rgba(180,143,143,0.35)",
        }}
        aria-label="Logo GV"
      >
        {"GV"}
      </div>
      <span className="text-[1.125rem] font-extrabold tracking-[0.2px] text-grayMedium">
        {"GVGymVision"}
      </span>
    </div>

    {/* Section Label */}
    <div className="overline mb-2">{"Navigation"}</div>

    {/* Spread-out Nav Buttons */}
    <nav className="flex flex-col gap-4 text-grayMedium">
      <button
        className={`${itemBase} ${
          active === "Dashboard" ? activeStyles : neutral
        }`}
        style={active === "Dashboard" ? { background: "#c3a5a5" } : {}}
      >
        {"Dashboard"}
      </button>
      <button
        className={`${itemBase} ${
          active === "Ambassador Hub" ? activeStyles : neutral
        }`}
        style={
          active === "Ambassador Hub"
            ? { background: "linear-gradient(180deg,#c3a5a5,#b38d8d)" }
            : {}
        }
      >
        <span className="inline-flex items-center gap-2">
          <Star className="h-3.5 w-3.5" />
          {"Ambassador Hub"}
        </span>
      </button>
      <button
        className={`${itemBase} ${
          active === "Content Ideas Hub" ? activeStyles : neutral
        }`}
        style={
          active === "Content Ideas Hub" ? { background: "#c3a5a5" } : {}
        }
      >
        {"Content Ideas Hub"}
      </button>
    </nav>

    {/* Room for future stuff */}
    <div className="py-8" />

    {/* Spacer */}
    <div className="py-6" />

    {/* Toolkit */}
    <div
      role="region"
      aria-labelledby="toolkit-header"
      className="rounded-2xl overflow-hidden border border-grayLight shadow-[0_10px_20px_rgba(0,0,0,0.10)] mb-4"
      style={{ background: "rgba(180,143,143,0.18)" }}
    >
      {/* Sticky header bar */}
      <div
        id="toolkit-header"
        className="sticky top-0 z-10 bg-[#b48f8f] px-4 py-2 text-white"
        style={{ boxShadow: "0 2px 6px rgba(0,0,0,0.08)" }}
      >
        <h2 className="text-sm font-extrabold tracking-wide">{"Toolkit"}</h2>
      </div>

      {/* Panel content */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {tools.map(({ label, href, tint, Icon, comingSoon }) => (
            <a
              key={label}
              href={comingSoon ? undefined : href}
              target={comingSoon ? undefined : "_blank"}
              rel={comingSoon ? undefined : "noopener noreferrer"}
              aria-label={label}
              aria-disabled={comingSoon ? "true" : "false"}
              className={`group flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-grayLight text-grayMedium shadow-[0_8px_16px_rgba(0,0,0,0.08)] transition-all ${comingSoon ? "opacity-70 pointer-events-none" : "hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]"}`}
              style={{ background: tint }}
            >
              <Icon className="h-5 w-5 opacity-80" />
              <div className="px-2 text-center text-[13px] font-medium leading-tight">
                {label}
              </div>
              {comingSoon && (
                <div className="text-[11px] uppercase tracking-wide text-grayMedium/80">
                  {"Coming Soon"}
                </div>
              )}
            </a>
          ))}
        </div>
      </div>
    </div>
  </aside>
)
}
