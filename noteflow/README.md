# NoteFlow — Day 22 UI/UX Improvements

## Color Palette

| Role        | Value     | Usage                        |
|-------------|-----------|------------------------------|
| Background  | #f7f6f3   | Page background — warm white |
| Surface     | #ffffff   | Cards, nav, auth panels      |
| Border      | #e2ddd8   | All borders                  |
| Text        | #1c1917   | Primary content              |
| Text Muted  | #78716c   | Labels, metadata             |
| Accent Blue | #2563eb   | Buttons, active states       |
| Danger Red  | #dc2626   | Delete, error messages       |

## Typography

| Element  | Font     | Size  | Weight |
|----------|----------|-------|--------|
| Headings | DM Sans  | 26px  | 600    |
| Body     | DM Sans  | 15px  | 400    |
| Labels   | DM Sans  | 13px  | 500    |
| Metadata | DM Sans  | 12px  | 400    |

## Design Principles Applied

- **Visual Hierarchy** — Page title (26px) > card title (16px) > metadata (12px)
- **Contrast** — Primary text #1c1917 on #f7f6f3 passes WCAG AA
- **Proximity** — Related elements grouped with consistent spacing
- **Consistency** — Same button styles, spacing, radius used throughout
- **White Space** — 2rem page padding, 18px form gap, 1.1rem card padding

## Accessibility Fixes

| Issue | Before | After |
|-------|--------|-------|
| Input labels | Placeholder only | `<label htmlFor>` connected to `id` |
| Button labels | No description | `aria-label` on all action buttons |
| Error messages | Plain `<p>` | `role="alert"` + `aria-live="polite"` |
| Loading state | Plain text | Skeleton loader with `aria-busy` |
| Navigation | `<div>` links | `<nav>` + `<ul>/<li>` + `aria-current` |
| Note list | `<div>` | `<ul>/<li>/<article>` semantic HTML |
| Skip link | None | `.skip-link` jumps to `#main-content` |
| Focus styles | `outline: none` | `:focus-visible` with blue outline |

## Files Changed

- `app/globals.css` — Full design system
- `app/auth/signin/page.tsx` — Labels, aria, error handling
- `app/dashboard/notes/page.tsx` — Skeleton loader, semantic list
- `app/dashboard/new/page.tsx` — Connected labels, aria
- `app/dashboard/notes/[id]/edit/page.tsx` — Skeleton loader, labels
- `components/DashboardNav.tsx` — Semantic nav, aria-current, skip link