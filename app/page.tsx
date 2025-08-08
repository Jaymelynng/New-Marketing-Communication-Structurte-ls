"use client"

import { TopBar } from "@/components/top-bar"
import { LeftNav } from "@/components/left-nav"
import { SectionCard } from "@/components/section-card"
import ContentCard from "@/components/content-card"
import { contentCards, newsItems } from "@/lib/mock-data"
import { useEffect, useState } from "react"

export default function Page() {
  const gymName = "GymVision"

  // Admin-configured default month (fallback if localStorage not set)
  const ADMIN_DEFAULT_MONTH = "January 2025"
  const [selectedMonth, setSelectedMonth] = useState<string>(ADMIN_DEFAULT_MONTH)

  // Load the admin-set month from localStorage (simulating Admin Panel setting)
  useEffect(() => {
    try {
      const adminMonth = localStorage.getItem("admin:activeMonth")
      if (adminMonth) setSelectedMonth(adminMonth)
    } catch {}
  }, [])

  const months = [
    "January 2025",
    "February 2025",
    "March 2025",
    "April 2025",
    "May 2025",
    "June 2025",
  ]

  // existing totals
  const totalUploads = contentCards.reduce((acc, c) => acc + c.totalRequired, 0)
  const uploaded = contentCards.reduce((acc, c) => acc + c.uploaded, 0)
  const percent = Math.round((uploaded / Math.max(1, totalUploads)) * 100)

  return (
    <div className="min-h-screen flex bg-[#f3eeee] text-grayMedium">
      {/* LEFT SIDEBAR */}
      <LeftNav active="Ambassador Hub" />

      {/* MAIN */}
      <main className="flex-1">
        {/* TOP BAR */}
        <TopBar platform="GVGymVision" />

        {/* DASHBOARD HEADER (centered) */}
        <section className="px-4 pt-6">
          <div className="mx-auto max-w-7xl">
            <SectionCard className="bg-[rgba(173,178,198,0.10)]">
              <div className="flex flex-col items-center gap-4 text-center">
                <h1 className="title-xl font-extrabold">
                  {gymName} — {selectedMonth} Content Plan
                </h1>

                <div className="flex items-center gap-3">
                  <select
                    className="rounded-md border border-grayLight bg-white px-3 py-2 text-sm shadow-[0_4px_10px_rgba(0,0,0,0.06)]"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    aria-label="Month"
                  >
                    {months.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Centered Progress */}
                <div className="mt-1 flex w-full flex-col items-center gap-2">
                  <span className="overline tracking-wider">MY PROGRESS</span>
                  <div className="h-4 w-full max-w-[560px] overflow-hidden rounded-full bg-[#e6e6e6] shadow-[inset_0_2px_6px_rgba(0,0,0,0.10)]">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${percent}%`,
                        background:
                          "linear-gradient(90deg,#b48f8f 0%, #b38d8d 60%, #c3a5a5 100%)",
                      }}
                    />
                  </div>
                  <div className="text-sm tabular-nums">
                    {percent}% • {uploaded}/{totalUploads} uploads
                  </div>
                </div>
              </div>
            </SectionCard>
          </div>
        </section>

        {/* NEWS */}
        <section className="px-4 pt-4">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6">
            <SectionCard className="bg-[rgba(180,143,143,0.10)]">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="title-xl font-extrabold">
                  {"Stats / News & Updates (last 3)"}
                </h3>
                <span className="cursor-pointer text-sm text-rosePrimary hover:opacity-90">
                  {"View All News & Resources →"}
                </span>
              </div>
              <ul className="space-y-3 text-sm">
                {newsItems.slice(0, 3).map((n) => (
                  <li
                    key={n.id}
                    className="rounded-lg border border-grayLight bg-white p-3 shadow-[0_6px_12px_rgba(0,0,0,0.06)]"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium">{n.title}</span>
                      <span className="text-grayMedium">– {n.date}</span>
                    </div>
                    <p className="mt-1">{n.preview}</p>
                  </li>
                ))}
              </ul>
            </SectionCard>
          </div>
        </section>

        {/* CARD GRID */}
        <section className="px-4 pb-10 pt-4">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {contentCards.map((c) => (
              <ContentCard
                key={c.id}
                id={c.id}
                title={c.title}
                status={c.status}
                description={c.description}
                tags={c.tags}
                totalRequired={c.totalRequired}
                uploaded={c.uploaded}
                formatIcons={c.formatIcons}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
