"use client"

import { useEffect, useMemo, useState } from "react"
import { motion, useSpring } from "framer-motion"
import { useMockData } from "@/context/MockDataContext"

export default function WorkerEarningsPage() {
  const { workers, events, transactions } = useMockData()
  const worker = workers[0]

  const eventIds = useMemo(
    () => events.filter((e) => (e.assignedWorkerIds ?? []).includes(worker.id)).map((e) => e.id),
    [events, worker.id],
  )

  const totalReleased = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "Release" && t.eventId && eventIds.includes(t.eventId))
        .reduce((sum, t) => sum + t.amount, 0),
    [transactions, eventIds],
  )

  const [displayValue, setDisplayValue] = useState(0)
  const spring = useSpring(0, { stiffness: 120, damping: 16 })

  useEffect(() => {
    spring.set(totalReleased)
    const unsub = spring.on("change", (v) => setDisplayValue(v))
    return () => unsub()
  }, [totalReleased, spring])

  return (
    <div>
      <h1 className="text-xl md:text-2xl font-semibold text-balance mb-4">Wallet</h1>
      <div className="rounded-2xl border border-border p-6 bg-card">
        <div className="text-sm opacity-80">Total Earned</div>
        <div className="text-3xl font-semibold mt-1">${displayValue.toFixed(0)}</div>
        <div className="mt-4 flex items-center gap-2">
          <motion.button
            className="px-3 py-1.5 text-sm rounded-md bg-primary text-primary-foreground"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          >
            Withdraw (UI)
          </motion.button>
          <span className="text-xs opacity-75">Escrow releases update automatically.</span>
        </div>
      </div>
    </div>
  )
}
