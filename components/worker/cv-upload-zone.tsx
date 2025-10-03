"use client"

import type React from "react"

import { useCallback, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"

type Props = {
  onFile: (file: File) => void
  className?: string
}

type Ripple = { id: string; x: number; y: number }

export function CVUploadZone({ onFile, className }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [ripples, setRipples] = useState<Ripple[]>([])

  const triggerRipple = useCallback((e: React.MouseEvent | React.DragEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const x = ("clientX" in e ? e.clientX : 0) - rect.left
    const y = ("clientY" in e ? e.clientY : 0) - rect.top
    const id = Math.random().toString(36).slice(2)
    setRipples((r) => [...r, { id, x, y }])
    setTimeout(() => setRipples((r) => r.filter((rr) => rr.id !== id)), 650)
  }, [])

  const pick = useCallback(() => {
    inputRef.current?.click()
  }, [])

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      triggerRipple(e)
      const file = e.dataTransfer.files?.[0]
      if (file) onFile(file)
    },
    [onFile, triggerRipple],
  )

  const onChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) onFile(file)
    },
    [onFile],
  )

  return (
    <div
      onClick={(e) => {
        triggerRipple(e)
        pick()
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-secondary/40 hover:bg-secondary/60 transition cursor-pointer",
        "p-6 md:p-8",
        className,
      )}
      role="button"
      aria-label="Upload CV by clicking or dragging a file"
    >
      <div className="flex flex-col items-center text-center gap-2 pointer-events-none">
        <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center" aria-hidden>
          <span className="text-2xl">⬆️</span>
        </div>
        <p className="font-semibold text-pretty">Drag & drop your CV</p>
        <p className="text-sm opacity-80">PDF or image. Click to browse.</p>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,image/*"
        className="hidden"
        onChange={onChange}
        aria-hidden
      />

      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ scale: 0, opacity: 0.4 }}
            animate={{ scale: 12, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="pointer-events-none absolute rounded-full"
            style={{
              left: r.x,
              top: r.y,
              width: 24,
              height: 24,
              transform: "translate(-50%, -50%)",
              background: "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
              mixBlendMode: "screen",
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
