"use client"

import type React from "react"

import { motion, type PanInfo } from "framer-motion"
import { useRef } from "react"

export function MobileSwipeCard({
  children,
  onApply,
  onReject,
}: {
  children: React.ReactNode
  onApply: () => void
  onReject: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  function onDragEnd(_: any, info: PanInfo) {
    const x = info.offset.x
    if (x > 120) onApply()
    else if (x < -120) onReject()
  }
  return (
    <motion.div
      ref={ref}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={onDragEnd}
      whileDrag={{ scale: 0.98 }}
      className="rounded-2xl border border-border bg-card p-4 relative overflow-hidden"
    >
      {/* Affordances */}
      <motion.div className="absolute left-2 top-2 text-xs opacity-70" initial={false} animate={{ opacity: 1 }}>
        {"← Reject"}
      </motion.div>
      <motion.div className="absolute right-2 top-2 text-xs opacity-70" initial={false} animate={{ opacity: 1 }}>
        {"Apply →"}
      </motion.div>
      {children}
    </motion.div>
  )
}
