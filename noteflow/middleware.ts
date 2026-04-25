// middleware.ts  ← must be at root of project
// ─────────────────────────────────────────────────────────────
// Next.js Middleware runs at the EDGE before any page renders.
// It can: redirect, rewrite, modify request/response headers,
//         check auth, A/B test, log analytics, etc.
// ─────────────────────────────────────────────────────────────

import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  // This function runs AFTER withAuth confirms the user is logged in
  function middleware(req) {
    // Example: Log every protected route access (analytics)
    console.log(`[middleware] ${req.method} ${req.nextUrl.pathname} — user: ${req.nextauth.token?.email}`)

    // Example: Redirect /dashboard to /dashboard/notes
    if (req.nextUrl.pathname === "/dashboard") {
      return NextResponse.redirect(new URL("/dashboard/notes", req.url))
    }

    // Allow the request through
    return NextResponse.next()
  },
  {
    callbacks: {
      // Return true = allow, false = redirect to sign-in
      authorized: ({ token }) => !!token,
    },
  }
)

// ── Which routes does middleware protect? ──────────────────
export const config = {
  matcher: [
    "/dashboard/:path*",   // all dashboard sub-routes
    "/api/notes/:path*",   // all notes API routes
  ],
}
