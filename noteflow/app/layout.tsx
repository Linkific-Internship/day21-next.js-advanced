// app/layout.tsx
import type { Metadata } from "next"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import SessionProvider from "@/components/SessionProvider"
import "./globals.css"

export const metadata: Metadata = {
  title: "NoteFlow — Day 21 Next.js",
  description: "Production-ready Next.js app with NextAuth, API routes, middleware",
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Fetch session server-side to pass to client SessionProvider
  const session = await getServerSession(authOptions)

  return (
    <html lang="en">
      <body>
        <SessionProvider session={session}>
          {children}
        </SessionProvider>
      </body>
    </html>
  )
}
