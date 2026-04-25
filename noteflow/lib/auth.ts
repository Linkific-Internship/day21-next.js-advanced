// lib/auth.ts
// ─────────────────────────────────────────────────────────────
// NextAuth configuration.
// Providers: Google OAuth + Credentials (email/password)
// ─────────────────────────────────────────────────────────────

import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import bcrypt from "bcryptjs"
import { getStore } from "./store"

export const authOptions: NextAuthOptions = {
  // ── Providers ──────────────────────────────────────────────
  providers: [
    // 1. Google OAuth
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    // 2. Email + Password
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        const store = getStore()
        const user = store.users.find((u) => u.email === credentials.email)

        // Demo: allow hardcoded test user (remove in production)
        if (credentials.email === "demo@noteflow.dev" && credentials.password === "demo123") {
          return { id: "demo-user", email: "demo@noteflow.dev", name: "Demo User" }
        }

        if (!user) return null
        const passwordMatch = await bcrypt.compare(credentials.password, user.password)
        if (!passwordMatch) return null

        return { id: user.id, email: user.email, name: user.name }
      },
    }),
  ],

  // ── Session strategy ──────────────────────────────────────
  session: { strategy: "jwt" },

  // ── Callbacks ─────────────────────────────────────────────
  callbacks: {
    // Add user id to JWT token
    async jwt({ token, user }) {
      if (user) token.id = user.id
      return token
    },
    // Add user id to session so client components can access it
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id?: string }).id = token.id as string
      }
      return session
    },
  },

  // ── Custom pages ──────────────────────────────────────────
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },

  secret: process.env.NEXTAUTH_SECRET,
}
