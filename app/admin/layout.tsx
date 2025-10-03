import type React from "react"
import { AppShell } from "@/components/app-shell"
import { MockDataProvider } from "@/context/MockDataContext"
// import { ToastProvider } from "@/context/ToastContext"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    // <ToastProvider>
    <MockDataProvider>
      <AppShell>{children}</AppShell>
    </MockDataProvider>
    // </ToastProvider>
  )
}
