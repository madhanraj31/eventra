"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export function BadgeGallery({
  badges,
  className,
}: {
  badges: string[]
  className?: string
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {badges.map((b, i) => (
        <motion.span
          key={b + i}
          initial={{ y: 10, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05, type: "spring", stiffness: 240, damping: 18 }}
          className="text-xs px-2.5 py-1 rounded-full border border-primary/40 bg-primary/10"
          style={{ boxShadow: "0 0 18px -6px var(--primary)" }}
        >
          {b}
        </motion.span>
      ))}
    </div>
  )
}
