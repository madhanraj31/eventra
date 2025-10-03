"use client"

import { motion } from "framer-motion"

export function BadgeShelf({ badges }: { badges: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {badges.map((b, i) => (
        <motion.span
          key={b}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: i * 0.05, type: "spring", stiffness: 240, damping: 18 }}
          className="text-xs px-2.5 py-1 rounded-full glass neon-border"
        >
          {b}
        </motion.span>
      ))}
    </div>
  )
}
