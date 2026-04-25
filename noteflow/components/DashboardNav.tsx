// components/DashboardNav.tsx
"use client"

import { signOut } from "next-auth/react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface Props {
  user?: { name?: string | null; email?: string | null; image?: string | null }
}

export default function DashboardNav({ user }: Props) {
  const pathname = usePathname()

  const navLinks = [
    { href: "/dashboard/notes", label: "📝 Notes" },
    { href: "/dashboard/new", label: "➕ New Note" },
  ]

  return (
    <aside style={{
      width: 220,
      background: "var(--surface)",
      borderRight: "1px solid var(--border)",
      padding: "1.5rem 1rem",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      minHeight: "100vh",
    }}>
      <div style={{ marginBottom: 24 }}>
        <span style={{ fontSize: 18, fontWeight: 600 }}>📝 NoteFlow</span>
      </div>

      {navLinks.map((link) => (
        <Link key={link.href} href={link.href} style={{ textDecoration: "none" }}>
          <div style={{
            padding: "8px 12px",
            borderRadius: "var(--radius)",
            background: pathname === link.href ? "var(--accent-light)" : "transparent",
            color: pathname === link.href ? "var(--accent)" : "var(--text)",
            fontWeight: pathname === link.href ? 500 : 400,
            fontSize: 14,
          }}>
            {link.label}
          </div>
        </Link>
      ))}

      <div style={{ marginTop: "auto", paddingTop: 24, borderTop: "1px solid var(--border)" }}>
        <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {user?.name ?? user?.email}
        </p>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="btn-ghost"
          style={{ width: "100%", fontSize: 13 }}
        >
          Sign out
        </button>
      </div>
    </aside>
  )
}
