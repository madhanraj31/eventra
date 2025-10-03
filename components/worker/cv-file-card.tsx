"use client"

import { motion } from "framer-motion"

export function CVFileCard({
  file,
  progress,
  onRemove,
}: {
  file: File
  progress: number
  onRemove?: () => void
}) {
  const prettySize = (n: number) => {
    const mb = n / (1024 * 1024)
    return `${mb.toFixed(2)} MB`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-border p-4 bg-card"
      aria-label="Uploaded file card"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center" aria-hidden>
            <span className="text-lg">📄</span>
          </div>
          <div className="min-w-0">
            <p className="font-medium truncate">{file.name}</p>
            <p className="text-xs opacity-80">
              {file.type || "Unknown"} · {prettySize(file.size)}
            </p>
          </div>
        </div>
        {onRemove && (
          <button
            onClick={onRemove}
            className="text-xs rounded px-2 py-1 bg-secondary hover:bg-secondary/80 border border-border"
          >
            Remove
          </button>
        )}
      </div>

      <div className="mt-4">
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            role="progressbar"
          />
        </div>
        <p className="mt-1 text-xs opacity-75">{progress < 100 ? "Uploading..." : "Upload complete"}</p>
      </div>
    </motion.div>
  )
}
