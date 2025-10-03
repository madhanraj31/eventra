"use client"

import { EventEditor } from "@/components/organizer/event-editor"
import { useMockData } from "@/context/MockDataContext"
import { useRouter } from "next/navigation"

export default function CreateEventPage() {
  const { createEvent } = useMockData()
  const router = useRouter()
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Create Event</h1>
      <EventEditor
        onSubmit={(data) => {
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
          router.push(`/organizer/event/${id}`)
        }}
      />
    </div>
  )
}
