"use client"

import { motion } from "framer-motion"

export function StreakTracker({ days = 21, activeCount = 7 }: { days?: number; activeCount?: number }) {
  const arr = Array.from({ length: days }, (_, i) => i)
  const activeStart = Math.max(0, days - activeCount)
  return (
    <div>
      <div className="grid grid-cols-7 gap-2">
        {arr.map((i) => {
          const active = i >= activeStart
          return (
            <motion.div
              key={i}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.02, type: "spring", stiffness: 260, damping: 18 }}
              className="h-6 w-6 rounded-md border border-border grid place-items-center text-[10px]"
              style={{
                background: active ? "oklch(0.28 0.06 150)" : "transparent",
                boxShadow: active ? "0 0 14px -6px var(--primary)" : "none",
              }}
              aria-label={active ? "Streak day active" : "Streak day"}
            />
          )
        })}
      </div>
      <motion.div
        initial={{ width: 0, opacity: 0.6 }}
        animate={{ width: "100%", opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.2 }}
        className="h-0.5 mt-2 rounded-full"
        style={{ background: "var(--primary)", boxShadow: "0 0 18px -6px var(--primary)" }}
        aria-hidden
      />
    </div>
  )
}
