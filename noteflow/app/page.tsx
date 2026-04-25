// app/page.tsx — Landing / redirect page
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function Home() {
  const session = await getServerSession(authOptions)

  // If logged in, send straight to dashboard
  if (session) redirect("/dashboard/notes")

  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ maxWidth: 440, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>📝</div>
        <h1 style={{ fontSize: 28, fontWeight: 600, marginBottom: 8 }}>NoteFlow</h1>
        <p style={{ color: "var(--text-muted)", marginBottom: 32 }}>
          A production-ready Next.js app — Day 21 Linkific Internship
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <Link href="/auth/signin">
            <button className="btn-primary" style={{ padding: "10px 24px", fontSize: 15 }}>
              Sign In
            </button>
          </Link>
          <Link href="/auth/register">
            <button className="btn-ghost" style={{ padding: "10px 24px", fontSize: 15 }}>
              Register
            </button>
          </Link>
        </div>
        <p style={{ marginTop: 24, fontSize: 13, color: "var(--text-muted)" }}>
          Demo login: demo@noteflow.dev / demo123
        </p>
      </div>
    </main>
  )
}
