"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useMockData } from "@/context/MockDataContext"
import { useToast } from "@/context/ToastContext"

type Block =
  | { type: "text"; value: string }
  | { type: "image"; url: string; label?: string }
  | { type: "pdf"; url: string; label?: string }
  | { type: "map"; label?: string; lat?: number; lng?: number }

export function EventEditor({
  onSubmit,
  initial,
}: {
  onSubmit: (data: {
    title: string
    organizerId: string
    organizerName: string
    date: string
    budget?: number
    escrow?: boolean
    descriptionBlocks: Block[]
    media: { type: "image" | "pdf"; url: string; label: string }[]
  }) => void
  initial?: Partial<{
    title: string
    date: string
    budget: number
    escrow: boolean
    descriptionBlocks: Block[]
  }>
}) {
  const { organizers } = useMockData()
  const { toast } = { toast: useToast() }
  const organizer = useMemo(() => organizers.find((o) => o.id === "org-1") ?? organizers[0], [organizers])
  const [title, setTitle] = useState(initial?.title ?? "")
  const [date, setDate] = useState(initial?.date ?? "")
  const [budget, setBudget] = useState<number | undefined>(initial?.budget)
  const [escrow, setEscrow] = useState<boolean>(initial?.escrow ?? false)
  const [blocks, setBlocks] = useState<Block[]>(initial?.descriptionBlocks ?? [])
  const [media, setMedia] = useState<{ type: "image" | "pdf"; url: string; label: string }[]>([])

  const addBlock = (type: Block["type"]) => {
    if (type === "text") setBlocks((b) => [...b, { type: "text", value: "" }])
    if (type === "image") setBlocks((b) => [...b, { type: "image", url: "/vibrant-outdoor-event.png" }])
    if (type === "pdf") setBlocks((b) => [...b, { type: "pdf", url: "/images/event-brief.pdf", label: "Brief" }])
    if (type === "map") setBlocks((b) => [...b, { type: "map", label: "Venue", lat: 0, lng: 0 }])
  }

  const submit = () => {
    if (!organizer) return
    onSubmit({
      title,
      organizerId: organizer.id,
      organizerName: organizer.name,
      date,
      budget,
      escrow,
      descriptionBlocks: blocks,
      media,
    })
    toast({ title: "Event saved", message: "Submitted for admin approval.", status: "success" })
  }

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="title">Event Title</Label>
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="My Great Event" />
        </div>
        <div>
          <Label htmlFor="date">Date</Label>
          <Input id="date" value={date} onChange={(e) => setDate(e.target.value)} placeholder="2025-12-31" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label>Event Type</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select or type new" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="conference">Conference</SelectItem>
              <SelectItem value="meetup">Meetup</SelectItem>
              <SelectItem value="wedding">Wedding</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>Budget</Label>
            <Input
              inputMode="numeric"
              placeholder="5000"
              value={budget ?? ""}
              onChange={(e) => setBudget(Number(e.target.value || 0))}
            />
          </div>
          <div>
            <Label>Escrow</Label>
            <Select value={escrow ? "yes" : "no"} onValueChange={(v) => setEscrow(v === "yes")}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="no">No</SelectItem>
                <SelectItem value="yes">Yes</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <Label>Description Blocks</Label>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => addBlock("text")}>
            Add Text
          </Button>
          <Button variant="secondary" onClick={() => addBlock("image")}>
            Add Image
          </Button>
          <Button variant="secondary" onClick={() => addBlock("pdf")}>
            Add PDF
          </Button>
          <Button variant="secondary" onClick={() => addBlock("map")}>
            Add Map Pin
          </Button>
        </div>
        <div className="space-y-3">
          {blocks.map((b, idx) => (
            <div key={idx} className="p-3 rounded-lg border border-border bg-secondary/30">
              {b.type === "text" && (
                <Textarea
                  value={b.value}
                  onChange={(e) =>
                    setBlocks((prev) => prev.map((x, i) => (i === idx ? { ...x, value: e.target.value } : x)))
                  }
                  placeholder="Add paragraph..."
                />
              )}
              {b.type === "image" && <div className="text-sm opacity-75">Image URL: {(b as any).url}</div>}
              {b.type === "pdf" && <div className="text-sm opacity-75">PDF: {(b as any).url}</div>}
              {b.type === "map" && <div className="text-sm opacity-75">Map pin placeholder (lat/lng)</div>}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <Button onClick={submit}>Submit Event</Button>
      </div>
    </div>
  )
}
