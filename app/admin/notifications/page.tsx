"use client"

import { useMockData } from "@/context/MockDataContext"
import { useToast } from "@/context/ToastContext"
import { motion } from "framer-motion"

export default function NotificationsPage() {
  const { notifications, markNotificationRead, deleteNotification } = useMockData()
  const toast = useToast()

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">All Notifications</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {notifications.map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 26, delay: i * 0.03 }}
            className="rounded-xl p-3 glass neon-border"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium">{n.title}</p>
                <p className="text-sm opacity-80">{n.message}</p>
              </div>
              <div className="flex items-center gap-2">
                {!n.read && (
                  <button
                    className="text-xs rounded px-2 py-1 neon-green"
                    onClick={() => {
                      markNotificationRead(n.id)
                      toast({ title: "Marked as read", status: "success" })
                    }}
                  >
                    Mark read
                  </button>
                )}
                <button
                  className="text-xs rounded px-2 py-1 bg-[oklch(0.25_0.02_165)]"
                  onClick={() => {
                    deleteNotification(n.id)
                    toast({ title: "Notification deleted", status: "warning" })
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
