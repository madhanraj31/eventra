"use client"

import { motion } from "framer-motion"

export function SkillTagCloud({ skills }: { skills: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((s, i) => (
        <motion.span
          key={s + i}
          whileHover={{ y: -2, scale: 1.04 }}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.03 * i, type: "spring", stiffness: 220, damping: 16 }}
          className="px-2.5 py-1 rounded-full text-xs bg-primary/15 border border-primary/40"
        >
          {s}
        </motion.span>
      ))}
    </div>
  )
}
