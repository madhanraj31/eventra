"use client"

import { useMockData } from "@/context/MockDataContext"
import { useState } from "react"
import { Modal95 } from "@/components/modal-95"
import { ProgressTrustMeter } from "@/components/progress-trust-meter"
import { BadgeShelf } from "@/components/badge-shelf"
import { ProgressRing } from "@/components/progress-ring"
import { motion } from "framer-motion"

export default function WorkersPage() {
  const { workers } = useMockData()
  const [open, setOpen] = useState<string | null>(null)
  const sel = workers.find((w) => w.id === open)

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Workers</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left opacity-70">
              <th className="py-2">Name</th>
              <th>Domains</th>
              <th>Points</th>
              <th>Rating</th>
              <th>KYC</th>
            </tr>
          </thead>
          <tbody>
            {workers.map((w, i) => (
              <motion.tr
                key={w.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                className="border-t border-[oklch(0.28_0.02_165)/0.5] hover:bg-[oklch(0.2_0.02_165)] cursor-pointer"
                onClick={() => setOpen(w.id)}
              >
                <td className="py-2">{w.name}</td>
                <td>{w.domains.join(", ")}</td>
                <td>{w.points}</td>
                <td>{"★".repeat(Math.round(w.rating))}</td>
                <td>{w.kycStatus}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal95 open={!!sel} onClose={() => setOpen(null)} ariaLabel="Worker profile">
        {sel && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-4">
              <div className="rounded-xl p-3 glass neon-border">
                <h3 className="font-semibold">{sel.name}</h3>
                <p className="text-sm opacity-80">{sel.email}</p>
                <div className="mt-3">
                  <BadgeShelf badges={sel.badges} />
                </div>
              </div>
              <div className="rounded-xl p-3 glass neon-border">
                <h4 className="font-semibold mb-2">Trust Score</h4>
                <ProgressTrustMeter value={sel.trustScore} />
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-xl p-3 glass neon-border grid place-items-center">
                <ProgressRing value={Math.min(100, Math.round((sel.points / 1000) * 100))} />
                <div className="mt-2 text-sm opacity-80">{sel.points} pts</div>
              </div>
              <div className="rounded-xl p-3 glass neon-border">
                <h4 className="font-semibold mb-2">Domains</h4>
                <ul className="text-sm opacity-85 list-disc ml-5">
                  {sel.domains.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </Modal95>
    </div>
  )
}
