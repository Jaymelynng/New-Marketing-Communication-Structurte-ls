"use client"

import { Bell, Search, Shield } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function TopBar({
  platform = "GymVision",
}: {
  platform?: string
}) {
  return (
    <header
      role="banner"
      className="sticky top-0 z-40 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-grayLight px-4 py-3 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75 shadow-[0_10px_20px_rgba(0,0,0,0.06)]"
    >
      {/* Brand */}
      <div className="flex items-center gap-2">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-md text-white"
          style={{
            background: "linear-gradient(180deg,#b48f8f,#b38d8d)",
            boxShadow: "0 6px 14px rgba(180,143,143,0.35)",
          }}
          aria-label="Logo GV"
        >
          {"GV"}
        </div>
        <span className="title-sm">{platform}</span>
      </div>

      {/* Center Search */}
      <div className="relative mx-auto w-full max-w-[560px]">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-grayMedium/70" />
        <Input
          placeholder="Search..."
          className="w-full rounded-lg border-grayLight bg-white/95 pl-9 text-grayMedium placeholder:text-grayMedium/70 shadow-[0_6px_12px_rgba(0,0,0,0.06)]"
          aria-label="Search"
        />
      </div>

      <div className="flex items-center gap-3">
        <Link href="/admin/login">
          <Button
            variant="outline"
            size="sm"
            className="hidden sm:flex bg-white/95 border-grayLight shadow-[0_6px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_16px_rgba(0,0,0,0.10)]"
          >
            <Shield className="h-4 w-4 mr-2" />
            Admin
          </Button>
        </Link>
        <button
          aria-label="Notifications"
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-grayLight bg-white/95 shadow-[0_8px_16px_rgba(0,0,0,0.10)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.12)] transition-shadow"
        >
          <Bell className="size-5 text-grayMedium" />
          <span
            className="absolute right-2 top-2 inline-block h-2 w-2 rounded-full"
            style={{ background: "#b48f8f" }}
          />
        </button>
      </div>
    </header>
  )
}
