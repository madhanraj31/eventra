"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useMockData } from "@/context/MockDataContext"
import { useToast } from "@/context/ToastContext"

export default function WorkerProfilePage() {
  const { workers } = useMockData()
  const worker = workers[0]
  const toast = useToast()
  const [domains, setDomains] = useState<string[]>(worker.domains)
  const [newDomain, setNewDomain] = useState("")
  const [expanded, setExpanded] = useState<string | null>(domains[0] ?? null)
  const [badgeAnim, setBadgeAnim] = useState(false)

  function addDomain() {
    const d = newDomain.trim()
    if (!d) return
    setDomains((prev) => Array.from(new Set([...prev, d])))
    setNewDomain("")
    setBadgeAnim(true)
    setTimeout(() => setBadgeAnim(false), 1000)
    toast({ title: "Domain added", message: `${d} added to your profile`, status: "success" })
  }

  function removeDomain(d: string) {
    setDomains((prev) => prev.filter((x) => x !== d))
  }

  return (
    <div className="relative">
      <AnimatePresence>
        {badgeAnim && (
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: -20, opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute right-4 top-0 rounded-md px-2 py-1 text-xs"
            style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
          >
            New Badge!
          </motion.div>
        )}
      </AnimatePresence>

      <h1 className="text-xl md:text-2xl font-semibold text-balance mb-4">Profile & Domains</h1>

      <div className="rounded-2xl border border-border p-4 bg-card">
        <div className="flex gap-2">
          <input
            className="px-2 py-1 text-sm rounded-md bg-secondary/30 border border-border flex-1"
            placeholder="Add domain (e.g., Logistics)"
            value={newDomain}
            onChange={(e) => setNewDomain(e.target.value)}
          />
          <button className="px-3 py-1.5 text-sm rounded-md bg-primary text-primary-foreground" onClick={addDomain}>
            Add
          </button>
        </div>

        <div className="mt-4 space-y-2">
          {domains.map((d) => {
            const open = expanded === d
            return (
              <div key={d} className="rounded-xl border border-border">
                <button
                  className="w-full flex items-center justify-between px-4 py-3"
                  onClick={() => setExpanded((v) => (v === d ? null : d))}
                  aria-expanded={open}
                >
                  <span className="font-medium">{d}</span>
                  <span className="text-xs opacity-70">{open ? "Hide" : "Show"}</span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-4 pb-3"
                    >
                      <div className="text-sm opacity-80">KYC: {worker.kycStatus}</div>
                      <div className="mt-2 flex items-center gap-2">
                        <button className="px-2 py-1 text-xs rounded-md bg-secondary">Upload KYC (UI)</button>
                        <button
                          className="px-2 py-1 text-xs rounded-md bg-destructive/20 border border-destructive/40"
                          onClick={() => removeDomain(d)}
                        >
                          Remove
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
          {domains.length === 0 && <p className="text-sm opacity-70">No domains yet. Add one above.</p>}
        </div>
      </div>
    </div>
  )
}
