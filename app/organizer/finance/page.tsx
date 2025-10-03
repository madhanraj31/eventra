"use client"

import { useMemo } from "react"
import { useMockData } from "@/context/MockDataContext"

export default function OrganizerFinance() {
  const { transactions, events } = useMockData()
  const byEvent = useMemo(
    () =>
      transactions.map((t) => ({
        ...t,
        eventTitle: t.eventId ? events.find((e) => e.id === t.eventId)?.title : "—",
      })),
    [transactions, events],
  )
  const escrowHeld = events.filter((e) => e.escrow).length

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Escrow & Payments</h1>
      <div className="rounded-lg border border-border p-4">Escrow held for {escrowHeld} events.</div>
      <div className="space-y-2">
        <div className="text-sm opacity-70">Transactions</div>
        <ul className="space-y-2">
          {byEvent.map((t) => (
            <li key={t.id} className="p-3 rounded-lg border border-border flex items-center justify-between">
              <div>
                <div className="font-medium">
                  {t.type} • ${t.amount}
                </div>
                <div className="text-xs opacity-70">
                  {t.date} • {t.status} • {t.eventTitle}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
