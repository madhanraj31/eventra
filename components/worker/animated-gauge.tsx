"use client"

import { motion } from "framer-motion"

export function AnimatedGauge({
  value,
  label,
}: {
  value: number // 0-100
  label?: string
}) {
  const clamped = Math.max(0, Math.min(100, value))
  const r = 42
  const c = 2 * Math.PI * r
  const offset = c * (1 - clamped / 100)

  return (
    <div className="flex items-center gap-4">
      <svg width="110" height="110" viewBox="0 0 110 110" className="shrink-0">
        <circle cx="55" cy="55" r={r} stroke="var(--border)" strokeWidth="10" fill="none" />
        <motion.circle
          cx="55"
          cy="55"
          r={r}
          stroke="var(--primary)"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          initial={{ strokeDasharray: c, strokeDashoffset: c }}
          animate={{ strokeDasharray: c, strokeDashoffset: offset }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
        />
      </svg>
      <div>
        <p className="text-2xl font-semibold">{Math.round(clamped)}%</p>
        {label && <p className="text-sm opacity-80">{label}</p>}
      </div>
    </div>
  )
}
