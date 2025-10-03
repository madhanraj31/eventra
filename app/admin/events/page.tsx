"use client"

import { useMockData } from "@/context/MockDataContext"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Modal95 } from "@/components/modal-95"
import { useToast } from "@/context/ToastContext"

export default function EventsPage() {
  const { events, updateEventStatus } = useMockData()
  const [selected, setSelected] = useState<string | null>(null)
  const toast = useToast()
  const event = events.find((e) => e.id === selected)

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Events</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left opacity-70">
              <th className="py-2">Title</th>
              <th>Organizer</th>
              <th>Date</th>
              <th>Workers</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {events.map((e, i) => (
                <motion.tr
                  key={e.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: i * 0.02 }}
                  className="border-t border-[oklch(0.28_0.02_165)/0.5] hover:bg-[oklch(0.2_0.02_165)] cursor-pointer"
                  onClick={() => setSelected(e.id)}
                >
                  <td className="py-2">{e.title}</td>
                  <td>{e.organizerName}</td>
                  <td>{e.date}</td>
                  <td>{e.workersAssigned}</td>
                  <td>
                    <span className="px-2 py-0.5 rounded-full text-xs glass neon-border">{e.status}</span>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <Modal95 open={!!event} onClose={() => setSelected(null)} ariaLabel="Event Detail">
        {event && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-4">
              <div className="rounded-xl p-3 glass neon-border">
                <h3 className="font-semibold mb-2">{event.title}</h3>
                <div className="h-64 rounded-lg bg-[oklch(0.2_0.02_165)] grid place-items-center">
                  <span className="opacity-70">Map preview (dark placeholder)</span>
                </div>
              </div>
              <div className="rounded-xl p-3 glass neon-border">
                <h3 className="font-semibold mb-2">Media</h3>
                <div className="grid grid-cols-2 gap-3">
                  {event.media.map((m, i) => (
                    <div key={i} className="rounded-lg overflow-hidden border border-[oklch(0.28_0.02_165)]">
                      <img src={m.url || "/placeholder.svg"} alt={m.label} className="w-full h-36 object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-xl p-3 glass neon-border">
                <h3 className="font-semibold mb-2">Timeline</h3>
                <ol className="space-y-2 text-sm">
                  {["Pending", "Approved", "In Progress", "Completed"].map((s, i) => (
                    <motion.li
                      key={s}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-2"
                    >
                      <span className="h-2 w-2 rounded-full neon-green inline-block" />
                      {s}
                    </motion.li>
                  ))}
                </ol>
              </div>
              <div className="rounded-xl p-3 glass neon-border space-y-2">
                <h3 className="font-semibold">Actions</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    className="px-3 py-1.5 rounded-md neon-green text-sm"
                    onClick={() => {
                      updateEventStatus(event.id, "Approved")
                      toast({ title: "Event approved", status: "success" })
                    }}
                  >
                    Approve
                  </button>
                  <button
                    className="px-3 py-1.5 rounded-md bg-[oklch(0.25_0.02_165)] text-sm"
                    onClick={() => {
                      updateEventStatus(event.id, "Cancelled")
                      toast({ title: "Event cancelled", status: "warning" })
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    className="px-3 py-1.5 rounded-md bg-[oklch(0.25_0.02_165)] text-sm"
                    onClick={() => {
                      updateEventStatus(event.id, "Completed")
                      toast({ title: "Forced complete", status: "info" })
                    }}
                  >
                    Force Complete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal95>
    </div>
  )
}
