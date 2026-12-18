# PLAN — mindbeforemachinekids.com

Work top to bottom, one task per branch and PR (see AGENTS.md section 3). Tasks marked **HUMAN GATE** stop until the owner approves. Tasks marked **(owner)** are done by the owner.

## Phase 0: Setup

- [x] **Task 00 (owner): Repo setup.** Repo created with `create-next-app` (recommended defaults) and pushed. Agent rules, spec, plan, PR template, CI and the main-branch hook added.
- [x] **Task 00b (owner): Remove starter files.** Deleted the create-next-app leftovers: `public/` demo SVGs, `app/favicon.ico` (Next.js logo), the demo home page, Geist fonts, starter colors and dark mode, the starter README. `app/page.tsx` is a one-line placeholder.

## Phase 1: Coming-soon page (domain shows something real)

- [x] **Task 01: Static-site groundwork.** In `next.config.ts`: add `output: 'export'` and `images: { unoptimized: true }`; turn off `cacheComponents` and `partialPrefetching` (they block static export; see DECISIONS.md). (The starter files are already gone, Task 00b.) In `app/layout.tsx`: add Lexend (`next/font/google`) and read the site `title` and `description` from a new `content/site.ts`. In `app/globals.css`: add the brand color tokens from SITE_SPEC section 4 with Tailwind's `@theme`. Add a `typecheck` script to `package.json` that runs `next typegen && tsc --noEmit` (Next.js generates types like `LayoutProps` itself; plain `tsc` fails on a fresh clone without them) and add it to the README's command list. `app/page.tsx` stays a plain placeholder, reading its heading from `content/site.ts`. `npm run build` must create `out/index.html`.
- [x] **Task 02: Coming-soon home page.** Build `/` per SITE_SPEC section 2 (Phase 1 version): cover, title, one or two sentences for parents, "Coming soon to Amazon", footer. All words in `content/site.ts`. Mobile first; screenshots at 390px and 1280px in the PR. **HUMAN GATE: owner approves the look and the wording.**
- [ ] **Task 03 (owner): Go live.** Create the Cloudflare Pages project from this repo (build command `npm run build`, output folder `out`), connect mindbeforemachinekids.com (and `www`), and check the live site on a phone.

## Phase 2: Email signup and bonus pages (must be live before the paperback ships)

- [ ] **Task 04 (owner): Pick the email tool.** Choose a tool with a free plan, create the account with the brand email, make one signup form for English and one for Spanish, set up the automatic email that sends the bonus PDF, and put the form embed details in an issue for the agent. **HUMAN GATE.**
- [ ] **Task 05: Privacy page.** `/privacy` per SITE_SPEC section 2, naming the chosen email tool. Footer link to it. **HUMAN GATE: owner approves the wording.**
- [ ] **Task 06: `/bonus` page (English).** What the bonus is, the embedded form, the grown-ups line, link to `/privacy`. Test that a signup reaches the email tool (the owner confirms the email arrives).
- [ ] **Task 07: `/bonus-es` page (Spanish).** Same as Task 06 in Spanish; words in `content/site.es.ts`; `lang="es"` for that page. **HUMAN GATE: owner reviews all Spanish text.**
- [ ] **Task 08: Home page signup section and "Why this book".** Add the bonus signup call-to-action (linking to `/bonus`) and the "Why this book" section per SITE_SPEC section 2.

## Phase 3: Launch

- [ ] **Task 09: SEO basics.** Page titles and descriptions, Open Graph image from the cover, `sitemap.xml`, `robots.txt`, and a favicon (SITE_SPEC section 6).
- [ ] **Task 10: "Buy on Amazon" button and social links.** Replace "Coming soon" with the Amazon button (owner gives the link once the book is live). Add Instagram and Pinterest links. **HUMAN GATE: owner checks the Amazon link.**
