"use client"

export function KYCPreview({ docs }: { docs: { label: string; url: string }[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {docs.map((d, i) => (
        <div key={i} className="rounded-xl p-3 glass neon-border">
          <div className="text-sm opacity-80 mb-2">{d.label}</div>
          <img src={d.url || "/placeholder.svg"} alt={d.label} className="w-full h-[240px] object-cover rounded-lg" />
        </div>
      ))}
    </div>
  )
}
