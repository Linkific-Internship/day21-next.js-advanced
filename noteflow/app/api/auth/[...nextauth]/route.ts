// app/api/auth/[...nextauth]/route.ts
// ─────────────────────────────────────────────────────────────
// This single file handles ALL NextAuth endpoints:
//   GET  /api/auth/signin
//   GET  /api/auth/signout
//   GET  /api/auth/session
//   POST /api/auth/callback/credentials
//   GET  /api/auth/callback/google
//   ...and more
// ─────────────────────────────────────────────────────────────

import NextAuth from "next-auth"
import { authOptions } from "@/lib/auth"

const handler = NextAuth(authOptions)

// Next.js App Router: export named GET and POST
export { handler as GET, handler as POST }
