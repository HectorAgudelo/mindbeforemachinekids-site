# mindbeforemachinekids.com

Website for **Mind Before Machine**, screen-free activity books that help kids ages 8–12 think first, then check.

- What the site is and how it looks: `docs/SITE_SPEC.md`
- Rules for AI agents working here: `AGENTS.md`
- Task list: `PLAN.md`
- How the owner reviews PRs: `docs/REVIEW_CHECKLIST.md`

## Run it

Needs Node.js (version in `.nvmrc`).

```bash
npm ci                 # install
npm run dev            # local site at http://localhost:3000
npm run lint           # code checks
npm run typecheck      # TypeScript checks
npm run build          # builds the static site into out/
```

Once per clone, block pushes to `main`:

```bash
git config core.hooksPath .githooks
```
