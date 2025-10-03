"use client"

import type React from "react"

import { createContext, useCallback, useContext, useMemo, useState } from "react"

type OrganizerSession = {
  organizerId: string | null
  email: string | null
}

type OrganizerSessionContextType = {
  session: OrganizerSession
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

const OrganizerSessionContext = createContext<OrganizerSessionContextType | null>(null)

export function OrganizerSessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<OrganizerSession>({ organizerId: null, email: null })

  const login = useCallback(async (email: string, password: string) => {
    // demo credential per brief
    if (email === "organizer@eventra.test" && password === "password123") {
      setSession({ organizerId: "org-1", email })
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => setSession({ organizerId: null, email: null }), [])

  const value = useMemo(() => ({ session, login, logout }), [session, login, logout])
  return <OrganizerSessionContext.Provider value={value}>{children}</OrganizerSessionContext.Provider>
}

export function useOrganizerSession() {
  const ctx = useContext(OrganizerSessionContext)
  if (!ctx) throw new Error("useOrganizerSession must be used within OrganizerSessionProvider")
  return ctx
}
