"use client"

import { motion, AnimatePresence } from "framer-motion"

export function Leaderboard({
  open,
  data,
}: {
  open: boolean
  data: { name: string; points: number }[]
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, rotateX: -10 }}
          animate={{ opacity: 1, rotateX: 0 }}
          exit={{ opacity: 0, rotateX: -6 }}
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          className="rounded-xl p-4 glass neon-border"
        >
          <h3 className="font-semibold mb-3">Leaderboard</h3>
          <ul className="space-y-2">
            {data
              .sort((a, b) => b.points - a.points)
              .slice(0, 5)
              .map((d, idx) => (
                <motion.li
                  key={d.name}
                  initial={{ x: 12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center justify-between rounded-lg px-3 py-2 glass"
                >
                  <span>
                    {idx + 1}. {d.name}
                  </span>
                  <span className="text-sm opacity-80">{d.points} pts</span>
                </motion.li>
              ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
