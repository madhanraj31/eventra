"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { EventEditor } from "./event-editor"
import { useMockData } from "@/context/MockDataContext"

export function CreateEventModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { createEvent } = useMockData()
  const [submitting, setSubmitting] = useState(false)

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
              className="bg-card border border-border rounded-xl w-[95vw] h-[95vh] overflow-auto p-4"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold">Create Event</h2>
                <button onClick={onClose} className="opacity-70 hover:opacity-100">
                  ×
                </button>
              </div>
              <EventEditor
                onSubmit={(data) => {
                  if (submitting) return
                  setSubmitting(true)
                  const id = createEvent({
                    title: data.title,
                    organizerId: data.organizerId,
                    organizerName: data.organizerName,
                    date: data.date,
                    media: data.media,
                    applications: [],
                    assignedWorkerIds: [],
                    budget: data.budget,
                    escrow: data.escrow,
                    descriptionBlocks: data.descriptionBlocks,
                    status: "Pending",
                  })
                  setTimeout(() => {
                    setSubmitting(false)
                    onClose()
                  }, 400)
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
