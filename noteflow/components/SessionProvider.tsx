// components/SessionProvider.tsx
// ─────────────────────────────────────────────────────────────
// Next-Auth's SessionProvider must be a Client Component.
// We wrap it here so the root layout (Server Component) can use it.
// ─────────────────────────────────────────────────────────────

"use client"

import { SessionProvider as NextAuthSessionProvider } from "next-auth/react"
import type { Session } from "next-auth"

export default function SessionProvider({
  children,
  session,
}: {
  children: React.ReactNode
  session: Session | null
}) {
  return (
    <NextAuthSessionProvider session={session}>
      {children}
    </NextAuthSessionProvider>
  )
}
