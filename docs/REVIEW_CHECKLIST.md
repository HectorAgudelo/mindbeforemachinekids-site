# Review Checklist (for the owner)

How to review an agent's PR in about 15 minutes. Go top to bottom. Leave a comment for every "no".

## 1. Read before you look at code (2 min)

- Read the PLAN.md task the PR says it does. Write down, in one line, what you expect to change.
- Read the PR description. Does it match your line? Is anything there that the task did not ask for?

## 2. Run it (3 min)

```bash
git fetch origin
git switch <branch-name>
npm ci
npm run dev
```

- Open the changed pages at `http://localhost:3000`.
- Check phone size in the browser's device view (390px wide), then desktop.
- Run `npm run build` once. It must finish with no errors.

## 3. Read the diff (8 min)

Ask these questions on the "Files changed" tab:

- **Scope:** does every changed file belong to this task? Extra files = ask why.
- **Rules (AGENTS.md section 4):** words in `content/site.ts`, not in components? Only theme color names, no raw hex? No server code (API routes, server actions)? No new dependency without a reason?
- **Names:** can you tell what each component, prop and variable is from its name?
- **Size:** is any file or component doing two jobs? Could you explain each function in one sentence?
- **React:** props typed? `key` on every list item? No `useEffect` or `"use client"` without a clear reason (a static page rarely needs them)?
- **Tailwind:** written for phones first, then `md:`/`lg:`? Any class repeated many times that should be a small component?
- **Accessibility:** real `alt` text, one `<h1>`, headings in order, readable contrast?
- **Content (SITE_SPEC section 5):** every claim true about the book? No prices, fake reviews, kid photos or AI product names?

## 4. Decide (2 min)

- **Approve and merge** if everything above is a yes.
- **Request changes** with clear comments: say what is wrong, why, and what you expect instead. One comment per problem.
- Write down one thing you learned from this PR (a pattern, a Next.js feature, a mistake to watch for).
