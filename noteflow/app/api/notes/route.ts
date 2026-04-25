// app/api/notes/route.ts
// ─────────────────────────────────────────────────────────────
// Route Handler for /api/notes
//   GET  — fetch all notes for the current user
//   POST — create a new note
//
// Protected by middleware.ts (unauthenticated requests never reach here)
// ─────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { getStore, Note } from "@/lib/store"
import { randomUUID } from "crypto"

// ── GET /api/notes ─────────────────────────────────────────
export async function GET(request: NextRequest) {
  // 1. Get the current session (server-side)
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // 2. Optional: filter by tag via query param → /api/notes?tag=work
  const { searchParams } = new URL(request.url)
  const tag = searchParams.get("tag")

  const store = getStore()
  const userId = (session.user as { id?: string }).id ?? session.user.email

  let notes = store.notes.filter((n) => n.userId === userId || n.userId === "demo-user")
  if (tag) notes = notes.filter((n) => n.tag === tag)

  // 3. Return JSON response
  return NextResponse.json({ notes, count: notes.length })
}

// ── POST /api/notes ────────────────────────────────────────
export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // 1. Parse and validate request body
  const body = await request.json()
  const { title, content, tag } = body

  if (!title || !content) {
    return NextResponse.json(
      { error: "title and content are required" },
      { status: 400 }
    )
  }

  // 2. Create note
  const userId = (session.user as { id?: string }).id ?? session.user.email
  const note: Note = {
    id: randomUUID(),
    title,
    content,
    tag: tag ?? "general",
    userId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  getStore().notes.push(note)

  // 3. Return 201 Created with the new note
  return NextResponse.json({ note }, { status: 201 })
}
