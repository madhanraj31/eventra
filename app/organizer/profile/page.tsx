"use client"

import { useState } from "react"
import { useOrganizerSession } from "@/context/OrganizerSessionContext"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function OrganizerProfile() {
  const { session, logout } = useOrganizerSession()
  const [name, setName] = useState("Quantum Events Co.")
  const [email, setEmail] = useState(session.email ?? "organizer@eventra.test")
  const [biz, setBiz] = useState("Event Management")
  const router = useRouter()

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Profile</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label>Name</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <Label>Email</Label>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="md:col-span-2">
          <Label>Business Details</Label>
          <Input value={biz} onChange={(e) => setBiz(e.target.value)} />
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          onClick={() => {
            if (email !== session.email) {
              logout()
              router.push("/organizer/login")
              return
            }
          }}
        >
          Save
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            logout()
            router.push("/organizer/login")
          }}
        >
          Logout
        </Button>
      </div>
    </div>
  )
}
