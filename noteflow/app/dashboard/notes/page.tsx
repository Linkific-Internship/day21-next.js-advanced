"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import type { Note } from "@/lib/store"

function NoteSkeletons() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }} aria-busy="true">
      {[1, 2, 3].map((i) => (
        <div key={i} className="note-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="skeleton" style={{ height: 18, width: "55%" }} />
          <div className="skeleton" style={{ height: 14, width: "85%" }} />
          <div className="skeleton" style={{ height: 14, width: "65%" }} />
          <div className="skeleton" style={{ height: 20, width: 60, borderRadius: 12 }} />
        </div>
      ))}
    </div>
  )
}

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

  async function deleteNote(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return
    setDeleting(id)
    await fetch(`/api/notes/${id}`, { method: "DELETE" })
    setNotes((prev) => prev.filter((n) => n.id !== id))
    setDeleting(null)
  }

  const tags = [...new Set(notes.map((n) => n.tag))]

  return (
    <main id="main-content" style={{ flex: 1, padding: "2rem", maxWidth: 760 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 600 }}>My Notes</h1>
        <Link href="/dashboard/new">
          <button className="btn-primary" aria-label="Create new note">
            + New Note
          </button>
        </Link>
      </div>

      {tags.length > 0 && (
        <div
          role="group"
          aria-label="Filter notes by tag"
          style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}
        >
          <button
            onClick={() => setFilterTag("")}
            className={`tag-pill ${!filterTag ? "active" : ""}`}
            aria-pressed={!filterTag}
          >
            All
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilterTag(tag)}
              className={`tag-pill ${filterTag === tag ? "active" : ""}`}
              aria-pressed={filterTag === tag}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <NoteSkeletons />
      ) : notes.length === 0 ? (
        <div style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--text-muted)" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }} aria-hidden="true">📭</div>
          <p style={{ marginBottom: 16 }}>
            {filterTag ? `No notes tagged "${filterTag}".` : "No notes yet."}
          </p>
          {!filterTag && (
            <Link href="/dashboard/new">
              <button className="btn-primary">Create your first note</button>
            </Link>
          )}
          {filterTag && (
            <button className="btn-ghost" onClick={() => setFilterTag("")}>
              Clear filter
            </button>
          )}
        </div>
      ) : (
        <ul style={{ display: "flex", flexDirection: "column", gap: 12, listStyle: "none" }}>
          {notes.map((note) => (
            <li key={note.id}>
              <article className="note-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: 6 }}>{note.title}</h2>
                    <p style={{
                      fontSize: 14,
                      color: "var(--text-muted)",
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}>
                      {note.content}
                    </p>
                    <div style={{ marginTop: 10, display: "flex", gap: 8, alignItems: "center" }}>
                      <span className="tag-pill" style={{ cursor: "default", pointerEvents: "none" }}>
                        {note.tag}
                      </span>
                      <time dateTime={note.updatedAt} style={{ fontSize: 12, color: "var(--text-muted)" }}>
                        {new Date(note.updatedAt).toLocaleDateString("en-GB", {
                          day: "numeric", month: "short", year: "numeric"
                        })}
                      </time>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    <Link href={`/dashboard/notes/${note.id}/edit`}>
                      <button
                        className="btn-ghost"
                        style={{ padding: "6px 12px", fontSize: 13 }}
                        aria-label={`Edit note: ${note.title}`}
                      >
                        Edit
                      </button>
                    </Link>
                    <button
                      className="btn-danger"
                      style={{ padding: "6px 12px", fontSize: 13 }}
                      onClick={() => deleteNote(note.id, note.title)}
                      disabled={deleting === note.id}
                      aria-label={`Delete note: ${note.title}`}
                      aria-busy={deleting === note.id}
                    >
                      {deleting === note.id ? "…" : "Delete"}
                    </button>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}