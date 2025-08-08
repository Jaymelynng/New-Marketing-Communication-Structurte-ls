"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { StatusChip } from "./status-chip"
import { ImagePlus, UploadCloud, X } from 'lucide-react'

export type ContentCardProps = {
id: string
formatIcons: string
uploaded: number
totalRequired: number
title: string
status: "todo" | "in-progress" | "complete"
description: string
tags: string[]
}

export default function ContentCard({
id,
formatIcons,
uploaded,
totalRequired,
title,
status,
description,
tags,
}: ContentCardProps) {
const isComplete = status === "complete"
const cta =
  status === "todo"
    ? "Start Task"
    : status === "in-progress"
    ? "Continue Task"
    : "View Submission"
const ctaColor = isComplete ? "bg-mauve" : "bg-rosePrimary"

const inputRef = useRef<HTMLInputElement | null>(null)
const [coverSrc, setCoverSrc] = useState<string | null>(null)
const [dragActive, setDragActive] = useState(false)

// Load from localStorage on mount
useEffect(() => {
  try {
    const saved = localStorage.getItem(`cover:${id}`)
    if (saved) setCoverSrc(saved)
  } catch {}
}, [id])

const saveCover = useCallback((dataUrl: string) => {
  setCoverSrc(dataUrl)
  try {
    localStorage.setItem(`cover:${id}`, dataUrl)
  } catch {}
}, [id])

const clearCover = useCallback(() => {
  setCoverSrc(null)
  try {
    localStorage.removeItem(`cover:${id}`)
  } catch {}
}, [id])

const handleFiles = useCallback((files?: FileList | null) => {
  const file = files?.[0]
  if (!file) return
  if (!file.type.startsWith("image/")) return
  const reader = new FileReader()
  reader.onload = () => {
    if (typeof reader.result === "string") {
      saveCover(reader.result)
    }
  }
  reader.readAsDataURL(file)
}, [saveCover])

const onDrop = useCallback((e: React.DragEvent) => {
  e.preventDefault()
  e.stopPropagation()
  setDragActive(false)
  handleFiles(e.dataTransfer?.files)
}, [handleFiles])

const onDragOver = useCallback((e: React.DragEvent) => {
  e.preventDefault()
  e.stopPropagation()
  setDragActive(true)
}, [])

const onDragLeave = useCallback((e: React.DragEvent) => {
  e.preventDefault()
  e.stopPropagation()
  setDragActive(false)
}, [])

return (
  <article className="group relative flex h-full flex-col rounded-xl border border-grayLight bg-white p-4 shadow-[0_8px_16px_rgba(0,0,0,0.08)]">
    {/* Meta row */}
    <div className="mb-3 flex items-center justify-between text-[13px] text-grayMedium">
      <span className="font-medium">{formatIcons}</span>
      <span className="rounded-full bg-offWhite px-2 py-0.5 text-[11px]">
        {uploaded}/{totalRequired}
      </span>
    </div>

    {/* Cover upload / preview (now square) */}
    <div
      className={[
        "relative mb-4 aspect-square w-full overflow-hidden rounded-lg border-2 border-dashed text-3xl",
        dragActive ? "bg-[#e6e6e6] border-rosePrimary" : "bg-offWhite border-grayLight",
      ].join(" ")}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      aria-label="Cover image upload area"
    >
      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {coverSrc ? (
        <>
          {/* Preview image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverSrc || "/placeholder.svg?height=400&width=400&query=square%20image%20preview"}
            alt="Cover preview"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Overlay actions */}
          <div className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
          <div className="absolute right-2 top-2 flex gap-2">
            <Button
              type="button"
              className="rounded-md bg-white/90 text-grayMedium hover:opacity-90 shadow-[0_6px_12px_rgba(0,0,0,0.08)]"
              onClick={() => inputRef.current?.click()}
              aria-label="Change cover"
            >
              <ImagePlus className="mr-1 h-4 w-4" />
              Change
            </Button>
            <Button
              type="button"
              variant="outline"
              className="rounded-md border-grayLight bg-white/90 text-grayMedium hover:opacity-90"
              onClick={clearCover}
              aria-label="Remove cover"
            >
              <X className="mr-1 h-4 w-4" />
              Remove
            </Button>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="absolute inset-0 grid place-items-center text-grayMedium"
        >
          <div className="flex flex-col items-center justify-center gap-2">
            <UploadCloud className="h-6 w-6 opacity-80" />
            <span className="text-sm">Click or drag an image here</span>
          </div>
        </button>
      )}
    </div>

    {/* Title + Status */}
    <div className="mb-2 flex items-center justify-between gap-2">
      <h3 className="title-sm line-clamp-1">{title}</h3>
      <StatusChip status={status} />
    </div>

    {/* Description */}
    <p className="mb-3 line-clamp-3 text-sm text-grayMedium">{description}</p>

    {/* Tags */}
    <div className="mb-4 flex flex-wrap gap-2">
      {tags.slice(0, 2).map((t) => (
        <span
          key={t}
          className="inline-flex items-center rounded-full bg-rosePrimary px-2 py-0.5 text-[11px] text-white"
        >
          {t}
        </span>
      ))}
      {tags.length > 2 && (
        <span className="inline-flex items-center rounded-full bg-rosePrimary px-2 py-0.5 text-[11px] text-white">
          +{tags.length - 2}
        </span>
      )}
    </div>

    {/* CTA */}
    <Button className={`mt-auto w-full rounded-lg border border-[#e5e7eb] text-white hover:opacity-90 ${ctaColor}`}>
      {cta}
    </Button>

    {/* Hover lift */}
    <div className="pointer-events-none absolute inset-0 rounded-xl transition-[transform,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]" />
  </article>
)
}
