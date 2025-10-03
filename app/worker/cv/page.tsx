"use client"

import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import { useMockData } from "@/context/MockDataContext"
import { useToast } from "@/context/ToastContext"
import { CVUploadZone } from "@/components/worker/cv-upload-zone"
import { CVFileCard } from "@/components/worker/cv-file-card"
import { CVReportCard } from "@/components/worker/cv-report-card"
import { AnimatedGauge } from "@/components/worker/animated-gauge"
import { SkillTagCloud } from "@/components/worker/skill-tag-cloud"
import { PointsFlyUp } from "@/components/worker/points-fly-up"

export default function WorkerCVPage() {
  const { workers, updateWorkerPoints } = useMockData()
  // Demo: use first worker in list
  const currentWorker = workers[0]
  const toast = useToast()

  const [file, setFile] = useState<File | null>(null)
  const [progress, setProgress] = useState(0)
  const [analyzing, setAnalyzing] = useState(false)
  const [skills, setSkills] = useState<string[]>([])
  const [softHard, setSoftHard] = useState<{ soft: number; hard: number }>({ soft: 40, hard: 60 })
  const [jobFit, setJobFit] = useState(0)
  const [pointsDelta, setPointsDelta] = useState(0)
  const [showPointsAnim, setShowPointsAnim] = useState(false)

  const education = useMemo(() => ["B.A. Communications", "Cert: Event Safety"], [])
  const experienceYears = useMemo(() => 3 + Math.floor(Math.random() * 4), []) // 3-6 yrs

  function handleFile(f: File) {
    setFile(f)
    setProgress(0)
    setSkills([])
    setAnalyzing(false)
    setJobFit(0)
    setPointsDelta(0)
    // Fake upload
    const t = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 8 + Math.random() * 10)
        if (next >= 100) clearInterval(t)
        return next
      })
    }, 140)
  }

  // when upload completes, start "analysis"
  useEffect(() => {
    if (file && progress >= 100 && !analyzing) {
      setAnalyzing(true)
      // Simulate AI analysis delay
      const t = setTimeout(() => {
        // Derive pretend skills from filename keywords
        const base = (file.name || "").toLowerCase()
        const derived: string[] = [
          base.includes("logis") ? "Logistics" : "Teamwork",
          base.includes("security") ? "Security" : "Communication",
          base.includes("stage") ? "Stage Ops" : "Time Management",
          "Punctuality",
          "Client Handling",
        ].slice(0, 5)
        setSkills(derived)
        const soft = 40 + Math.floor(Math.random() * 40)
        const hard = 60 + Math.floor(Math.random() * 40)
        setSoftHard({
          soft: Math.min(100, soft),
          hard: Math.min(100, hard),
        })
        const fit = 70 + Math.floor(Math.random() * 25)
        setJobFit(fit)
        const delta = 10 + derived.length * 5 // award points by skills count
        setPointsDelta(delta)
        updateWorkerPoints(currentWorker.id, delta)
        setShowPointsAnim(true)
        setTimeout(() => setShowPointsAnim(false), 1300)

        toast({ title: "CV analyzed", message: `Skills extracted: ${derived.join(", ")}`, status: "success" })
      }, 900)
      return () => clearTimeout(t)
    }
  }, [file, progress, analyzing, currentWorker?.id, updateWorkerPoints, toast])

  // layout: 2-column on desktop, stacked on mobile with accordion-like display
  return (
    <div className="relative">
      <PointsFlyUp amount={pointsDelta} active={showPointsAnim} />

      <div className="mb-6">
        <h1 className="text-xl md:text-2xl font-semibold text-balance">CV Upload + AI Analysis</h1>
        <p className="opacity-80 text-sm">Gaming-inspired, neon-green analysis reports just for you.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-4">
          <CVUploadZone onFile={handleFile} />

          {file && <CVFileCard file={file} progress={progress} onRemove={() => setFile(null)} />}

          {/* Mobile stacked toggles */}
          <div className="md:hidden space-y-3">
            <details className="rounded-xl border border-border bg-secondary/30 p-3" open>
              <summary className="cursor-pointer font-medium">Skills Cloud</summary>
              <div className="mt-3">
                {skills.length > 0 ? (
                  <SkillTagCloud skills={skills} />
                ) : (
                  <p className="text-sm opacity-75">Awaiting analysis...</p>
                )}
              </div>
            </details>
            <details className="rounded-xl border border-border bg-secondary/30 p-3">
              <summary className="cursor-pointer font-medium">Experience</summary>
              <div className="mt-3">
                <AnimatedGauge value={Math.min(100, 50 + experienceYears * 8)} label={`${experienceYears} yrs`} />
              </div>
            </details>
            <details className="rounded-xl border border-border bg-secondary/30 p-3">
              <summary className="cursor-pointer font-medium">Education</summary>
              <ul className="mt-3 text-sm list-disc pl-5 space-y-1">
                {education.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </details>
          </div>
        </div>

        <div className="hidden md:block space-y-4">
          <CVReportCard title="Skills Cloud">
            {skills.length > 0 ? (
              <SkillTagCloud skills={skills} />
            ) : (
              <p className="text-sm opacity-75">Upload a CV to extract skills.</p>
            )}
          </CVReportCard>

          <CVReportCard title="Experience Arc">
            <AnimatedGauge value={Math.min(100, 50 + experienceYears * 8)} label={`${experienceYears} yrs`} />
          </CVReportCard>

          <CVReportCard title="Education Badge">
            <div className="flex items-center gap-3">
              <div className="rounded-lg px-2.5 py-1 text-xs bg-primary/15 border border-primary/40">Verified</div>
              <ul className="text-sm opacity-90 list-disc pl-5">
                {education.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          </CVReportCard>

          <CVReportCard title="Job Fit Gauge">
            <AnimatedGauge value={jobFit} label="Match score" />
          </CVReportCard>

          <CVReportCard title="Soft vs Hard Skills">
            <div className="space-y-3">
              <Bar label="Soft" value={softHard.soft} color="var(--accent)" />
              <Bar label="Hard" value={softHard.hard} color="var(--primary)" />
            </div>
          </CVReportCard>
        </div>
      </div>
    </div>
  )
}

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm">{label}</span>
        <span className="text-xs opacity-75">{Math.round(clamped)}%</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <motion.div
          className="h-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ type: "spring", stiffness: 160, damping: 18 }}
        />
      </div>
    </div>
  )
}
