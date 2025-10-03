"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useMockData } from "@/context/MockDataContext"
import { CreateEventModal } from "@/components/organizer/create-event-modal"

export default function OrganizerDashboard() {
  const { events } = useMockData()
  const [open, setOpen] = useState(false)
  const stats = useMemo(() => {
    const active = events.filter((e) => e.status === "Approved" || e.status === "In Progress").length
    const pending = events.filter((e) => e.status === "Pending").length
    const assigned = events.reduce((acc, e) => acc + (e.assignedWorkerIds?.length ?? 0), 0)
    const escrow = events.filter((e) => e.escrow).length
    return { active, pending, assigned, escrow }
  }, [events])

  const recent = useMemo(() => events.slice(0, 6), [events])

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <Stat label="Active Events" value={stats.active} />
        <Stat label="Pending Approvals" value={stats.pending} />
        <Stat label="Workers Assigned" value={stats.assigned} />
        <Stat label="Escrow Spent" value={`$${events.reduce((a, e) => a + (e.budget ?? 0), 0)}`} />
      </div>

      <section className="space-y-2">
        <h2 className="font-semibold">Recent Activity</h2>
        <ul className="grid md:grid-cols-2 gap-3">
          {recent.map((e) => (
            <li key={e.id} className="p-3 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{e.title}</div>
                  <div className="text-xs opacity-70">
                    {e.date} • {e.status}
                  </div>
                </div>
                <Link className="text-sm underline" href={`/organizer/event/${e.id}`}>
                  Open
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CreateEventModal open={open} onClose={() => setOpen(false)} />

      <button
        aria-label="Create new event"
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-6 md:bottom-10 md:right-10 rounded-full bg-primary text-primary-foreground px-5 py-3 shadow-lg"
      >
        Create Event
      </button>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-border p-4 bg-secondary/30">
      <div className="text-xs opacity-70">{label}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  )
}
