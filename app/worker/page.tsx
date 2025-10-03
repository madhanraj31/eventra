"use client"

import { useEffect, useMemo, useState } from "react"
import { useMockData } from "@/context/MockDataContext"
import { StatCard } from "@/components/stat-card"
import { PointsRing } from "@/components/worker/points-ring"
import { BadgeGallery } from "@/components/worker/badge-gallery"
import { PointsFlyUp } from "@/components/worker/points-fly-up"
import { StreakTracker } from "@/components/worker/streak-tracker"

export default function WorkerDashboardPage() {
  const { workers, events } = useMockData()
  const worker = workers[0]
  const [celebrate, setCelebrate] = useState(false)

  const completedCount = useMemo(
    () => events.filter((e) => e.status === "Completed" && (e.assignedWorkerIds ?? []).includes(worker.id)).length,
    [events, worker.id],
  )
  const activeCount = useMemo(
    () => events.filter((e) => e.status !== "Completed" && (e.assignedWorkerIds ?? []).includes(worker.id)).length,
    [events, worker.id],
  )

  const level = worker.points >= 1000 ? "Gold" : worker.points >= 600 ? "Silver" : "Bronze"
  useEffect(() => {
    // Simulate a level-up celebration on first load for demo
    const t = setTimeout(() => setCelebrate(true), 500)
    const t2 = setTimeout(() => setCelebrate(false), 1800)
    return () => {
      clearTimeout(t)
      clearTimeout(t2)
    }
  }, [])

  return (
    <div className="relative">
      <PointsFlyUp amount={50} active={celebrate} />
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold text-balance">Welcome back, {worker.name}</h1>
          <p className="opacity-80 text-sm">Keep up the great work — you’re {level} tier!</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Points" value={worker.points} hint="Earn by completing jobs" glow delay={0.02} />
        <StatCard label="Jobs Completed" value={completedCount} delay={0.06} />
        <StatCard label="Active Jobs" value={activeCount} delay={0.1} />
        <StatCard label="Avg Rating" value={worker.rating.toFixed(1)} delay={0.14} />
      </div>

      <div className="grid md:grid-cols-2 gap-5 mt-6">
        <div className="rounded-2xl border border-border p-5 bg-secondary/20 grid place-items-center">
          <div className="text-center space-y-3">
            <PointsRing value={Math.min(100, (worker.points % 1000) / 10)} />
            <div className="text-sm opacity-80">Level: {level}</div>
          </div>
        </div>
        <div className="rounded-2xl border border-border p-5 bg-secondary/20">
          <h3 className="font-semibold mb-3">Badges</h3>
          <BadgeGallery badges={worker.badges} />
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Job Streak</h3>
            <StreakTracker activeCount={5} />
          </div>
        </div>
      </div>
    </div>
  )
}
