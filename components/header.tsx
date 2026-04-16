"use client"

import { Bell, Search, Shield } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useState } from "react"
import Link from "next/link"

export function AppHeader({
  platformName = "Platform Name",
}: {
  platformName?: string
}) {
  const [searchValue, setSearchValue] = useState("")
  return (
    <header className="sticky top-0 z-50 w-full border-b border-grayLight bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <div
            aria-label="Logo"
            className="flex h-10 w-10 items-center justify-center rounded-md bg-rosePrimary text-white font-bold"
          >
            {"LG"}
          </div>
          <span className="text-base font-medium">{platformName}</span>
        </div>
        {/* Center */}
        <div className="hidden w-full max-w-xl flex-1 items-center gap-2 sm:flex">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-grayMedium" />
            <Input
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search…"
              className="w-full rounded-lg border-grayLight pl-9 text-grayMedium placeholder:text-grayMedium/70"
            />
          </div>
        </div>
        {/* Right */}
        <div className="flex items-center gap-3">
          <Link href="/admin/login">
            <Button variant="outline" size="sm" className="hidden sm:flex bg-transparent">
              <Shield className="h-4 w-4 mr-2" />
              Admin
            </Button>
          </Link>
          <button
            aria-label="Notifications"
            className={cn(
              "relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-grayLight bg-white hover:opacity-90",
            )}
          >
            <Bell className="size-5" />
            <span className="absolute right-2 top-2 inline-block h-2 w-2 rounded-full bg-rosePrimary" />
          </button>
        </div>
      </div>
    </header>
  )
}
