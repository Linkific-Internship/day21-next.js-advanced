# NoteFlow — Day 21 Next.js Advanced & Deployment

> **Linkific Internship | Day 21 Deliverable**
> Production-ready Next.js app demonstrating advanced features, API routes, authentication, middleware, and Vercel deployment.

---

## What's Built

A full CRUD note-taking app covering every Day 21 objective:

| Objective | Implementation |
|---|---|
| API Routes | `app/api/notes/route.ts` (GET, POST) + `app/api/notes/[id]/route.ts` (GET, PUT, DELETE) |
| Authentication | NextAuth.js with Google OAuth + Credentials provider |
| Middleware | `middleware.ts` — protects `/dashboard` and `/api/notes` at the edge |
| Environment vars | `.env.local` — server-only secrets, never exposed to client |
| Protected routes | Middleware + server-side session check in layouts |
| Deployment | Vercel (see steps below) |

---

## Project Structure

```
noteflow/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/route.ts   ← All NextAuth endpoints
│   │   │   └── register/route.ts        ← User registration
│   │   └── notes/
│   │       ├── route.ts                 ← GET all, POST new
│   │       └── [id]/route.ts            ← GET, PUT, DELETE single
│   ├── auth/
│   │   ├── signin/page.tsx
│   │   ├── register/page.tsx
│   │   └── error/page.tsx
│   ├── dashboard/
│   │   ├── layout.tsx                   ← Server component with auth check
│   │   ├── notes/
│   │   │   ├── page.tsx                 ← List all notes
│   │   │   └── [id]/edit/page.tsx       ← Edit a note
│   │   └── new/page.tsx                 ← Create a note
│   ├── layout.tsx                       ← Root layout with SessionProvider
│   ├── page.tsx                         ← Landing page
│   └── globals.css
├── components/
│   ├── SessionProvider.tsx              ← Client wrapper for NextAuth
│   └── DashboardNav.tsx                 ← Sidebar navigation
├── lib/
│   ├── auth.ts                          ← NextAuth options
│   └── store.ts                         ← In-memory store (swap for DB)
├── middleware.ts                        ← Edge middleware (route protection)
├── .env.local.example                   ← Required environment variables
└── README.md
```

---

## Key Concepts Demonstrated

### 1. API Route Handlers (App Router)
```ts
// app/api/notes/route.ts
export async function GET(request: NextRequest) { ... }
export async function POST(request: NextRequest) { ... }

// app/api/notes/[id]/route.ts
export async function PUT(req, { params }) { ... }
export async function DELETE(req, { params }) { ... }
```

### 2. NextAuth Setup
```ts
// lib/auth.ts
providers: [
  GoogleProvider({ clientId, clientSecret }),
  CredentialsProvider({ authorize() { ... } })
]
```

### 3. Middleware (Edge)
```ts
// middleware.ts — runs before ANY request hits the page
export default withAuth(function middleware(req) {
  // redirect, log, check auth
})
export const config = { matcher: ["/dashboard/:path*", "/api/notes/:path*"] }
```

### 4. Server vs Client Session
```ts
// Server Component
const session = await getServerSession(authOptions)

// Client Component
const { data: session } = useSession()
```

### 5. Environment Variables
```
NEXTAUTH_SECRET      → server only (never sent to browser)
NEXTAUTH_URL         → server only
GOOGLE_CLIENT_ID     → server only
GOOGLE_CLIENT_SECRET → server only
NEXT_PUBLIC_*        → safe to expose to client
```

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy and fill env file
cp .env.local.example .env.local
# Edit .env.local with your values

# 3. Run dev server
npm run dev

# Open http://localhost:3000
# Demo login: demo@noteflow.dev / demo123
```

---

## Generate NEXTAUTH_SECRET

```bash
openssl rand -base64 32
```

---

## Google OAuth Setup

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project → APIs & Services → Credentials
3. Create OAuth 2.0 Client ID (Web application)
4. Add Authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (dev)
   - `https://your-app.vercel.app/api/auth/callback/google` (prod)
5. Copy Client ID and Secret to `.env.local`

---

## Deploy to Vercel

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "feat: day 21 noteflow app"
git remote add origin https://github.com/GoluSen/noteflow-day21.git
git push -u origin main
```

### Step 2 — Connect to Vercel
1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Framework: Next.js (auto-detected)
4. Click Deploy

### Step 3 — Add Environment Variables
In Vercel dashboard → Settings → Environment Variables, add:

| Key | Value |
|---|---|
| `NEXTAUTH_SECRET` | (your generated secret) |
| `NEXTAUTH_URL` | `https://your-app.vercel.app` |
| `GOOGLE_CLIENT_ID` | (from Google Console) |
| `GOOGLE_CLIENT_SECRET` | (from Google Console) |

### Step 4 — Redeploy
After adding env vars, go to Deployments → Redeploy.

---

## Production Notes

- **Database**: Replace `lib/store.ts` with Prisma + PostgreSQL (Supabase free tier works)
- **In-memory store resets on cold starts** — this is intentional for demo; use a real DB in production
- **Vercel automatically deploys** every push to `main` branch
- **Preview deployments** are created for every PR automatically

---

## Google Sheet Entry

| Day | Project | Topics | Status |
|---|---|---|---|
| 21 | NoteFlow | Next.js API routes, NextAuth (Google OAuth + Credentials), Middleware, Vercel deployment | Done |

---

*Linkific Internship — Day 21 | Golu Sen*
