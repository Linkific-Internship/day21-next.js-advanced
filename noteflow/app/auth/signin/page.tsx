"use client"

import { signIn } from "next-auth/react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function SignIn() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleCredentials(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const result = await signIn("credentials", { email, password, redirect: false })
    setLoading(false)
    if (result?.error) {
      setError("Invalid email or password. Please try again.")
    } else {
      router.push("/dashboard/notes")
    }
  }

  async function handleGoogle() {
    await signIn("google", { callbackUrl: "/dashboard/notes" })
  }

  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ maxWidth: 400, width: "100%" }}>

        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <span style={{ fontSize: 22, fontWeight: 600, color: "var(--text)" }}>
              📝 NoteFlow
            </span>
          </Link>
          <p style={{ color: "var(--text-muted)", fontSize: 14, marginTop: 6 }}>
            Welcome back
          </p>
        </div>

        <div className="auth-card">
          <button
            onClick={handleGoogle}
            className="btn-ghost"
            style={{ width: "100%", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
            aria-label="Continue with Google"
          >
            <span aria-hidden="true">G</span> Continue with Google
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
            <span style={{ fontSize: 13, color: "var(--text-muted)" }}>or</span>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          </div>

          <form
            onSubmit={handleCredentials}
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
            noValidate
          >
            <div>
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                aria-describedby={error ? "signin-error" : undefined}
              />
            </div>

            <div>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <p id="signin-error" className="field-error" role="alert" aria-live="polite">
                ⚠ {error}
              </p>
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              aria-busy={loading}
              style={{ justifyContent: "center" }}
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p style={{ marginTop: 18, fontSize: 13, textAlign: "center", color: "var(--text-muted)" }}>
            No account? <Link href="/auth/register">Create one</Link>
          </p>
        </div>
      </div>
    </main>
  )
}