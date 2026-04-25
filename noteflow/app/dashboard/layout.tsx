
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import DashboardNav from "@/components/DashboardNav"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)

  // Double-check auth (middleware already blocks, this is a safety net)
  if (!session) redirect("/auth/signin")

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <DashboardNav user={session.user} />
      <main style={{ flex: 1, padding: "2rem", maxWidth: 800 }}>
        {children}
      </main>
    </div>
  )
}
