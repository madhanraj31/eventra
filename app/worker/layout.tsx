import type React from "react"
import { MockDataProvider } from "@/context/MockDataContext"
import { WorkerShell } from "@/components/worker/worker-shell"

export default function WorkerLayout({ children }: { children: React.ReactNode }) {
  return (
    <MockDataProvider>
      <WorkerShell>{children}</WorkerShell>
    </MockDataProvider>
  )
}
