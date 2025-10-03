"use client"

import { useMockData } from "@/context/MockDataContext"
import { Button } from "@/components/ui/button"

export default function OrganizerNotifications() {
  const { notifications, markNotificationRead, deleteNotification } = useMockData()
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Notifications</h1>
      <ul className="space-y-2">
        {notifications.map((n) => (
          <li key={n.id} className="p-3 rounded-lg border border-border">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-medium">{n.title}</div>
                <div className="text-sm opacity-80">{n.message}</div>
                <div className="text-xs opacity-60 mt-1">{n.createdAt}</div>
              </div>
              <div className="flex gap-2">
                {!n.read && (
                  <Button variant="secondary" onClick={() => markNotificationRead(n.id)}>
                    Mark read
                  </Button>
                )}
                <Button variant="ghost" onClick={() => deleteNotification(n.id)}>
                  Delete
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
