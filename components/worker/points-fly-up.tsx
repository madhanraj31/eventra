"use client"

import { useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

type Piece = { id: string; x: number; y: number; dx: number; dy: number; size: number }

export function PointsFlyUp({ amount, active }: { amount: number; active: boolean }) {
  const [pieces, setPieces] = useState<Piece[]>([])
  const [tick, setTick] = useState(0)

  const makePieces = useMemo(() => {
    return () => {
      const out: Piece[] = []
      for (let i = 0; i < 16; i++) {
        out.push({
          id: Math.random().toString(36).slice(2),
          x: 0,
          y: 0,
          dx: (Math.random() - 0.5) * 140,
          dy: -Math.random() * 160 - 60,
          size: Math.random() * 6 + 4,
        })
      }
      return out
    }
  }, [])

  useEffect(() => {
    if (active) {
      setPieces(makePieces())
      setTick((t) => t + 1)
      const t = setTimeout(() => setPieces([]), 1200)
      return () => clearTimeout(t)
    }
  }, [active, makePieces])

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <AnimatePresence>
        {active && (
          <>
            <motion.div
              key={"amount-" + tick}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: -20, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="text-2xl font-semibold text-pretty"
              style={{ color: "var(--primary)" }}
            >
              +{amount} pts
            </motion.div>
            {pieces.map((p) => (
              <motion.span
                key={p.id}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{ x: p.dx, y: p.dy, opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute rounded"
                style={{
                  width: p.size,
                  height: p.size,
                  background: `var(--accent)`,
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
