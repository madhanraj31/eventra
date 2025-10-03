"use client"

import { motion } from "framer-motion"
import { useMemo } from "react"
import { useMockData } from "@/context/MockDataContext"
import { LeaderboardDeck } from "@/components/worker/leaderboard-deck"

export default function WorkerPointsPage() {
  const { workers } = useMockData()
  const me = workers[0]
  const leaderboard = useMemo(() => workers.map((w) => ({ name: w.name, points: w.points })), [workers])

  // demo ledger items
  const ledger = [
    { id: "l1", label: "Completed job review +", delta: +40 },
    { id: "l2", label: "KYC verified +", delta: +60 },
    { id: "l3", label: "Application bonus +", delta: +5 },
    { id: "l4", label: "Streak maintained +", delta: +15 },
  ]

  return (
    <div className="grid md:grid-cols-2 gap-5">
      <div className="rounded-2xl border border-border p-5 bg-card">
        <h3 className="font-semibold mb-3">Points Ledger</h3>
        <ul className="space-y-2">
          {ledger.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={{ x: 12, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.06, type: "spring", stiffness: 220, damping: 20 }}
              className="flex items-center justify-between rounded-lg px-3 py-2 bg-secondary/30 border border-border"
            >
              <span className="text-sm">{item.label}</span>
              <span className="text-sm" style={{ color: "var(--primary)" }}>
                {item.delta > 0 ? "+" : ""}
                {item.delta}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-border p-5 bg-card">
        <h3 className="font-semibold mb-3">Leaderboard</h3>
        <LeaderboardDeck data={leaderboard} />
        <div className="mt-6">
          <h4 className="font-medium mb-2">Achievements</h4>
          <div className="flex gap-2">
            {["Bronze", "Silver", "Gold"].map((t, i) => (
              <motion.div
                key={t}
                initial={{ scale: 0.9, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.08 }}
                className="px-2.5 py-1 rounded-md text-xs border border-primary/40 bg-primary/10"
                style={{ boxShadow: "0 0 16px -8px var(--primary)" }}
                aria-label={`${t} achievement`}
              >
                {t}
              </motion.div>
            ))}
          </div>
          <p className="text-xs opacity-70 mt-2">
            Current: {me.points >= 1000 ? "Gold" : me.points >= 600 ? "Silver" : "Bronze"}
          </p>
        </div>
      </div>
    </div>
  )
}
