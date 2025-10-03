"use client"

import { useMemo } from "react"
import { useParams } from "next/navigation"
import { useMockData } from "@/context/MockDataContext"
import { Button } from "@/components/ui/button"

export default function OrganizerEventDetail() {
  const { id } = useParams<{ id: string }>()
  const { events, workers } = useMockData()
  const event = useMemo(() => events.find((e) => e.id === id), [events, id])
  const assigned = useMemo(
    () => workers.filter((w) => event?.assignedWorkerIds?.includes(w.id ?? "")),
    [workers, event],
  )

  if (!event) return <p className="opacity-70">Event not found.</p>

  return (
    <div className="grid md:grid-cols-[1fr_320px] gap-6">
      <div className="space-y-4">
        <h1 className="text-xl font-semibold">{event.title}</h1>
        <div className="text-sm opacity-75">
          {event.date} • {event.status}
        </div>
        <div className="space-y-3">
          {(event.descriptionBlocks ?? [{ type: "text", value: "No description." }]).map((b, idx) => (
            <div key={idx} className="p-3 rounded-lg border border-border bg-secondary/30">
              {b.type === "text" && <p>{(b as any).value}</p>}
              {b.type === "image" && (
                <img src={(b as any).url || "/placeholder.svg"} alt="Event block" className="rounded-md" />
              )}
              {b.type === "pdf" && (
                <a className="underline" href={(b as any).url} target="_blank" rel="noreferrer">
                  Open PDF
                </a>
              )}
              {b.type === "map" && <div className="text-sm opacity-70">Map pin placeholder</div>}
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">Request More Workers</Button>
          <Button>Release Payment (UI)</Button>
        </div>
      </div>
      <aside className="space-y-3">
        <div className="p-3 rounded-lg border border-border">
          <div className="font-semibold mb-2">Assigned Workers</div>
          <ul className="space-y-2">
            {assigned.length === 0 && <li className="text-sm opacity-70">None assigned yet.</li>}
            {assigned.map((w) => (
              <li key={w.id} className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-muted" aria-hidden />
                <div>
                  <div className="text-sm font-medium">{w.name}</div>
                  <div className="text-xs opacity-70">{w.domains.join(", ")}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-3 rounded-lg border border-border">
          <div className="font-semibold mb-2">Chat</div>
          <div className="text-sm opacity-70">Chat placeholder</div>
        </div>
        <div className="p-3 rounded-lg border border-border">
          <Button className="w-full">Share / QR</Button>
        </div>
      </aside>
    </div>
  )
}
