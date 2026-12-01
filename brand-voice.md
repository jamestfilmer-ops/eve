# Brand Voice — Eve

## The One-Line Brand Truth

**Eve turns a scene, a line of dialogue, or a feeling into a structured story — using frameworks from screenwriting masters, not shortcuts.**

## What Eve Is

A story organization and development workspace for writers. Users bring their ideas; Eve provides structure through proven frameworks (Save the Cat, Hero's Journey, Story Circle, Freeform). The platform tracks scenes, characters, plot holes, themes, and craft lessons.

It is not a writing tool. It is not an AI generator. It is a **thinking tool built for writers who believe structure serves the work — not the other way around.**

## Brand Personality

**Serious.** Eve treats writers as craftspeople. No gamification, no clapping animations, no empty encouragement. The work is the point.

**Literary and nautical.** EB Garamond. Careful language. The voice reads like a good editor — direct, knowing, occasionally dry. The visual feeling: a ship's log written by someone who reads well.

**Anti-AI.** This is a feature, not a disclaimer. Eve contains zero AI. It never writes a word for you. Writers who are tired of being offered shortcuts will find this genuinely refreshing. Lead with it confidently.

**Calm and directional.** Like maritime charts — precise, purposeful, not decorative. The design says: you are heading somewhere.

**Credible without being academic.** We reference Blake Snyder, Joseph Campbell, Dan Harmon. We explain craft plainly. We don't hide behind jargon but we don't dumb it down.

## Voice in Practice

| Situation | Right tone | Wrong tone |
|-----------|-----------|------------|
| Homepage headline | "Every story starts somewhere small." | "Welcome to your creative journey!" |
| Empty state | "No projects yet. Start with whatever you have." | "It looks like you haven't created anything yet!" |
| Error message | "Something went wrong. Try again." | "Oops! We had a little hiccup 😅" |
| Lesson title | "Nobody talks to have a conversation" | "How to Write Great Dialogue!" |
| CTA | "Start your first story" | "Sign up for free today!" |
| Tip box | "Your midpoint is the spine of the story." | "Great work so far! Keep it up!" |

## What We Never Do

- Use exclamation points in product copy (they cheapen it)
- Use emojis anywhere in the UI (no exceptions)
- Use vague superlatives ("amazing," "incredible," "best")
- Sound like a startup trying to be everyone's friend
- Offer shortcuts, suggestions, or AI-generated anything
- Apologize for expecting craft from the writer

## Design Language

**Palette — Steel & Indigo Ink (adopted Dec 2026; replaces the earlier "Nautical" spec and the forest-green build)**

Variable names in `app/globals.css` still say `--green*` so nothing broke during the switch; the values are the ones below.

| Token | Hex | Use |
|---|---|---|
| `--green` (indigo ink) | `#2A2760` | Primary buttons, headings accent, focus ring |
| `--green-mid` (steel blue) | `#3E5C7A` | Hover, secondary accent |
| `--green-light` (indigo-lavender) | `#5D57A8` | Links, small accents (6.19:1 on white) |
| `--green-pale` (lavender wash) | `#EEEBF8` | Tinted surfaces, selected states |
| `--green-border` (lavender border) | `#D3CDEE` | Tinted borders |
| `--lavender` | `#B9B2E0` | Text and marks on dark bands only (6.75:1 on ink) |
| `--text-dark` | `#1B1A33` | Body text, footer ground |
| `--text-mid` | `#47455F` | Secondary text (9.19:1) |
| `--text-soft` | `#646280` | Labels, captions (5.83:1 on white) |
| `--off-white` / `--paper` / `--warm-white` | `#F3F2F8` / `#F8F7FC` / `#FBFBFD` | Cool page grounds |
| `--border` | `#DEDCEA` | Card and input borders |

**Gradients (on purpose, not decoration everywhere):**
- `--grad-ink`: `135deg, #1B1A33 → #2A2760 → #3E5C7A`. Dark bands, the Pro pricing card, the plan badge.
- `--grad-lavender`: `180deg, #FBFBFD → #EEEBF8`. Auth and legal page grounds.
- Buttons stay solid. No rainbow or multi-hue gradients on controls.

**Typography (self-hosted from /public/fonts, SIL OFL):**
- Display: **Playfair Display**
- Body/UI: **DM Sans**
- Mono: **JetBrains Mono**, data labels only

**Border radius:** 9px buttons, 12px cards.

**The visual feeling:** ink on a steel-blue evening sky, lavender light at the edges. Calm, literary, precise.

## Framework System (Core Product Element)

| Framework | Author | Structure |
|-----------|--------|-----------|
| Save the Cat | Blake Snyder | 3 Acts / 15 Beats |
| Hero's Journey | Joseph Campbell | 3 Acts / 12 Stages |
| Story Circle | Dan Harmon | 1 Circle / 8 Steps |
| Freeform | Your instincts | No template |

## Audience

**Primary:** Fiction writers, screenwriters, novelists who are serious about craft. Likely 25–45. Use tools like Scrivener, read Save the Cat, argue about story structure.

**Secondary:** Writing teachers, MFA students, anyone who wants to think more clearly about story.

**Investor-facing:** Eve's "no AI" positioning is a deliberate counter-product in a market flooded with AI writing tools. Writers who reject AI slop are underserved, high-intent, willing to pay for something that respects their craft.
