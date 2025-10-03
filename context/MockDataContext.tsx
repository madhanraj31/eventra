"use client"

import type React from "react"
import { createContext, useContext, useMemo, useState, useCallback } from "react"
import {
  organizers as seedOrganizers,
  workers as seedWorkers,
  events as seedEvents,
  kycRequests as seedKyc,
  transactions as seedTxns,
  notifications as seedNtf,
  type Organizer,
  type Worker,
  type EventItem,
  type KYCRequest,
  type Transaction,
  type Notification,
} from "@/data/staticData"

type MockDataContextType = {
  organizers: Organizer[]
  workers: Worker[]
  events: EventItem[]
  kycRequests: KYCRequest[]
  transactions: Transaction[]
  notifications: Notification[]
  // Mutations (frontend only)
  approveKYC: (id: string) => void
  rejectKYC: (id: string) => void
  requestMoreInfoKYC: (id: string) => void
  markNotificationRead: (id: string) => void
  deleteNotification: (id: string) => void
  updateEventStatus: (id: string, status: EventItem["status"]) => void
  createEvent: (
    input: Omit<EventItem, "id" | "workersAssigned" | "status" | "media"> & {
      media?: EventItem["media"]
      status?: EventItem["status"]
    },
  ) => string
  updateEvent: (id: string, patch: Partial<EventItem>) => void
  assignWorker: (eventId: string, workerId: string) => void
  // New worker points mutation for gamification
  updateWorkerPoints: (workerId: string, delta: number) => void
}

const MockDataContext = createContext<MockDataContextType | null>(null)

export function MockDataProvider({ children }: { children: React.ReactNode }) {
  const [organizers, setOrganizers] = useState(seedOrganizers)
  const [workers, setWorkers] = useState(seedWorkers)
  const [events, setEvents] = useState(seedEvents)
  const [kycRequests, setKyc] = useState(seedKyc)
  const [transactions, setTxns] = useState(seedTxns)
  const [notifications, setNtf] = useState(seedNtf)

  const approveKYC = useCallback((id: string) => {
    setKyc((prev) => prev.map((k) => (k.id === id ? { ...k, status: "Approved" } : k)))
  }, [])
  const rejectKYC = useCallback((id: string) => {
    setKyc((prev) => prev.map((k) => (k.id === id ? { ...k, status: "Rejected" } : k)))
  }, [])
  const requestMoreInfoKYC = useCallback((id: string) => {
    setKyc((prev) => prev.map((k) => (k.id === id ? { ...k, status: "MoreInfo" } : k)))
  }, [])
  const markNotificationRead = useCallback((id: string) => {
    setNtf((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }, [])
  const deleteNotification = useCallback((id: string) => {
    setNtf((prev) => prev.filter((n) => n.id !== id))
  }, [])
  const updateEventStatus = useCallback((id: string, status: EventItem["status"]) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)))
  }, [])

  const createEvent: MockDataContextType["createEvent"] = useCallback((input) => {
    const id = `evt-${Math.random().toString(36).slice(2, 8)}`
    const item: EventItem = {
      id,
      title: input.title,
      organizerId: input.organizerId,
      organizerName: input.organizerName,
      date: input.date,
      workersAssigned: input.assignedWorkerIds?.length ?? 0,
      status: input.status ?? "Pending",
      media: input.media ?? [],
      applications: input.applications ?? [],
      assignedWorkerIds: input.assignedWorkerIds ?? [],
      budget: input.budget,
      escrow: input.escrow,
      descriptionBlocks: input.descriptionBlocks ?? [],
    }
    setEvents((prev) => [item, ...prev])
    return id
  }, [])

  const updateEvent: MockDataContextType["updateEvent"] = useCallback((id, patch) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === id
          ? {
              ...e,
              ...patch,
              workersAssigned: patch.assignedWorkerIds ? patch.assignedWorkerIds.length : e.workersAssigned,
            }
          : e,
      ),
    )
  }, [])

  const assignWorker: MockDataContextType["assignWorker"] = useCallback((eventId, workerId) => {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id !== eventId) return e
        const assigned = new Set(e.assignedWorkerIds ?? [])
        assigned.add(workerId)
        const remainingApps = (e.applications ?? []).filter((a) => a.workerId !== workerId)
        return {
          ...e,
          assignedWorkerIds: Array.from(assigned),
          workersAssigned: Array.from(assigned).length,
          applications: remainingApps,
        }
      }),
    )
  }, [])

  // Implement updateWorkerPoints mutation
  const updateWorkerPoints: MockDataContextType["updateWorkerPoints"] = useCallback((workerId, delta) => {
    setWorkers((prev) =>
      prev.map((w) => (w.id === workerId ? { ...w, points: Math.max(0, (w.points ?? 0) + delta) } : w)),
    )
  }, [])

  const value = useMemo(
    () => ({
      organizers,
      workers,
      events,
      kycRequests,
      transactions,
      notifications,
      approveKYC,
      rejectKYC,
      requestMoreInfoKYC,
      markNotificationRead,
      deleteNotification,
      updateEventStatus,
      createEvent,
      updateEvent,
      assignWorker,
      // Expose updateWorkerPoints in context value
      updateWorkerPoints,
    }),
    [
      organizers,
      workers,
      events,
      kycRequests,
      transactions,
      notifications,
      approveKYC,
      rejectKYC,
      requestMoreInfoKYC,
      markNotificationRead,
      deleteNotification,
      updateEventStatus,
      createEvent,
      updateEvent,
      assignWorker,
      // Add dependency
      updateWorkerPoints,
    ],
  )

  return <MockDataContext.Provider value={value}>{children}</MockDataContext.Provider>
}

export function useMockData() {
  const ctx = useContext(MockDataContext)
  if (!ctx) throw new Error("useMockData must be used within MockDataProvider")
  return ctx
}
