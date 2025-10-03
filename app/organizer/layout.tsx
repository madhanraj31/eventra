import type React from "react"
import { MockDataProvider } from "@/context/MockDataContext"
import { OrganizerSessionProvider } from "@/context/OrganizerSessionContext"
import { OrganizerShell } from "@/components/organizer/organizer-shell"

export default function OrganizerLayout({ children }: { children: React.ReactNode }) {
  return (
    <OrganizerSessionProvider>
      <MockDataProvider>
        <OrganizerShell>{children}</OrganizerShell>
      </MockDataProvider>
    </OrganizerSessionProvider>
  )
}
