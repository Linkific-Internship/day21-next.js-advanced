// app/api/notes/[id]/route.ts
// ─────────────────────────────────────────────────────────────
// Route Handler for /api/notes/:id
//   GET    — fetch single note
//   PUT    — update note
//   DELETE — delete note
// ─────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { getStore } from "@/lib/store"

// Helper: find note and verify ownership
async function getNoteWithAuth(id: string) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return { error: "Unauthorized", status: 401 }

  const store = getStore()
  const note = store.notes.find((n) => n.id === id)
  if (!note) return { error: "Note not found", status: 404 }

  const userId = (session.user as { id?: string }).id ?? session.user.email
  // Allow access to demo notes OR own notes
  if (note.userId !== userId && note.userId !== "demo-user") {
    return { error: "Forbidden", status: 403 }
  }

  return { note, store, userId }
}

// ── GET /api/notes/:id ─────────────────────────────────────
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const result = await getNoteWithAuth(params.id)
  if ("error" in result) return NextResponse.json({ error: result.error }, { status: result.status })
  return NextResponse.json({ note: result.note })
}

// ── PUT /api/notes/:id ─────────────────────────────────────
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const result = await getNoteWithAuth(params.id)
  if ("error" in result) return NextResponse.json({ error: result.error }, { status: result.status })

  const body = await request.json()
  const { title, content, tag } = body
  const { note } = result

  // Update only provided fields
  if (title) note.title = title
  if (content) note.content = content
  if (tag) note.tag = tag
  note.updatedAt = new Date().toISOString()

  return NextResponse.json({ note })
}

// ── DELETE /api/notes/:id ──────────────────────────────────
export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const result = await getNoteWithAuth(params.id)
  if ("error" in result) return NextResponse.json({ error: result.error }, { status: result.status })

  const { store } = result
  store.notes = store.notes.filter((n) => n.id !== params.id)

  return NextResponse.json({ message: "Note deleted" })
}
