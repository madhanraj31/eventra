"use client"

import { useMockData } from "@/context/MockDataContext"
import { motion } from "framer-motion"
import { useMemo } from "react"

export default function FinancePage() {
  const { transactions } = useMockData()
  const escrow = useMemo(() => {
    return transactions.filter((t) => t.type === "Escrow Hold").reduce((a, b) => a + b.amount, 0)
  }, [transactions])

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Finance</h2>
      <div className="rounded-xl p-4 glass neon-border">
        <div className="text-sm opacity-80">Escrow Balance</div>
        <motion.div
          initial={{ y: 6, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl font-semibold mt-1"
        >
          ${escrow}
        </motion.div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {transactions.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ x: 14, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.03 }}
            className="rounded-xl p-3 glass neon-border"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{t.type}</div>
                <div className="text-xs opacity-70">{t.date}</div>
              </div>
              <div className="text-right">
                <div className="font-semibold">${t.amount}</div>
                <div className="text-xs opacity-70">{t.status}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
