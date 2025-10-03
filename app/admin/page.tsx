"use client"

import { StatCard } from "@/components/stat-card"
import { useMockData } from "@/context/MockDataContext"
import { useState } from "react"
import { Modal95 } from "@/components/modal-95"
import { KYCPreview } from "@/components/kyc-preview"
import { useToast } from "@/context/ToastContext"
import { motion } from "framer-motion"
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts"

export default function AdminDashboard() {
  const { organizers, workers, events, kycRequests, approveKYC, rejectKYC, requestMoreInfoKYC } = useMockData()
  const [kycOpen, setKycOpen] = useState(false)
  const toast = useToast()

  const orgApproved = organizers.filter((o) => o.verificationStatus === "Approved").length
  const orgPending = organizers.filter((o) => o.verificationStatus === "Pending").length
  const wrkApproved = workers.filter((w) => w.kycStatus === "Approved").length
  const wrkPending = workers.filter((w) => w.kycStatus === "Pending").length
  const activeEvents = events.filter((e) => ["Approved", "In Progress"].includes(e.status)).length
  const escrowHeld = 2500 + 800 // mock sum

  const lineData = [
    { name: "Mon", value: 12 },
    { name: "Tue", value: 18 },
    { name: "Wed", value: 10 },
    { name: "Thu", value: 22 },
    { name: "Fri", value: 17 },
  ]
  const donutData = [
    { name: "Pending", value: kycRequests.filter((k) => k.status === "Pending").length },
    { name: "Approved", value: kycRequests.filter((k) => k.status === "Approved").length },
    { name: "Rejected", value: kycRequests.filter((k) => k.status === "Rejected").length },
  ]
  const colors = ["oklch(0.6 0.2 30)", "oklch(0.86 0.17 150)", "oklch(0.55 0.08 180)"]

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Organizers" value={`${orgApproved} / ${orgPending} A/P`} glow delay={0.05} />
        <StatCard label="Workers" value={`${wrkApproved} / ${wrkPending} A/P`} delay={0.1} />
        <StatCard label="Active Events" value={activeEvents} delay={0.15} />
        <StatCard label="Escrow Held" value={`$${escrowHeld}`} hint="Demo only" delay={0.2} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl p-4 glass neon-border">
          <h3 className="font-semibold mb-3">Activity</h3>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <XAxis dataKey="name" stroke="oklch(0.78 0.03 165)" />
                <YAxis stroke="oklch(0.78 0.03 165)" />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="oklch(0.86 0.17 150)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="rounded-xl p-4 glass neon-border"
        >
          <h3 className="font-semibold mb-3">KYC Status</h3>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={donutData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
                  {donutData.map((_, i) => (
                    <Cell key={i} fill={colors[i % colors.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-xl p-4 glass neon-border">
        <h3 className="font-semibold mb-3">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 rounded-md neon-green" onClick={() => setKycOpen(true)}>
            Approve Pending KYC
          </button>
          <button className="px-4 py-2 rounded-md bg-[oklch(0.25_0.02_165)]">Review Disputes</button>
          <button className="px-4 py-2 rounded-md bg-[oklch(0.25_0.02_165)]">Manual Payment Release</button>
        </div>
      </div>

      <Modal95 open={kycOpen} onClose={() => setKycOpen(false)} ariaLabel="KYC Approvals">
        <div className="max-w-5xl mx-auto space-y-4">
          <h2 className="text-xl font-semibold">KYC Approvals</h2>
          {kycRequests
            .filter((k) => k.status === "Pending")
            .map((k) => (
              <div key={k.id} className="rounded-xl p-4 glass neon-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{k.name}</p>
                    <p className="text-xs opacity-70">Submitted {new Date(k.submittedAt).toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="px-3 py-1.5 rounded-md neon-green text-sm"
                      onClick={() => {
                        approveKYC(k.id)
                        toast({ title: "KYC approved", status: "success" })
                      }}
                    >
                      Approve
                    </button>
                    <button
                      className="px-3 py-1.5 rounded-md bg-[oklch(0.25_0.02_165)] text-sm"
                      onClick={() => {
                        rejectKYC(k.id)
                        toast({ title: "KYC rejected", status: "error" })
                      }}
                    >
                      Reject
                    </button>
                    <button
                      className="px-3 py-1.5 rounded-md bg-[oklch(0.25_0.02_165)] text-sm"
                      onClick={() => {
                        requestMoreInfoKYC(k.id)
                        toast({ title: "Requested more info", status: "info" })
                      }}
                    >
                      Request Info
                    </button>
                  </div>
                </div>
                <div className="mt-3">
                  <KYCPreview docs={k.docs} />
                </div>
              </div>
            ))}
        </div>
      </Modal95>
    </div>
  )
}
