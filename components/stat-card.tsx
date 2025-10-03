"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export function StatCard({
  label,
  value,
  hint,
  glow,
  delay = 0,
}: {
  label: string
  value: string | number
  hint?: string
  glow?: boolean
  delay?: number
}) {
  return (
    <motion.div
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay }}
      className={cn("rounded-xl p-4 bg-card border border-border", glow && "ring-1 ring-primary/30")}
    >
      <div className="text-sm opacity-80">{label}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
      {hint && <div className="text-xs opacity-70 mt-1">{hint}</div>}
    </motion.div>
  )
}
