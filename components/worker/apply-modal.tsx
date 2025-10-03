"use client"

import { useState } from "react"
import { Modal95 } from "@/components/modal-95"
import { useMockData } from "@/context/MockDataContext"
import { useToast } from "@/context/ToastContext"
import { PointsFlyUp } from "@/components/worker/points-fly-up"

export function ApplyModal({
  open,
  onClose,
  eventId,
  workerId,
}: {
  open: boolean
  onClose: () => void
  eventId: string
  workerId: string
}) {
  const { events, updateEvent, updateWorkerPoints } = useMockData()
  const toast = useToast()
  const [message, setMessage] = useState("")
  const [avail, setAvail] = useState("")
  const [fileName, setFileName] = useState<string | null>(null)
  const [anim, setAnim] = useState(false)

  function submit() {
    const evt = events.find((e) => e.id === eventId)
    if (!evt) return
    const apps = evt.applications ?? []
    const app = {
      workerId,
      note: `${avail ? `Availability: ${avail}. ` : ""}${message}`,
      submittedAt: new Date().toISOString(),
      proofs: fileName ? [{ label: "Attachment", url: "/images/doc-domain-cert.jpg" }] : [],
      rating: undefined,
      kycStatus: undefined,
    }
    updateEvent(eventId, { applications: [app, ...apps] })
    updateWorkerPoints(workerId, 5) // mini bonus for applying
    setAnim(true)
    setTimeout(() => setAnim(false), 1200)
    toast({ title: "Application submitted", message: "Organizer will review soon.", status: "success" })
    onClose()
  }

  return (
    <>
      <PointsFlyUp amount={5} active={anim} />
      <Modal95 open={open} onClose={onClose} ariaLabel="Apply to event">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Application</h2>
          <div className="grid gap-3 md:grid-cols-2">
            <label className="text-sm">
              Availability
              <input
                className="mt-1 w-full rounded-md bg-secondary/30 border border-border px-2 py-1"
                placeholder="e.g. Oct 12, 6am-2pm"
                value={avail}
                onChange={(e) => setAvail(e.target.value)}
              />
            </label>
            <label className="text-sm">
              Upload proof (optional)
              <input
                className="mt-1 block w-full text-xs"
                type="file"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
              />
            </label>
          </div>
          <label className="text-sm block">
            Message
            <textarea
              className="mt-1 w-full min-h-28 rounded-md bg-secondary/30 border border-border px-2 py-1"
              placeholder="Tell the organizer why you’re a great fit..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
          <div className="flex items-center justify-end gap-2">
            <button onClick={onClose} className="px-3 py-1.5 text-sm rounded-md bg-secondary">
              Cancel
            </button>
            <button onClick={submit} className="px-3 py-1.5 text-sm rounded-md bg-primary text-primary-foreground">
              Submit
            </button>
          </div>
        </div>
      </Modal95>
    </>
  )
}
