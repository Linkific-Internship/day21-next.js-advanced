// app/api/auth/register/route.ts
// ─────────────────────────────────────────────────────────────
// POST /api/auth/register — create a new credentials user
// ─────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { getStore } from "@/lib/store"
import { randomUUID } from "crypto"

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { name, email, password } = body

  if (!name || !email || !password) {
    return NextResponse.json({ error: "All fields required" }, { status: 400 })
  }

  const store = getStore()
  const exists = store.users.find((u) => u.email === email)
  if (exists) {
    return NextResponse.json({ error: "Email already registered" }, { status: 409 })
  }

  const hashedPassword = await bcrypt.hash(password, 12)
  const user = { id: randomUUID(), name, email, password: hashedPassword }
  store.users.push(user)

  return NextResponse.json({ message: "User created" }, { status: 201 })
}
