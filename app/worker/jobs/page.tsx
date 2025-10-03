"use client"

import { useMemo, useState } from "react"
import { useMockData } from "@/context/MockDataContext"
import { useToast } from "@/context/ToastContext"
import { useIsMobile } from "@/hooks/use-mobile"
import { JobCard } from "@/components/worker/job-card"
import { MobileSwipeCard } from "@/components/worker/mobile-swipe-card"
import { ApplyModal } from "@/components/worker/apply-modal"

export default function WorkerJobsPage() {
  const { workers, events } = useMockData()
  const worker = workers[0]
  const isMobile = useIsMobile()
  const toast = useToast()
  const [applyFor, setApplyFor] = useState<string | null>(null)

  // simulate matching by shared domain keywords in title + random factor
  const matches = useMemo(() => {
    const score = (title: string) => {
      const t = title.toLowerCase()
      let s = Math.random() * 30
      for (const d of worker.domains) if (t.includes(d.toLowerCase().split(" ")[0] ?? "")) s += 50
      return s
    }
    return events
      .map((e) => ({ e, score: score(e.title) }))
      .sort((a, b) => b.score - a.score)
      .map((x) => x.e)
  }, [events, worker.domains])

  function reject() {
    toast({ title: "Skipped", message: "Job dismissed from your feed.", status: "info" })
  }

  return (
    <div>
      <h1 className="text-xl md:text-2xl font-semibold text-balance mb-4">Job Matches</h1>

      {isMobile ? (
        <div className="space-y-4">
          {matches.map((e) => (
            <MobileSwipeCard key={e.id} onApply={() => setApplyFor(e.id)} onReject={reject}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{e.title}</h3>
                  <p className="text-sm opacity-80">{e.organizerName}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm opacity-80">{new Date(e.date).toLocaleDateString()}</p>
                </div>
              </div>
              <p className="mt-2 text-sm opacity-80">
                Swipe right to apply, left to skip. Tap "Apply" to include your message or availability.
              </p>
              <div className="mt-3 flex justify-end">
                <button
                  className="px-3 py-1.5 text-sm rounded-md bg-primary text-primary-foreground"
                  onClick={() => setApplyFor(e.id)}
                >
                  Apply
                </button>
              </div>
            </MobileSwipeCard>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matches.map((e, idx) => (
            <JobCard
              key={e.id}
              title={e.title}
              organizerName={e.organizerName}
              date={e.date}
              onApply={() => setApplyFor(e.id)}
              onPreview={() => toast({ title: "Preview", message: "UI-only preview.", status: "info" })}
              delay={idx * 0.03}
            />
          ))}
        </div>
      )}

      {applyFor && <ApplyModal open={true} onClose={() => setApplyFor(null)} eventId={applyFor} workerId={worker.id} />}
    </div>
  )
}
