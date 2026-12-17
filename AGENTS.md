# AGENTS.md — Master Instructions for AI Agents

Read this whole file before doing any work in this repository. It applies to every AI agent (Antigravity, Claude Code, GitHub Copilot, Gemini, or any other).

## 1. What this project is

The website for **Mind Before Machine**, a series of screen-free activity books for kids ages 8–12 (Spanish: **Mente antes que Máquina**). The site lives at **mindbeforemachinekids.com**.

The site speaks to **grown-ups** (parents, teachers, homeschool families), not kids. Its jobs:

1. Show the book and send people to Amazon.
2. Collect emails from grown-ups in exchange for a free printable bonus mission.

The owner (a human, "the owner") decides what gets built and reviews every pull request (PR). Agents do the building.

The books themselves are made in a separate private repo. Do not work in any other repository.

## 2. Files you must read before starting a task

Read in this order:

1. `AGENTS.md` (this file): rules for all work.
2. `docs/SITE_SPEC.md`: what the site is, its pages, its design and its content rules.
3. `docs/DECISIONS.md`: decisions already made. Do not reopen them unless asked.
4. `PLAN.md`: the numbered task list.
5. The Next.js guides in `node_modules/next/dist/docs/` for any Next.js feature you touch (see the Next.js blocks at the end of this file).

If something you need is not in these files, stop and ask the owner. Do not guess on product decisions, wording for parents, or anything legal (privacy, email consent).

## 3. How work is organized

- Work on **one PLAN.md task at a time**, in order, unless the owner says otherwise.
- Each task = **one branch + one small PR**. Branch name: `task-<nn>-<short-name>`, for example `task-02-coming-soon-page`.
- A PR should be small enough for the owner to review in about **15 minutes**. If a task grows bigger, split it and say so in the PR.
- **Never commit or push directly to `main`.** Always work on a task branch and open a PR. Enable the hook once per clone: `git config core.hooksPath .githooks` (it blocks pushes to `main`).
- The CI check (GitHub Actions) must be green before you ask for review. If it is red, fix it first.
- When you finish a task, mark it in PLAN.md (`- [x]`) inside the same PR.
- Tasks marked **HUMAN GATE** stop for the owner. Do not start the next task until the owner approves.
- Tasks marked **(owner)** are done by the owner, not by agents.

## 4. Code rules

The owner reviews every PR to practice code review. Write code a reviewer can read quickly.

- **Stack:** Next.js (App Router, in `app/`), React, TypeScript, Tailwind CSS. Versions are in `package.json`. Do not upgrade major versions unless the task says so.
- **Static site only.** The site is built with `output: 'export'` into plain files in `out/` and hosted on Cloudflare Pages. No server code: no API routes, no server actions, no middleware, no database. Anything that needs a server (the email signup) uses an outside email tool's embed form.
- **Readable over clever.** Small components with clear names. No abstractions "for later." No one-line tricks.
- **Components:** one component per file in `components/` when it is reused or longer than about 40 lines. Page files in `app/` stay short.
- **Text lives in one place.** All words shown on the site (headings, sentences, button labels, links, page titles) live in `content/site.ts` (English) and `content/site.es.ts` (Spanish, once needed). Components read from there. No sentences hard-coded in components.
- **Styling:** Tailwind classes only. Brand colors and the font are theme tokens in `app/globals.css` (see SITE_SPEC section 4). Never use raw hex colors in components.
- **Mobile first.** Write classes for a phone screen first, then add `md:` and `lg:` for wider screens.
- **Accessibility:** every image has a real `alt` text (or `alt=""` if it is only decoration), one `<h1>` per page, headings in order, links and buttons with clear text, color contrast that passes WCAG AA.
- **Comments:** explain _why_, not _what_.
- **Checks before every PR:** `npm run lint`, `npm run typecheck` and `npm run build` must all pass.
- **Dependencies:** keep them few. Any new dependency: explain why in the PR and wait for approval.
- **Never commit:** `out/`, `.next/`, secrets, API keys, `.env` files. Email-tool form IDs are public (they appear in the page anyway), but never commit a private API key.

## 5. Content rules (short version; full rules in SITE_SPEC.md section 5)

- **For grown-ups only.** Never ask kids to sign up or give any personal information. The email form says it is for grown-ups.
- **Honest claims only.** The books "build thinking skills." Never claim they cure, treat or prevent anything.
- **Facts need sources.** Any fact on the site (for example about kids and AI) needs a reliable source, recorded in the PR. Never invent a fact, a quote, a review or a testimonial.
- **No reviews or testimonials** until the owner provides real ones.
- **No real AI product or company names.** Say "AI" or "a chatbot."
- **No photos of kids.**
- **No prices** on the site (prices change on Amazon).
- **AI use is disclosed.** Say in the PR which text was drafted with AI.

## 6. Things agents must NOT do

- Do not deploy, publish, or change DNS or Cloudflare settings. The owner does that.
- Do not create accounts, buy anything, or sign up for services (including email tools).
- Do not change `AGENTS.md`, `docs/SITE_SPEC.md` or `docs/DECISIONS.md` unless the task is to change them.
- Do not merge your own PRs. The owner merges.
- Do not rewrite git history on shared branches.

## 7. Pull request description (use .github/pull_request_template.md)

Every PR says:

1. Which task.
2. What changed, in plain words.
3. How to check it: commands, which page addresses to open, what to look for on a phone-size screen.
4. **Screenshots** of every changed page at phone width (390px) and desktop width (1280px).
5. Text drafted with AI (yes/no, which strings).
6. Anything you were unsure about.

## 8. Definition of done (every task)

- `npm run lint`, `npm run typecheck` and `npm run build` pass, and CI is green.
- The pages look right at phone and desktop width (screenshots in the PR).
- PLAN.md is updated.
- The PR description is complete.

## 9. When you are stuck or unsure

Stop and ask in the PR. Say what you tried, what is unclear, and what options you see. A short question is better than a wrong guess.

---

The blocks below are written by Next.js itself (`next dev` re-adds them). Keep them as they are. For this project, the rules above win if they ever conflict.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
