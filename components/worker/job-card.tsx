"use client"

import { motion } from "framer-motion"

export function JobCard({
  title,
  organizerName,
  date,
  pay,
  onApply,
  onPreview,
  delay = 0,
}: {
  title: string
  organizerName: string
  date: string
  pay?: number
  onApply?: () => void
  onPreview?: () => void
  delay?: number
}) {
  return (
    <motion.div
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 240, damping: 18, delay }}
      className="rounded-xl border border-border bg-card p-4 group relative overflow-hidden"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm opacity-80">{organizerName}</p>
        </div>
        <div className="text-right">
          <p className="text-sm opacity-80">{new Date(date).toLocaleDateString()}</p>
          {pay != null && <p className="text-xs opacity-70">Pay: ${pay}</p>}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
        <button onClick={onApply} className="px-3 py-1.5 text-sm rounded-md bg-primary text-primary-foreground">
          Quick Apply
        </button>
        <button onClick={onPreview} className="px-3 py-1.5 text-sm rounded-md bg-secondary">
          View Details
        </button>
      </div>
    </motion.div>
  )
}
