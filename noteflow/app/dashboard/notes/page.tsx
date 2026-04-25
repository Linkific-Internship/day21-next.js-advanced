// app/dashboard/notes/page.tsx
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import type { Note } from "@/lib/store"

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [filterTag, setFilterTag] = useState("")

  async function fetchNotes() {
    setLoading(true)
    const url = filterTag ? `/api/notes?tag=${filterTag}` : "/api/notes"
    const res = await fetch(url)
    const data = await res.json()
    setNotes(data.notes ?? [])
    setLoading(false)
  }

  useEffect(() => { fetchNotes() }, [filterTag])

  async function deleteNote(id: string) {
    if (!confirm("Delete this note?")) return
    setDeleting(id)
    await fetch(`/api/notes/${id}`, { method: "DELETE" })
    setNotes((prev) => prev.filter((n) => n.id !== id))
    setDeleting(null)
  }

  const tags = [...new Set(notes.map((n) => n.tag))]

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600 }}>My Notes</h1>
        <Link href="/dashboard/new">
          <button className="btn-primary">+ New Note</button>
        </Link>
      </div>

      {/* Tag filter */}
      {tags.length > 0 && (
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          <button
            onClick={() => setFilterTag("")}
            style={{
              padding: "4px 12px", fontSize: 13, borderRadius: 20,
              background: !filterTag ? "var(--accent)" : "var(--surface)",
              color: !filterTag ? "white" : "var(--text-muted)",
              border: "1px solid var(--border)",
            }}
          >All</button>
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilterTag(tag)}
              style={{
                padding: "4px 12px", fontSize: 13, borderRadius: 20,
                background: filterTag === tag ? "var(--accent)" : "var(--surface)",
                color: filterTag === tag ? "white" : "var(--text-muted)",
                border: "1px solid var(--border)",
              }}
            >{tag}</button>
          ))}
        </div>
      )}

      {loading ? (
        <p style={{ color: "var(--text-muted)" }}>Loading notes...</p>
      ) : notes.length === 0 ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>
          <p style={{ marginBottom: 12 }}>No notes yet.</p>
          <Link href="/dashboard/new"><button className="btn-primary">Create your first note</button></Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {notes.map((note) => (
            <div key={note.id} style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)",
              padding: "1rem 1.25rem",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <div style={{ flex: 1 }}>
                  <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: 6 }}>{note.title}</h2>
                  <p style={{ fontSize: 14, color: "var(--text-muted)", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                    {note.content}
                  </p>
                  <div style={{ marginTop: 10, display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 12, background: "var(--accent-light)", color: "var(--accent)", padding: "2px 8px", borderRadius: 12 }}>
                      {note.tag}
                    </span>
                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {new Date(note.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                  <Link href={`/dashboard/notes/${note.id}/edit`}>
                    <button className="btn-ghost" style={{ padding: "6px 12px", fontSize: 13 }}>Edit</button>
                  </Link>
                  <button
                    className="btn-danger"
                    style={{ padding: "6px 12px", fontSize: 13 }}
                    onClick={() => deleteNote(note.id)}
                    disabled={deleting === note.id}
                  >
                    {deleting === note.id ? "..." : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
