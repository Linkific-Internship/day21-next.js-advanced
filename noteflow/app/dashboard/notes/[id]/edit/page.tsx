"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import type { Note } from "@/lib/store"

const TAGS = [
  { value: "general",  label: "General"  },
  { value: "work",     label: "Work"     },
  { value: "learning", label: "Learning" },
  { value: "personal", label: "Personal" },
  { value: "ideas",    label: "Ideas"    },
]

function EditSkeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 660 }} aria-busy="true">
      <div className="skeleton" style={{ height: 36, width: "40%" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div className="skeleton" style={{ height: 14, width: 60 }} />
        <div className="skeleton" style={{ height: 42 }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div className="skeleton" style={{ height: 14, width: 80 }} />
        <div className="skeleton" style={{ height: 180 }} />
      </div>
    </div>
  )
}

export default function EditNote() {
  const router = useRouter()
  const { id } = useParams<{ id: string }>()
  const [form, setForm] = useState({ title: "", content: "", tag: "general" })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/notes/${id}`)
      if (!res.ok) { router.push("/dashboard/notes"); return }
      const data = await res.json()
      const note: Note = data.note
      setForm({ title: note.title, content: note.content, tag: note.tag })
      setLoading(false)
    }
    load()
  }, [id])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError("")

    const res = await fetch(`/api/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })

    setSaving(false)
    if (!res.ok) {
      const data = await res.json()
      setError(data.error ?? "Failed to update")
    } else {
      router.push("/dashboard/notes")
    }
  }

  if (loading) return (
    <main id="main-content" style={{ flex: 1, padding: "2rem" }}>
      <EditSkeleton />
    </main>
  )

  return (
    <main id="main-content" style={{ flex: 1, padding: "2rem", maxWidth: 660 }}>
      <h1 style={{ fontSize: 26, fontWeight: 600, marginBottom: 6 }}>Edit Note</h1>
      <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 28 }}>
        Make your changes below.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 18 }}
        noValidate
      >
        <div>
          <label htmlFor="edit-title">Title</label>
          <input
            id="edit-title"
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            maxLength={120}
          />
        </div>

        <div>
          <label htmlFor="edit-content">Content</label>
          <textarea
            id="edit-content"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            style={{ minHeight: 220 }}
            required
          />
        </div>

        <div>
          <label htmlFor="edit-tag">Tag</label>
          <select
            id="edit-tag"
            value={form.tag}
            onChange={(e) => setForm({ ...form, tag: e.target.value })}
          >
            {TAGS.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        {error && (
          <p className="field-error" role="alert" aria-live="polite">
            ⚠ {error}
          </p>
        )}

        <div style={{ display: "flex", gap: 12 }}>
          <button
            type="submit"
            className="btn-primary"
            disabled={saving}
            aria-busy={saving}
          >
            {saving ? "Saving…" : "Update Note"}
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => router.back()}
            aria-label="Cancel and go back"
          >
            Cancel
          </button>
        </div>
      </form>
    </main>
  )
}