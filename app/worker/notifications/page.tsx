"use client"

import { motion } from "framer-motion"
import { useMockData } from "@/context/MockDataContext"

export default function WorkerNotificationsPage() {
  const { notifications, markNotificationRead, deleteNotification } = useMockData()
  return (
    <div>
      <h1 className="text-xl md:text-2xl font-semibold text-balance mb-4">Notifications</h1>
      <div className="space-y-3">
        {notifications.map((n, idx) => (
          <motion.div
            key={n.id}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: idx * 0.03, type: "spring", stiffness: 220, damping: 20 }}
            className="rounded-xl border border-border p-4 bg-card"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium">{n.title}</p>
                <p className="text-sm opacity-80">{n.message}</p>
              </div>
              <div className="flex items-center gap-2">
                {!n.read && (
                  <button
                    onClick={() => markNotificationRead(n.id)}
                    className="text-xs rounded px-2 py-1 bg-primary text-primary-foreground"
                  >
                    Mark read
                  </button>
                )}
                <button onClick={() => deleteNotification(n.id)} className="text-xs rounded px-2 py-1 bg-secondary">
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
        {notifications.length === 0 && <p className="text-sm opacity-70">You're all caught up.</p>}
      </div>
    </div>
  )
}
