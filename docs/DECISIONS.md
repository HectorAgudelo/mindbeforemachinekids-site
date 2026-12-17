# Decisions Log

Decisions already made by the owner. Agents follow these and do not reopen them unless asked. Newest first. To change one, the owner adds a new entry that replaces it.

## 2026-12-17: Project setup

- **Who builds:** AI agents (mainly Antigravity) build; the owner reviews every PR as code-review practice. Agent prompts are kept outside the repo.
- **Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS 4, created with `create-next-app` recommended defaults.
- **Static export, no server.** `output: 'export'`. Next.js does not support `cacheComponents` with a static export (build error: "`cacheComponents` is not yet supported with `output: 'export'`"), so `cacheComponents` and `partialPrefetching` are turned off (PLAN Task 01).
- **Hosting: Cloudflare Pages, not Vercel.** Vercel's free Hobby plan is for non-commercial personal use only; a site that sells a book is commercial. Cloudflare Pages' free plan has no such limit.
- **Public repo.** Portfolio piece. Nothing secret lives here.
- **Launch order:** Amazon paperback first. Etsy and Teachers Pay Teachers come later, so the site does not link to them yet.
- **Bonus addresses are fixed:** `/bonus` and `/bonus-es`, because they are printed on the paperback's back page (decided in the book repo, 2026-12-17).
- **Phase 1 is a "coming soon" page** so the domain printed in the book shows something real before launch.
