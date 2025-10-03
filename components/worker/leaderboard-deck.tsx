"use client"

import { useState } from "react"
import { motion } from "framer-motion"

type Entry = { name: string; points: number }

export function LeaderboardDeck({ data }: { data: Entry[] }) {
  const top = data
    .slice()
    .sort((a, b) => b.points - a.points)
    .slice(0, 5)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {top.map((item, idx) => (
        <FlipCard key={item.name + idx} front={`${idx + 1}. ${item.name}`} back={`${item.points} pts`} />
      ))}
    </div>
  )
}

function FlipCard({ front, back }: { front: string; back: string }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <div
      className="relative h-20 rounded-xl border border-border cursor-pointer perspective-1000"
      onClick={() => setFlipped((f) => !f)}
      aria-label={`Leaderboard card ${front}`}
    >
      <motion.div
        className="absolute inset-0 rounded-xl grid place-items-center backface-hidden bg-card"
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
      >
        <span className="font-medium">{front}</span>
      </motion.div>
      <motion.div
        className="absolute inset-0 rounded-xl grid place-items-center backface-hidden bg-secondary/30 border border-border"
        style={{ transform: "rotateY(180deg)" }}
        initial={false}
        animate={{ rotateY: flipped ? 360 : 180 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
      >
        <span className="text-sm opacity-80">{back}</span>
      </motion.div>
    </div>
  )
}
