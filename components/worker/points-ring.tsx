"use client"

import { motion } from "framer-motion"
import { ProgressRing } from "@/components/progress-ring"

export function PointsRing({ value, size = 120 }: { value: number; size?: number }) {
  return (
    <div className="relative inline-grid place-items-center">
      <motion.div
        aria-hidden
        initial={{ opacity: 0.4, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="absolute inset-[-10%] rounded-full"
        style={{
          boxShadow: "0 0 60px 10px var(--primary)",
        }}
      />
      <ProgressRing value={value} size={size} />
    </div>
  )
}
