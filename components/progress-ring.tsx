"use client"

import { motion } from "framer-motion"

export function ProgressRing({ value, size = 72 }: { value: number; size?: number }) {
  const r = (size - 8) / 2
  const c = 2 * Math.PI * r
  const offset = c - (value / 100) * c
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block">
      <circle cx={size / 2} cy={size / 2} r={r} stroke="oklch(0.3 0.02 165)" strokeWidth="8" fill="transparent" />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="oklch(0.86 0.17 150)"
        strokeWidth="8"
        strokeLinecap="round"
        fill="transparent"
        initial={{ strokeDasharray: `${c} ${c}`, strokeDashoffset: c }}
        animate={{ strokeDashoffset: offset }}
        transition={{ type: "spring", stiffness: 200, damping: 24 }}
      />
    </svg>
  )
}
