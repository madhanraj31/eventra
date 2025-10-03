"use client"

import { useState } from "react"
import Link from "next/link"
import { useMockData } from "@/context/MockDataContext"
import { ApplicantsModal } from "@/components/organizer/applicants-modal"
import { Button } from "@/components/ui/button"

export default function OrganizerEvents() {
  const { events, updateEvent } = useMockData()
  const [appsFor, setAppsFor] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">My Events</h1>
      <ul className="space-y-3">
        {events.map((e) => (
          <li key={e.id} className="p-3 rounded-lg border border-border">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-medium">{e.title}</div>
                <div className="text-xs opacity-70">
                  {e.date} • {e.status} • {e.workersAssigned} assigned
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setAppsFor(e.id)}>
                  Applicants
                </Button>
                <Link href={`/organizer/event/${e.id}`} className="px-3 py-2 border border-border rounded-md text-sm">
                  Open
                </Link>
                <Button variant="ghost" onClick={() => updateEvent(e.id, { status: "Cancelled" })}>
                  Cancel
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {appsFor && <ApplicantsModal eventId={appsFor} open={true} onClose={() => setAppsFor(null)} />}
    </div>
  )
}
