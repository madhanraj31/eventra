"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"

type Modal95Props = {
  open: boolean
  onClose: () => void
  children: React.ReactNode
  ariaLabel?: string
}

export function Modal95({ open, onClose, children, ariaLabel = "Dialog" }: Modal95Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose()
    }
    if (open) {
      document.addEventListener("keydown", onKey)
      // focus trap start
      ref.current?.focus()
    }
    return () => document.removeEventListener("keydown", onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          aria-hidden
        >
          <motion.div
            role="dialog"
            aria-label={ariaLabel}
            aria-modal="true"
            tabIndex={-1}
            ref={ref}
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.96, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            className={cn("w-[95vw] h-[95vh] bg-card border border-border rounded-2xl p-4 overflow-hidden")}
          >
            <div className="h-full overflow-auto pr-2">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
