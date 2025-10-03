"use client"

import type React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import { NotificationDrawer } from "@/components/notification-drawer"
import { cn } from "@/lib/utils"

const nav = [
  { href: "/worker", label: "Home" },
  { href: "/worker/jobs", label: "Jobs" },
  { href: "/worker/my-jobs", label: "My Jobs" },
  { href: "/worker/earnings", label: "Earnings" },
  { href: "/worker/points", label: "Points" },
  { href: "/worker/notifications", label: "Alerts" },
  { href: "/worker/profile", label: "Profile" },
  { href: "/worker/cv", label: "CV" },
]

export function WorkerShell({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const pathname = usePathname()
  return (
    <div className="min-h-dvh flex flex-col">
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link href="/worker" className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-primary" aria-hidden />
            <span className="font-semibold tracking-wide">Eventra Worker</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm hover:opacity-100 opacity-85 transition",
                  pathname === item.href && "underline underline-offset-4",
                )}
              >
                {item.label}
              </Link>
            ))}
            <button
              aria-label="Open notifications"
              onClick={() => setDrawerOpen(true)}
              className="rounded-full px-3 py-1.5 bg-secondary text-secondary-foreground border border-border text-sm hover:bg-secondary/80"
            >
              {"🔔"}
            </button>
            <Link href="/worker/notifications" className="md:hidden">
              All
            </Link>
            <div className="h-8 w-8 rounded-full bg-muted" aria-label="Worker menu" />
          </div>
        </div>
      </header>

      <AnimatePresence>{drawerOpen && <NotificationDrawer onClose={() => setDrawerOpen(false)} />}</AnimatePresence>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <div className="rounded-2xl p-4 md:p-6 bg-card border border-border">{children}</div>
        </div>
      </main>

      <MobileBottomNav />
    </div>
  )
}

function MobileBottomNav() {
  const pathname = usePathname()
  const router = useRouter()
  const items = [
    { href: "/worker", label: "Home" },
    { href: "/worker/jobs", label: "Jobs" },
    { href: "/worker/points", label: "Points" },
    { href: "/worker/profile", label: "Profile" },
    { href: "/worker/cv", label: "CV" },
  ]
  return (
    <nav className="md:hidden fixed bottom-3 inset-x-3 z-40">
      <div className="bg-card border border-border rounded-full px-3 py-2 flex items-center justify-between">
        {items.map((i) => {
          const active = pathname === i.href
          return (
            <button
              key={i.href}
              onClick={() => router.push(i.href)}
              className={cn(
                "relative px-3 py-2 text-xs rounded-full transition",
                active && "bg-primary/15 ring-1 ring-primary text-foreground",
              )}
              aria-current={active ? "page" : undefined}
            >
              {i.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
