# Site Spec — mindbeforemachinekids.com

What the site is and how it must look and read. Agents follow this. The owner changes it.

## 1. Who it is for

- **Grown-ups:** parents, teachers and homeschool families of kids ages 8–12.
- Most visitors arrive **on a phone**, from Instagram, Pinterest or the link printed in the book.
- Kids may see the site, but nothing on it asks a kid to do anything.

## 2. Pages

Built in phases (see PLAN.md). Addresses are final once printed or shared: never rename them.

### `/` Home (one page)

Phase 1, "coming soon" version:

1. The front cover (`public/book-01-cover-en.png`).
2. The book's title: "Mind Before Machine! Brain Teasers & Logic Puzzles for Kids Ages 8–12".
3. One or two sentences for parents on what the book is. Base it on this approved description: _"A screen-free puzzle and brain-teaser book that helps kids ages 8–12 build critical-thinking and fact-checking habits for a world with AI. No screen, app or AI tool is needed: every answer is printed inside."_
4. A short **"Coming soon to Amazon"** line. No buy button yet.
5. A simple footer: "© 2027 Mind Before Machine Kids", and (later) links to the privacy page and social accounts.

Later phases add, on the same page:

- **"Get a free bonus mission"** signup (links to `/bonus`).
- **Why this book:** the motto "Think first, then check", screen-free, ages 8–12, the five activity types (Spot the AI Mistake, Fact or Made-Up?, Beat the Robot, Teach the Robot, Ask a Better Question).
- **"Buy on Amazon"** button, once the book is live (the owner gives the link).
- Links to Instagram (@mindbeforemachinekids) and Pinterest.

### `/bonus` (English) and `/bonus-es` (Spanish)

**These addresses are printed on the back page of the paperback.** They must exist before the first copy ships and must keep working forever.

- One short page: what the bonus mission is, the email signup form (from the email tool), and a line that the form is for grown-ups.
- After signing up, the email tool sends the bonus mission PDF. The site never stores emails.
- `/bonus-es` is fully in Spanish (neutral Latin American Spanish, "ustedes" for parents, matching the book's back page).
- The bonus mission PDF itself is made in the book repo, not here.

### `/privacy`

Plain-language privacy note: what the email is used for (sending the bonus and news about the books), which email tool stores it, how to unsubscribe, that the signup is for grown-ups only and the site does not knowingly collect information from children. The owner approves the final wording.

## 3. Tech

- Next.js App Router + TypeScript + Tailwind CSS, **static export** (`output: 'export'`, files in `out/`).
- Hosted on **Cloudflare Pages** (free plan; allows commercial sites). The owner connects the repo and the domain.
- `next/image` needs `images: { unoptimized: true }` with static export. Size images sensibly instead (the cover is 1275 × 1650 px).
- Email signup: an outside email tool with a free plan (chosen by the owner, PLAN Task 04). The site only embeds its form.

## 4. Design

Match the **book's front cover**: dark navy background, bright yellow, sky blue and orange accents, rounded "pill" shapes, friendly and clean.

**Colors** (sampled from the cover). Put them in `app/globals.css` as Tailwind v4 theme tokens (`@theme`), and use only these names in components:

- `navy`: #14274e (page background)
- `navy-light`: #193468 (cards and panels on the navy background)
- `yellow`: #fbbf24 (main buttons, the series-name pill)
- `yellow-soft`: #fef08a (small highlights on navy, like "Ages 8–12 · Volume 1")
- `sky`: #0ea5e9 (secondary pills and links)
- `orange`: #f97316 (one accent, sparingly)
- `cream`: #fef9c3 (speech-bubble style boxes)
- `ice`: #eff6ff (light cards)
- `mist`: #d5e4f9 (body text on navy)
- White for headings on navy.

Check text contrast (WCAG AA) for every pair you use. Dark text goes on yellow, cream and ice; white or `mist` text goes on navy.

**Font:** Lexend (the book's font), loaded with `next/font/google` in `app/layout.tsx`. Headings bold (700–800). Body at least 16px on phones.

**Layout:** one column on phones. The cover sits near the top. On desktop, cover and text can sit side by side. Generous spacing. No animations beyond simple hover states.

## 5. Content rules

- Every sentence is written for grown-ups: short, plain, warm.
- **Only true claims about the book.** Describe only what is really inside Book 1. "Builds thinking skills", never "cures", "prevents" or "boosts IQ".
- **Facts need sources.** Any statistic or research claim needs a reliable source, listed in the PR. When in doubt, leave it out.
- **No fake social proof:** no invented reviews, quotes, ratings, "bestseller" claims or sales numbers.
- **No prices, no countdowns, no "limited time" offers.**
- **No real AI product or company names.** Say "AI" or "a chatbot."
- **No photos of kids.** Quibbit art comes only from the book's cover image or files the owner provides.
- **Email form:** labeled for grown-ups; says what they get and what emails follow; links to `/privacy`. No pre-checked boxes.
- **Spanish pages:** neutral Latin American Spanish, same meaning as the English, reviewed by the owner.

## 6. SEO basics

- Each page has its own `title` and `description` (from `content/site.ts`).
- Open Graph image (for link previews on social media) made from the cover.
- `sitemap.xml` and `robots.txt` (Next.js has built-in files for both).
- A favicon (the browser tab icon) made from Quibbit's face on the cover. Until then the site has none: the Next.js logo favicon was removed on purpose.
- `lang="en"` on the HTML element; the Spanish page sets its language too.
