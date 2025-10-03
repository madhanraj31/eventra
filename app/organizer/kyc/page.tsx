"use client"

import { useMockData } from "@/context/MockDataContext"

export default function OrganizerKYC() {
  const { organizers } = useMockData()
  const me = organizers.find((o) => o.id === "org-1") ?? organizers[0]

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">KYC Status</h1>
      <div className="rounded-lg border border-border p-4">
        <div className="font-medium">{me.name}</div>
        <div className="text-sm opacity-70">Status: {me.verificationStatus}</div>
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        {me.kycDocs.map((d) => (
          <div key={d.label} className="p-3 rounded-lg border border-border">
            <div className="text-sm font-medium">{d.label}</div>
            <div className="text-xs opacity-70">{d.url}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
