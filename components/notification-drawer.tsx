"use client"

import { motion } from "framer-motion"
import { useMockData } from "@/context/MockDataContext"

export function NotificationDrawer({ onClose }: { onClose: () => void }) {
  const { notifications, markNotificationRead, deleteNotification } = useMockData()

  return (
    <motion.aside
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 220, damping: 28 }}
      className="fixed top-0 right-0 h-dvh w-[90vw] md:w-[420px] z-50 p-4 bg-card border border-border shadow-lg"
      role="dialog"
      aria-label="Notifications"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold">Notifications</h2>
        <button onClick={onClose} aria-label="Close notifications" className="opacity-80 hover:opacity-100">
          {"×"}
        </button>
      </div>
      <div className="space-y-3 overflow-y-auto h-[calc(100dvh-5rem)] pr-2">
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="rounded-xl p-3 bg-secondary/40 border border-border"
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
                <button
                  onClick={() => deleteNotification(n.id)}
                  className="text-xs rounded px-2 py-1 bg-secondary text-secondary-foreground"
                >
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.aside>
  )
}
