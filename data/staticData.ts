/**
 * Static demo data for Eventra – Socio Connect (frontend-only).
 * Modify these arrays to change sample content across the app.
 * KYC docs reference local images in /public/images.
 */

export type EventStatus = "Pending" | "Approved" | "In Progress" | "Completed" | "Cancelled"

export type Organizer = {
  id: string
  name: string
  email: string
  eventsHosted: number
  verificationStatus: "Pending" | "Approved" | "Rejected"
  kycDocs: { label: string; url: string }[]
}

export type Worker = {
  id: string
  name: string
  email: string
  domains: string[]
  points: number
  rating: number
  kycStatus: "Pending" | "Approved" | "Rejected"
  badges: string[]
  trustScore: number
  kycDocs: { label: string; url: string }[]
}

export type EventApplication = {
  workerId: string
  note?: string
  submittedAt: string
  proofs?: { label: string; url: string }[]
  kycStatus?: Worker["kycStatus"]
  rating?: number
}

export type EventItem = {
  id: string
  title: string
  organizerId: string
  organizerName: string
  date: string
  workersAssigned: number
  status: EventStatus
  media: { type: "image" | "pdf"; url: string; label: string }[]
  applications?: EventApplication[] // organizer can view applicants
  assignedWorkerIds?: string[] // for right sidebar on single page
  budget?: number
  escrow?: boolean
  descriptionBlocks?: Array<
    | { type: "text"; value: string }
    | { type: "image"; url: string; label?: string }
    | { type: "pdf"; url: string; label?: string }
    | { type: "map"; label?: string; lat?: number; lng?: number }
  >
}

export type KYCRequest = {
  id: string
  organizerId?: string
  workerId?: string
  name: string
  submittedAt: string
  docs: { label: string; url: string }[]
  status: "Pending" | "Approved" | "Rejected" | "MoreInfo"
}

export type Transaction = {
  id: string
  type: "Escrow Hold" | "Release" | "Refund"
  amount: number
  eventId?: string
  date: string
  status: "Pending" | "Completed" | "Failed"
}

export type Notification = {
  id: string
  title: string
  message: string
  createdAt: string
  read: boolean
  level: "info" | "success" | "warning" | "error"
}

export const adminDemo = {
  email: "admin@eventra.test",
  password: "password123",
}

export const organizers: Organizer[] = [
  {
    id: "org-1",
    name: "Quantum Events Co.",
    email: "contact@quantumevents.test",
    eventsHosted: 12,
    verificationStatus: "Approved",
    kycDocs: [
      { label: "Govt ID (Front)", url: "/images/kyc-id-front.jpg" },
      { label: "Govt ID (Back)", url: "/images/kyc-id-back.jpg" },
      { label: "Business Cert", url: "/images/doc-business-cert.jpg" },
    ],
  },
  {
    id: "org-2",
    name: "GreenSpark Organizers",
    email: "hello@greenspark.test",
    eventsHosted: 5,
    verificationStatus: "Pending",
    kycDocs: [
      { label: "Govt ID (Front)", url: "/images/kyc-id-front.jpg" },
      { label: "Address Proof", url: "/images/doc-address-proof.jpg" },
    ],
  },
  // ... add 6–10 more organizers as needed
]

export const workers: Worker[] = [
  {
    id: "wrk-1",
    name: "Aisha Verma",
    email: "aisha.verma@testmail.com",
    domains: ["Logistics", "Security"],
    points: 920,
    rating: 4.7,
    kycStatus: "Approved",
    badges: ["Top Performer", "Reliability+"],
    trustScore: 88,
    kycDocs: [
      { label: "Govt ID", url: "/images/kyc-id-front.jpg" },
      { label: "Domain Cert", url: "/images/doc-domain-cert.jpg" },
    ],
  },
  {
    id: "wrk-2",
    name: "Diego Ramos",
    email: "diego.ramos@testmail.com",
    domains: ["Stage Ops"],
    points: 610,
    rating: 4.2,
    kycStatus: "Pending",
    badges: ["Quick Learner"],
    trustScore: 71,
    kycDocs: [{ label: "Govt ID", url: "/images/kyc-id-back.jpg" }],
  },
  // ... add more workers
]

export const events: EventItem[] = [
  {
    id: "evt-1",
    title: "Neon Night Hackfest",
    organizerId: "org-1",
    organizerName: "Quantum Events Co.",
    date: "2025-10-12",
    workersAssigned: 14,
    status: "Approved",
    media: [
      { type: "image", url: "/images/event-1.jpg", label: "Venue" },
      { type: "pdf", url: "/images/event-brief.pdf", label: "Brief" },
    ],
    applications: [
      {
        workerId: "wrk-1",
        note: "Expert in logistics for hackathons.",
        submittedAt: "2025-09-27T08:30:00Z",
        proofs: [{ label: "Portfolio", url: "/images/doc-domain-cert.jpg" }],
        kycStatus: "Approved",
        rating: 4.7,
      },
      {
        workerId: "wrk-2",
        note: "Available for stage ops morning shift.",
        submittedAt: "2025-09-27T10:12:00Z",
        proofs: [{ label: "ID", url: "/images/kyc-id-back.jpg" }],
        kycStatus: "Pending",
        rating: 4.2,
      },
    ],
    assignedWorkerIds: ["wrk-1"],
    budget: 5000,
    escrow: true,
    descriptionBlocks: [{ type: "text", value: "Night-long hackathon logistics and stage ops." }],
  },
  {
    id: "evt-2",
    title: "Green Summit 2025",
    organizerId: "org-2",
    organizerName: "GreenSpark Organizers",
    date: "2025-11-05",
    workersAssigned: 8,
    status: "Pending",
    media: [{ type: "image", url: "/images/event-2.jpg", label: "Flyer" }],
  },
  // ... add more events
]

export const kycRequests: KYCRequest[] = [
  {
    id: "kyc-1",
    organizerId: "org-2",
    name: "GreenSpark Organizers",
    submittedAt: "2025-09-28T10:12:00Z",
    docs: [
      { label: "ID Front", url: "/images/kyc-id-front.jpg" },
      { label: "Address", url: "/images/doc-address-proof.jpg" },
    ],
    status: "Pending",
  },
  {
    id: "kyc-2",
    workerId: "wrk-2",
    name: "Diego Ramos",
    submittedAt: "2025-09-26T14:35:00Z",
    docs: [{ label: "ID Back", url: "/images/kyc-id-back.jpg" }],
    status: "Pending",
  },
  // ... add more kyc requests
]

export const transactions: Transaction[] = [
  { id: "txn-1", type: "Escrow Hold", amount: 2500, eventId: "evt-1", date: "2025-09-21", status: "Completed" },
  { id: "txn-2", type: "Release", amount: 800, eventId: "evt-2", date: "2025-09-24", status: "Completed" },
  { id: "txn-3", type: "Refund", amount: 300, eventId: "evt-1", date: "2025-09-26", status: "Pending" },
  // ... add more transactions
]

export const notifications: Notification[] = [
  {
    id: "ntf-1",
    title: "KYC Pending",
    message: "2 new KYC submissions require review.",
    createdAt: "2025-09-29T09:00:00Z",
    read: false,
    level: "warning",
  },
  {
    id: "ntf-2",
    title: "Payout Released",
    message: "Escrow released for Neon Night Hackfest.",
    createdAt: "2025-09-27T12:10:00Z",
    read: true,
    level: "success",
  },
  {
    id: "ntf-3",
    title: "New Dispute",
    message: "A dispute was filed for Green Summit 2025.",
    createdAt: "2025-09-25T15:42:00Z",
    read: false,
    level: "error",
  },
  // ... add more notifications
]
