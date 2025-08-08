"use client"

import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Instruction = {
  id: string
  assetType: string
  assetName: string
  focus: string
  whatToCapture: string
  checklist: string[]
  formatSpecs: string
  additionalReqs: string
}

export type PostDetailData = {
  id: string
  theme: string
  creativeNeeded: { count: number; type: string }
  socialPlatforms: string[]
  conceptGoal: string
  strategy: {
    dataPoint: string
    trendingTopics: string
    hookIdea: string
    captionIdea: string
  }
  instructions: Instruction[]
}

function SectionCard({
  className,
  children,
  title,
}: {
  className?: string
  children: React.ReactNode
  title?: string
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-grayLight bg-white p-4 shadow-[0_8px_16px_rgba(0,0,0,0.08)]",
        className
      )}
    >
      {title && <h4 className="mb-2 font-semibold">{title}</h4>}
      {children}
    </div>
  )
}

function UploadCard({
  title = "Upload Card",
  focus = "Focus",
  format = "Specs",
  reqs = "Additional requirements",
  assetType = "Asset",
}: {
  title?: string
  focus?: string
  format?: string
  reqs?: string
  assetType?: string
}) {
  return (
    <div className="rounded-xl border border-grayLight bg-white p-4 shadow-[0_8px_16px_rgba(0,0,0,0.08)]">
      <div className="mb-3 flex h-40 items-center justify-center rounded-lg border-2 border-dashed border-grayLight text-3xl">
        {"📤"}
        <span className="sr-only">Upload area</span>
      </div>
      <h5 className="mb-1 font-semibold">{title}</h5>
      <p className="mb-1 text-sm"><span className="font-medium">Focus:</span> {focus}</p>
      <p className="mb-1 text-sm"><span className="font-medium">Format:</span> {format}</p>
      <p className="mb-3 text-sm"><span className="font-medium">Additional:</span> {reqs}</p>
      <div className="flex flex-wrap gap-2">
        <Button className="rounded-lg bg-rosePrimary text-white hover:opacity-90">
          {`Upload ${assetType}`}
        </Button>
        <Select defaultValue="pending">
          <SelectTrigger className="w-44 rounded-lg border-grayLight">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending Review</SelectItem>
            <SelectItem value="approved">Approved ✓</SelectItem>
            <SelectItem value="revision">Needs Revision</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" className="rounded-lg border-grayLight hover:opacity-90">
          {"💬 Add Feedback"}
        </Button>
        <Button variant="outline" className="rounded-lg border-grayLight hover:opacity-90">
          {"🔍 View Full Size"}
        </Button>
      </div>
    </div>
  )
}

export default function PostTabs({
  post,
}: {
  post?: PostDetailData
}) {
  const fallback: PostDetailData = useMemo(
    () => ({
      id: "p0",
      theme: "Theme placeholder",
      creativeNeeded: { count: 2, type: "Reels" },
      socialPlatforms: ["Instagram", "Facebook"],
      conceptGoal:
        "Placeholder concept and goal paragraph describing the content and outcomes.",
      strategy: {
        dataPoint: "Data point placeholder.",
        trendingTopics: "Trending topics placeholder.",
        hookIdea: "Hook idea placeholder.",
        captionIdea: "Caption idea placeholder.",
      },
      instructions: [
        {
          id: "x1",
          assetType: "Reel",
          assetName: "Sample Asset",
          focus: "Sample focus",
          whatToCapture: "What to capture...",
          checklist: ["Item 1", "Item 2"],
          formatSpecs: "1080x1920, MP4",
          additionalReqs: "None",
        },
      ],
    }),
    []
  )
  const data = post ?? fallback

  const tabs = [
    { key: "overview", label: "📋 Overview" },
    { key: "strategy", label: "🔥 Strategy" },
    { key: "instructions", label: "📝 Instructions" },
    { key: "comments", label: "💬 Comments / Comms" },
  ] as const

  const [active, setActive] = useState<(typeof tabs)[number]["key"]>("overview")
  const [uploadsOpen, setUploadsOpen] = useState(true)
  const [uploadMode, setUploadMode] = useState<"individual" | "final">("individual")

  return (
    <div className="w-full">
      {/* Sticky centered tabs */}
      <div className="sticky top-16 z-40 border-b border-grayLight bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto grid grid-cols-4 items-stretch text-center">
            {tabs.map((t) => {
              const isActive = active === t.key
              return (
                <button
                  key={t.key}
                  onClick={() => setActive(t.key)}
                  className={cn(
                    "py-3 font-medium transition-colors",
                    isActive
                      ? "border-b-2 border-rosePrimary text-rosePrimary"
                      : "text-grayMedium hover:opacity-90"
                  )}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {active === "overview" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-1 lg:grid-cols-2">
            {/* THEME */}
            <div className="lg:col-span-1">
              <SectionCard title="THEME">
                <p>{data.theme}</p>
              </SectionCard>
            </div>

            {/* Side-by-side small cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:col-span-1">
              <SectionCard title="Creative Needed">
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-extrabold text-rosePrimary">
                    {data.creativeNeeded.count}
                  </span>
                  <span className="mb-1 text-sm">{data.creativeNeeded.type}</span>
                </div>
              </SectionCard>
              <SectionCard title="Social Platforms">
                <div className="flex flex-wrap gap-2">
                  {data.socialPlatforms.map((p) => (
                    <span
                      key={p}
                      className="rounded-full bg-rosePrimary px-3 py-1 text-xs text-white"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </SectionCard>
            </div>

            {/* Concept & Goal full width */}
            <div className="lg:col-span-2">
              <SectionCard title="Concept & Goal">
                <p>{data.conceptGoal}</p>
              </SectionCard>
            </div>
          </div>
        )}

        {active === "strategy" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border-l-4 border-rosePrimary bg-offWhite p-4 shadow-[0_8px_16px_rgba(0,0,0,0.08)]">
              <h4 className="mb-2 font-semibold">{"📊 Data Point"}</h4>
              <p>{data.strategy.dataPoint}</p>
            </div>
            <div className="rounded-xl border-l-4 border-roseSecondary bg-warmBeige p-4 shadow-[0_8px_16px_rgba(0,0,0,0.08)]">
              <h4 className="mb-2 font-semibold">{"📈 Trending Topics"}</h4>
              <p>{data.strategy.trendingTopics}</p>
            </div>
            <div className="rounded-xl bg-mauve p-4 text-white shadow-[0_8px_16px_rgba(0,0,0,0.08)]">
              <h4 className="mb-2 font-semibold">{"💡 Hook Idea"}</h4>
              <p>{data.strategy.hookIdea}</p>
            </div>
            <div className="rounded-xl bg-blueGray p-4 text-white shadow-[0_8px_16px_rgba(0,0,0,0.08)]">
              <h4 className="mb-2 font-semibold">{"✍️ Caption Idea"}</h4>
              <p>{data.strategy.captionIdea}</p>
            </div>
          </div>
        )}

        {active === "instructions" && (
          <div className="space-y-6">
            {/* Instruction cards 2-column */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {data.instructions.map((ins, idx) => (
                <div
                  key={ins.id}
                  className="rounded-xl border border-grayLight bg-white p-4 shadow-[0_8px_16px_rgba(0,0,0,0.08)]"
                >
                  <h4 className="mb-1 font-semibold">
                    {`✅ ${ins.assetType} ${idx + 1}: ${ins.assetName}`}
                  </h4>
                  <p className="mb-3 text-sm text-grayMedium">
                    <span className="font-medium">Key Focus/Purpose:</span> {ins.focus}
                  </p>
                  <div className="space-y-2">
                    <div>
                      <p className="font-semibold">{"🎯 What to Capture"}</p>
                      <p className="text-sm">{ins.whatToCapture}</p>
                    </div>
                    <div>
                      <p className="font-semibold">{"📌 Checklist"}</p>
                      <ul className="list-disc pl-5 text-sm">
                        {ins.checklist.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <p className="text-sm">
                        <span className="font-semibold">Format:</span> {ins.formatSpecs}
                      </p>
                      <p className="text-sm">
                        <span className="font-semibold">Additional:</span> {ins.additionalReqs}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Upload Dashboard (collapsible) */}
            <div className="rounded-xl border border-grayLight bg-white shadow-[0_8px_16px_rgba(0,0,0,0.08)]">
              {/* Collapsible Header */}
              <button
                onClick={() => setUploadsOpen((v) => !v)}
                className="flex w-full items-center justify-between gap-3 rounded-t-xl px-4 py-3 hover:opacity-90"
              >
                <div className="text-left">
                  <h4 className="font-semibold">
                    {`Upload Dashboard — ${data.creativeNeeded.count} ${data.creativeNeeded.type} Required`}
                  </h4>
                  <p className="text-sm text-grayMedium">
                    {"👁️ Individual Uploads / 🔗 Final Content"}
                  </p>
                </div>
                <span className="text-xl">{uploadsOpen ? "▾" : "▸"}</span>
              </button>
              {uploadsOpen && (
                <div className="space-y-4 border-t border-grayLight p-4">
                  {/* Toggle */}
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => setUploadMode("individual")}
                      className={cn(
                        "rounded-lg border border-grayLight",
                        uploadMode === "individual"
                          ? "bg-rosePrimary text-white"
                          : "bg-offWhite text-grayMedium hover:opacity-90"
                      )}
                    >
                      {"👁️ Individual Uploads"}
                    </Button>
                    <Button
                      onClick={() => setUploadMode("final")}
                      className={cn(
                        "rounded-lg border border-grayLight",
                        uploadMode === "final"
                          ? "bg-rosePrimary text-white"
                          : "bg-offWhite text-grayMedium hover:opacity-90"
                      )}
                    >
                      {"🔗 Final Content"}
                    </Button>
                    <span className="text-sm text-grayMedium">
                      {"👤 Campaign Name Contributor"}
                    </span>
                  </div>

                  {uploadMode === "individual" ? (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {data.instructions.slice(0, 4).map((ins) => (
                        <UploadCard
                          key={ins.id}
                          title={`${ins.assetType}: ${ins.assetName}`}
                          focus={ins.focus}
                          format={ins.formatSpecs}
                          reqs={ins.additionalReqs}
                          assetType={ins.assetType}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed border-grayLight text-3xl">
                        {"🔗"}
                        <span className="sr-only">Final content dropzone</span>
                      </div>
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        <div className="space-y-2">
                          <label className="text-sm font-medium" htmlFor="pubUrl">
                            Published Content URL
                          </label>
                          <Input
                            id="pubUrl"
                            placeholder="https://..."
                            className="rounded-lg border-grayLight"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium" htmlFor="notes">
                            Final Notes
                          </label>
                          <Textarea
                            id="notes"
                            placeholder="Any final notes…"
                            className="min-h-[100px] rounded-lg border-grayLight"
                          />
                        </div>
                      </div>
                      {/* Status cards */}
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="rounded-xl border border-grayLight bg-white p-4 shadow-[0_8px_16px_rgba(0,0,0,0.08)]">
                          <p className="text-sm text-grayMedium">Content Status</p>
                          <p className="mt-1 font-semibold">Pending Review</p>
                        </div>
                        <div className="rounded-xl border border-grayLight bg-white p-4 shadow-[0_8px_16px_rgba(0,0,0,0.08)]">
                          <p className="text-sm text-grayMedium">Components</p>
                          <p className="mt-1 font-semibold">
                            {`${Math.min(4, data.instructions.length)} of ${data.instructions.length}`}
                          </p>
                        </div>
                        <div className="rounded-xl border border-grayLight bg-white p-4 shadow-[0_8px_16px_rgba(0,0,0,0.08)]">
                          <p className="text-sm text-grayMedium">Target Audience</p>
                          <p className="mt-1 font-semibold">Local HIIT prospects</p>
                        </div>
                      </div>
                      {/* Action bar */}
                      <div className="flex flex-wrap gap-2">
                        <Button className="rounded-lg bg-offWhite text-grayMedium hover:opacity-90 border border-grayLight">
                          Save Draft
                        </Button>
                        <Button className="rounded-lg bg-mauve text-white hover:opacity-90 border border-grayLight">
                          Publish Content
                        </Button>
                        <Button className="rounded-lg bg-rosePrimary text-white hover:opacity-90 border border-grayLight">
                          Schedule Post
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {active === "comments" && (
          <div className="space-y-4">
            <div className="space-y-3">
              {[
                {
                  author: "Alex (Coach)",
                  time: "2h ago",
                  text: "Let’s add a wide establishing shot before the close-ups.",
                },
                {
                  author: "Morgan (Social)",
                  time: "1h ago",
                  text: "Agreed. Also, can we try a softer intro hook line?",
                },
              ].map((c, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-grayLight bg-white p-3 shadow-[0_8px_16px_rgba(0,0,0,0.08)]"
                  style={{ borderLeft: "4px solid #b48f8f" /* rosePrimary */ }}
                >
                  <div className="mb-1 flex items-center gap-2 text-sm">
                    <span className="font-semibold">{c.author}</span>
                    <span className="text-grayMedium">• {c.time}</span>
                  </div>
                  <p className="text-sm">{c.text}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-grayLight bg-white p-4 shadow-[0_8px_16px_rgba(0,0,0,0.08)]">
              <Textarea
                placeholder="Write a comment…"
                className="mb-2 min-h-[100px] rounded-lg border-grayLight"
              />
              <Button className="rounded-lg bg-rosePrimary text-white hover:opacity-90">
                Post Comment
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
