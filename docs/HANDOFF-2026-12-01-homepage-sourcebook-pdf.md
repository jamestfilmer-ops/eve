# Handoff — 1 Dec 2026: homepage split, Sourcebook, PDF export, script links

MODE: Feature + Fix. Read this before touching any of the files below.

## What changed

### 1. Homepage (`app/page.js`) — full rewrite
- Two halves: **Learn** (`#learn`) and **Create** (`#create`), with a two-card jump strip under the hero.
- Removed: the "No AI. No templates. No hand-holding." badge, the hero stat row (119 / 17 / 87+ / 53+), the "Content depth" stat grid, the whole "No AI. Ever." section, the "How Eve works" four-principles section, and the 11-card frameworks grid (frameworks now live only on `/frameworks`). The `frameworks` constant is gone from this file.
- Kept: `PricingSection` (copy edited, no counts), workspace mockup in the hero, footer (Sourcebook link added under Guides).
- New CSS classes in `app/globals.css` (bottom of file): `.hp-split` (stacks at 860px), `.hp-link-grid` (1 col at 560px), `.sourcebook-row` (stacks at 560px).

### 2. PDF export — was broken in production
- Cause: `/api/export-pdf` wrote a Python script and ran `python3` + ReportLab. Vercel's Node runtime has neither, so every export returned 500.
- Fix: `lib/projectPdf.js`, a dependency-free PDF 1.4 writer (standard Type1 fonts, WinAnsi encoding, word wrap from AFM widths, page breaks, footer with page numbers). No npm packages added.
- `OverviewTab` in `app/projects/[id]/page.js` now builds the PDF in the browser from the data already loaded (project, scenes, characters, plot holes). No server round trip, no service-role key needed.
- `/api/export-pdf` kept (same auth checks) but now uses the same JS builder. Nothing calls it from the UI today.
- Characters export want / need / flaw / ghost / arc / notes (top-level column first, then `details` JSONB). Scenes export title, beat label, status, notes, grouped by act.
- Non-WinAnsi characters are reduced to ASCII where possible (ō → o) or shown as `?`. CJK text will not render; that would need an embedded font.

### 3. Famous scripts (`app/scripts/page.js`)
- Every Deadline PDF link was dead, ScreenplayDB no longer resolves, the Sony PDF is blocked, and several IMSDb pages (Godfather, Glengarry, Some Like It Hot, Manchester by the Sea) are empty shells.
- 48 of 53 entries now point to Script Slug pages (`https://www.scriptslug.com/script/<title>-<year>`), each checked on 1 Dec 2026 for a live PDF.
- Exceptions: Sunset Boulevard, Sideways, The Fugitive → IMSDb (checked, full text present); Glengarry Glen Ross → Cinephilia & Beyond article with the PDF; Manchester by the Sea → StudioBinder page.
- Some Like It Hot had no free full script anywhere reliable, so the entry was replaced with **The Apartment** (Wilder & Diamond, 1960), linked to Script Slug, lesson link Plant and payoff.
- ScreenplayDB removed from "Where to find scripts"; Script Slug added at the top.
- Metadata no longer says "Free & Legal". Script Slug and IMSDb are free to read, but they are not studio-licensed archives, so "legal" was an overclaim.

### 4. The Sourcebook (`/sourcebook`)
- Data: `lib/sourcebook.js` (`SOURCEBOOK` shelves → books, `amazonSearch()` helper). Page: `app/sourcebook/page.js` (server component, static).
- 37 entries from Isaac's list, grouped into 8 shelves. Links are Amazon **search** URLs, not product pages, so they don't break when editions change. No affiliate tag. If one is added, change `amazonSearch()` and the disclosure line at the bottom of the page.
- Added to Nav (Learn → Reference), sitemap, footer, homepage Learn grid, and /about.

### 5. Copy sweep
- "No AI" removed from: layout metadata, /about (hero, metadata, values), /pricing (table row, note box, Pro card), /learn header, /terms metadata, homepage, footer.
- /about previously claimed "Every word in the Craft Library was written by a human" and "the entire Craft Library is free forever". Both were false (lessons past the Start Here set are behind `PaywallBlur`). Rewritten.
- Hard counts removed from marketing copy (pricing, PaywallBlur, frameworks header, glossary metadata, dashboard, resources, scripts).
- "unlock" removed from UI microcopy (paywall prompts, CategoryList button, profile badge, checkout error).
- Left alone on purpose: Privacy and Terms body text and the consent banner, which promise we never train AI on user writing. Those are data-handling commitments, not marketing.

## Known follow-ups
- Lesson bodies (`app/learn/*`, `app/learn/[slug]/page.js`) were not rewritten in the new voice. They still contain some banned words (e.g. "navigate", "realm" in the Hero's Journey lesson). Do this lesson by lesson, not with find-and-replace.
- `/reading-list` still has a few Amazon `/dp/` links; spot-check them.
- The hero mockup shows on mobile despite a `display:none` rule at 767px; a later rule in globals.css wins. Pre-existing, not touched.
- Re-check Script Slug links every few months; their slugs are stable but titles do get pulled.
