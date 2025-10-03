"use client"

import type React from "react"
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"

type ToastStatus = "success" | "error" | "warning" | "info"
type ToastInput = {
  title: string
  message?: string
  status?: ToastStatus
  duration?: number
}
type ToastItem = ToastInput & { id: string; status: ToastStatus; duration: number }

const ToastContext = createContext<((t: ToastInput) => void) | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const push = useCallback((t: ToastInput) => {
    const item: ToastItem = {
      id: Math.random().toString(36).slice(2),
      title: t.title,
      message: t.message,
      status: t.status ?? "info",
      duration: t.duration ?? 5000,
    }
    setToasts((prev) => [...prev, item])
    return item.id
  }, [])

  const remove = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={push}>
      {children}
      <ToastViewport toasts={toasts} onRemove={remove} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error("useToast must be used within ToastProvider")
  return ctx
}

function statusGradient(status: ToastStatus) {
  switch (status) {
    case "success":
      return "bg-[var(--primary)]"
    case "error":
      return "bg-[var(--destructive)]"
    case "warning":
      return "bg-[oklch(0.7_0.08_85)]" // muted amber, not neon
    case "info":
    default:
      return "bg-[var(--accent)]"
  }
}

function ToastViewport({
  toasts,
  onRemove,
}: {
  toasts: ToastItem[]
  onRemove: (id: string) => void
}) {
  // Bottom-right desktop, bottom-center mobile
  return (
    <div
      className={cn(
        "fixed z-50 w-full px-4 pointer-events-none",
        "bottom-4 md:bottom-6",
        "md:right-6 md:w-auto md:max-w-md md:items-end",
        "flex justify-center md:justify-end",
      )}
      aria-live="polite"
      role="status"
    >
      <ul className="flex flex-col gap-3 w-full md:w-auto">
        <AnimatePresence>
          {toasts.map((t) => (
            <ToastCard key={t.id} item={t} onRemove={() => onRemove(t.id)} />
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}

function ToastCard({ item, onRemove }: { item: ToastItem; onRemove: () => void }) {
  const [progress, setProgress] = useState(100)
  const start = useRef<number | null>(null)
  const raf = useRef<number | null>(null)

  useEffect(() => {
    const step = (ts: number) => {
      if (start.current == null) start.current = ts
      const el = ts - start.current
      const pct = Math.max(0, 100 - (el / item.duration) * 100)
      setProgress(pct)
      if (pct > 0) {
        raf.current = requestAnimationFrame(step)
      } else {
        onRemove()
      }
    }
    raf.current = requestAnimationFrame(step)
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [item.duration, onRemove])

  return (
    <motion.li
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.98 }}
      className={cn("pointer-events-auto rounded-xl p-4 shadow-xl bg-card border border-border")}
    >
      <div className="flex items-start gap-3">
        <div className={cn("h-6 w-6 rounded-md", statusGradient(item.status))} aria-hidden />
        <div className="flex-1">
          <p className="font-semibold text-pretty">{item.title}</p>
          {item.message && <p className="text-sm opacity-80">{item.message}</p>}
        </div>
        <button
          aria-label="Dismiss notification"
          onClick={onRemove}
          className="opacity-70 hover:opacity-100 transition"
        >
          ×
        </button>
      </div>
      <div className="mt-3 h-1 w-full rounded-full bg-muted overflow-hidden">
        <div className={cn("h-full", statusGradient(item.status))} style={{ width: `${progress}%` }} />
      </div>
    </motion.li>
  )
}
