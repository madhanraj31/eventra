"use client"

import { useState } from "react"
import { useOrganizerSession } from "@/context/OrganizerSessionContext"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useToast } from "@/context/ToastContext"

export default function OrganizerLogin() {
  const { login } = useOrganizerSession()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()
  const toast = useToast()

  return (
    <div className="max-w-sm mx-auto">
      <h1 className="text-xl font-semibold mb-4">Organizer Login</h1>
      <div className="space-y-3">
        <div>
          <Label>Email</Label>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="organizer@eventra.test" />
        </div>
        <div>
          <Label>Password</Label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password123"
          />
        </div>
        <Button
          className="w-full"
          onClick={async () => {
            const ok = await login(email, password)
            if (ok) {
              toast({ title: "Welcome", message: "Logged in as organizer.", status: "success" })
              router.push("/organizer")
            } else {
              toast({
                title: "Invalid credentials",
                message: "Try organizer@eventra.test / password123",
                status: "error",
              })
            }
          }}
        >
          Sign in
        </Button>
      </div>
    </div>
  )
}
