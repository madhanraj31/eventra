"use client"

import { motion } from "framer-motion"
import { useMemo } from "react"
import { useMockData } from "@/context/MockDataContext"

export default function WorkerMyJobsPage() {
  const { workers, events } = useMockData()
  const worker = workers[0]

  const { upcoming, pending, past } = useMemo(() => {
    const assigned = events.filter((e) => (e.assignedWorkerIds ?? []).includes(worker.id))
    const pending = events.filter((e) => (e.applications ?? []).some((a) => a.workerId === worker.id))
    return {
      upcoming: assigned.filter((e) => e.status !== "Completed"),
      pending,
      past: assigned.filter((e) => e.status === "Completed"),
    }
  }, [events, worker.id])

  return (
    <div className="space-y-6">
      <section>
        <h2 className="font-semibold mb-2">Upcoming</h2>
        <div className="space-y-3">
          {upcoming.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.04, type: "spring", stiffness: 240, damping: 18 }}
              className="rounded-xl border border-border p-4 bg-card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{e.title}</p>
                  <p className="text-sm opacity-80">{e.organizerName}</p>
                </div>
                <div className="text-sm opacity-80">{new Date(e.date).toLocaleDateString()}</div>
              </div>
              <div className="mt-2 text-xs opacity-75">Payment: {e.escrow ? "Escrow" : "Standard"}</div>
            </motion.div>
          ))}
          {upcoming.length === 0 && <p className="text-sm opacity-70">No upcoming jobs yet.</p>}
        </div>
      </section>

      <section>
        <h2 className="font-semibold mb-2">Pending Applications</h2>
        <div className="space-y-3">
          {pending.map((e) => (
            <div key={e.id} className="rounded-xl border border-border p-4 bg-card">
              <div className="flex items-center justify-between">
                <p className="font-medium">{e.title}</p>
                <span className="text-xs rounded px-2 py-1 bg-secondary">Submitted</span>
              </div>
              <p className="text-sm opacity-80">{e.organizerName}</p>
            </div>
          ))}
          {pending.length === 0 && <p className="text-sm opacity-70">No applications pending.</p>}
        </div>
      </section>

      <section>
        <h2 className="font-semibold mb-2">Past Jobs</h2>
        <div className="space-y-3">
          {past.map((e, idx) => (
            <div key={e.id} className="rounded-xl border border-border p-4 bg-card">
              <div className="flex items-center justify-between">
                <p className="font-medium">{e.title}</p>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: idx * 0.02 + i * 0.08 }}
                      className="h-4 w-4 rounded-full"
                      style={{
                        background:
                          i < Math.round((e.applications?.[0]?.rating ?? 4) - 0.01)
                            ? "var(--primary)"
                            : "var(--border)",
                      }}
                      aria-hidden
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm opacity-80">{e.organizerName}</p>
            </div>
          ))}
          {past.length === 0 && <p className="text-sm opacity-70">No past jobs yet.</p>}
        </div>
      </section>
    </div>
  )
}
