"use client"

import { motion } from "framer-motion"

export function ProgressTrustMeter({ value }: { value: number }) {
  return (
    <div className="rounded-full bg-[oklch(0.25_0.02_165)] p-1">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ type: "spring", stiffness: 180, damping: 22 }}
        className="h-3 rounded-full neon-green"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        role="progressbar"
      />
    </div>
  )
}
