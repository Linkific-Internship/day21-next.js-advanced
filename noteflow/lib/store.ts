// lib/store.ts
// ─────────────────────────────────────────────────────────────
// IN-MEMORY STORE — for demo only.
// In production: replace with Prisma + PostgreSQL or Supabase.
// ─────────────────────────────────────────────────────────────

export interface Note {
  id: string
  title: string
  content: string
  tag: string
  userId: string
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  email: string
  password: string  // bcrypt hashed
  name: string
}

// Simulated DB — persists per server process (resets on Vercel cold starts)
const store: { notes: Note[]; users: User[] } = {
  notes: [
    {
      id: "demo-1",
      title: "Welcome to NoteFlow",
      content: "This is your first note. Try creating, editing, and deleting notes using the dashboard.",
      tag: "general",
      userId: "demo-user",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "demo-2",
      title: "Day 21 — What I learned",
      content: "Next.js API routes, NextAuth, middleware, and Vercel deployment. All covered in one day.",
      tag: "learning",
      userId: "demo-user",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  users: [],
}

export function getStore() {
  return store
}
