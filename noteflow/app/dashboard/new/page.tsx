"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

const TAGS = [
  { value: "general",  label: "General"  },
  { value: "work",     label: "Work"     },
  { value: "learning", label: "Learning" },
  { value: "personal", label: "Personal" },
  { value: "ideas",    label: "Ideas"    },
]

export default function NewNote() {
  const router = useRouter()
  const [form, setForm] = useState({ title: "", content: "", tag: "general" })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError("")

    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })

    setSaving(false)
    if (!res.ok) {
      const data = await res.json()
      setError(data.error ?? "Failed to save note")
    } else {
      router.push("/dashboard/notes")
    }
  }

  return (
    <main id="main-content" style={{ flex: 1, padding: "2rem", maxWidth: 660 }}>
      <h1 style={{ fontSize: 26, fontWeight: 600, marginBottom: 6 }}>New Note</h1>
      <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 28 }}>
        Capture your thoughts and ideas.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 18 }}
        noValidate
      >
        <div>
          <label htmlFor="note-title">Title</label>
          <input
            id="note-title"
            type="text"
            placeholder="Give your note a clear title…"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            autoFocus
            maxLength={120}
          />
        </div>

        <div>
          <label htmlFor="note-content">Content</label>
          <textarea
            id="note-content"
            placeholder="Write your note here…"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            style={{ minHeight: 220 }}
            required
          />
        </div>

        <div>
          <label htmlFor="note-tag">Tag</label>
          <select
            id="note-tag"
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
            {saving ? "Saving…" : "Save Note"}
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