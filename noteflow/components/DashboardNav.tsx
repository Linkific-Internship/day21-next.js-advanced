"use client"

import { signOut } from "next-auth/react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface Props {
  user?: { name?: string | null; email?: string | null }
}

const navLinks = [
  { href: "/dashboard/notes", label: "My Notes", icon: "📝" },
  { href: "/dashboard/new",   label: "New Note",  icon: "➕" },
]

export default function DashboardNav({ user }: Props) {
  const pathname = usePathname()
  const displayName = user?.name ?? user?.email ?? "User"

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <aside
        aria-label="Sidebar navigation"
        style={{
          width: 220,
          background: "var(--surface)",
          borderRight: "1.5px solid var(--border)",
          padding: "1.5rem 1rem",
          display: "flex",
          flexDirection: "column",
          gap: 4,
          minHeight: "100vh",
          flexShrink: 0,
        }}
      >
        <div style={{ marginBottom: 28 }}>
          <Link href="/dashboard/notes" style={{ textDecoration: "none" }}>
            <span style={{ fontSize: 17, fontWeight: 600, color: "var(--text)" }}>
              📝 NoteFlow
            </span>
          </Link>
        </div>

        <nav aria-label="Main navigation">
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 2 }}>
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{ textDecoration: "none" }}
                    aria-current={active ? "page" : undefined}
                  >
                    <div style={{
                      padding: "8px 12px",
                      borderRadius: "var(--radius)",
                      background: active ? "#eff6ff" : "transparent",
                      color: active ? "var(--accent)" : "var(--text-muted)",
                      fontWeight: active ? 500 : 400,
                      fontSize: 14,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}>
                      <span aria-hidden="true">{link.icon}</span>
                      {link.label}
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "1px solid var(--border)" }}>
          <p style={{
            fontSize: 13,
            color: "var(--text-muted)",
            marginBottom: 10,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            padding: "0 4px",
          }}>
            {displayName}
          </p>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="btn-ghost"
            style={{ width: "100%", fontSize: 13 }}
            aria-label="Sign out of NoteFlow"
          >
            Sign out
          </button>
        </div>
      </aside>
    </>
  )
}