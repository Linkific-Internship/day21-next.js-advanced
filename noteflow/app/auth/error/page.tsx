// app/auth/error/page.tsx
"use client"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

function ErrorContent() {
  const params = useSearchParams()
  const error = params.get("error")

  const messages: Record<string, string> = {
    Configuration: "Server configuration error. Check your environment variables.",
    AccessDenied: "Access denied. You may not have permission.",
    Verification: "Verification link expired or already used.",
    Default: "An authentication error occurred.",
  }

  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ maxWidth: 400, textAlign: "center" }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 8, color: "var(--danger)" }}>Auth Error</h1>
        <p style={{ color: "var(--text-muted)", marginBottom: 24 }}>
          {messages[error ?? "Default"] ?? messages.Default}
        </p>
        <Link href="/auth/signin">
          <button className="btn-primary">Back to Sign In</button>
        </Link>
      </div>
    </main>
  )
}

export default function ErrorPage() {
  return <Suspense><ErrorContent /></Suspense>
}
