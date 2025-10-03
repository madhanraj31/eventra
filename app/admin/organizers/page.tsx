"use client"

import { useMockData } from "@/context/MockDataContext"
import { useMemo, useState } from "react"
import { Modal95 } from "@/components/modal-95"
import { KYCPreview } from "@/components/kyc-preview"
import { motion } from "framer-motion"

export default function OrganizersPage() {
  const { organizers } = useMockData()
  const [q, setQ] = useState("")
  const [status, setStatus] = useState<"All" | "Pending" | "Approved" | "Rejected">("All")
  const [open, setOpen] = useState<string | null>(null)

  const list = useMemo(() => {
    return organizers.filter((o) => {
      const matches = o.name.toLowerCase().includes(q.toLowerCase()) || o.email.toLowerCase().includes(q.toLowerCase())
      const statusOk = status === "All" || o.verificationStatus === status
      return matches && statusOk
    })
  }, [organizers, q, status])

  const selected = organizers.find((o) => o.id === open)

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Organizers</h2>
      <div className="flex flex-wrap gap-2">
        <input
          placeholder="Search organizers..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="px-3 py-2 rounded-md bg-[oklch(0.2_0.02_165)] border border-[oklch(0.28_0.02_165)]"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as any)}
          className="px-3 py-2 rounded-md bg-[oklch(0.2_0.02_165)] border border-[oklch(0.28_0.02_165)]"
        >
          {["All", "Pending", "Approved", "Rejected"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {list.map((o, i) => (
          <motion.div
            key={o.id}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.03 }}
            className="rounded-xl p-3 glass neon-border cursor-pointer"
            onClick={() => setOpen(o.id)}
          >
            <div className="font-medium">{o.name}</div>
            <div className="text-sm opacity-80">{o.email}</div>
            <div className="text-xs mt-1 opacity-70">Events hosted: {o.eventsHosted}</div>
            <div className="mt-2">
              <span className="text-xs px-2 py-0.5 rounded-full glass neon-border">{o.verificationStatus}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <Modal95 open={!!selected} onClose={() => setOpen(null)} ariaLabel="Organizer detail">
        {selected && (
          <div className="max-w-4xl mx-auto space-y-4">
            <h3 className="text-lg font-semibold">{selected.name}</h3>
            <KYCPreview docs={selected.kycDocs} />
            <div className="flex gap-2">
              <button className="px-3 py-1.5 rounded-md neon-green text-sm">Approve</button>
              <button className="px-3 py-1.5 rounded-md bg-[oklch(0.25_0.02_165)] text-sm">Reject</button>
            </div>
          </div>
        )}
      </Modal95>
    </div>
  )
}
