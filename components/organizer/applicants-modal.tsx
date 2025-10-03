"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useMockData } from "@/context/MockDataContext"
import { useMemo } from "react"
import { Button } from "@/components/ui/button"

export function ApplicantsModal({
  eventId,
  open,
  onClose,
}: {
  eventId: string
  open: boolean
  onClose: () => void
}) {
  const { events, workers, assignWorker } = useMockData()
  const event = useMemo(() => events.find((e) => e.id === eventId), [events, eventId])

  if (!event) return null
  const apps = event.applications ?? []

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="fixed inset-0 grid place-items-center p-3">
            <motion.div
              className="bg-card border border-border rounded-xl w-[95vw] max-w-3xl max-h-[95vh] overflow-auto p-4"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold">Applicants</h2>
                <button onClick={onClose} className="opacity-70 hover:opacity-100">
                  ×
                </button>
              </div>
              <div className="space-y-3">
                {apps.length === 0 && <p className="text-sm opacity-70">No applicants yet.</p>}
                {apps.map((a) => {
                  const w = workers.find((x) => x.id === a.workerId)
                  return (
                    <div
                      key={a.workerId}
                      className="p-3 rounded-lg border border-border flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-muted" aria-hidden />
                        <div>
                          <div className="font-medium">{w?.name ?? a.workerId}</div>
                          <div className="text-xs opacity-70">
                            KYC: {a.kycStatus ?? "Unknown"} • Rating: {a.rating ?? "-"}
                          </div>
                          {a.note && <div className="text-xs opacity-80 mt-1">{a.note}</div>}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="secondary" onClick={() => assignWorker(event.id, a.workerId)}>
                          Accept
                        </Button>
                        <Button variant="ghost">Decline</Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
