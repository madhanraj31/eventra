"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { adminDemo } from "@/data/staticData"
import { useToast } from "@/context/ToastContext"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()
  const toast = useToast()

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email === adminDemo.email && password === adminDemo.password) {
      toast({ title: "Login success", message: "Welcome back, Admin.", status: "success" })
      router.push("/admin")
    } else {
      toast({ title: "Invalid credentials", message: "Please try again.", status: "error" })
    }
  }

  return (
    <div className="min-h-dvh grid place-items-center px-4">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-2xl glass neon-border p-6">
        <h1 className="text-2xl font-semibold text-balance">Eventra – Admin Login</h1>
        <p className="text-sm opacity-75 mt-1">Demo: admin@eventra.test / password123</p>
        <div className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-md bg-[oklch(0.2_0.02_165)] px-3 py-2 outline-none border border-[oklch(0.28_0.02_165)]"
              required
            />
          </label>
          <label className="block">
            <span className="text-sm">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-md bg-[oklch(0.2_0.02_165)] px-3 py-2 outline-none border border-[oklch(0.28_0.02_165)]"
              required
            />
          </label>
          <button type="submit" className="w-full mt-2 py-2 rounded-md neon-green font-medium">
            Sign in
          </button>
        </div>
      </form>
    </div>
  )
}
