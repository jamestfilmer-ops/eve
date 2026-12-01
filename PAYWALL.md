# Paywall, test accounts, and Stripe — how it works

Branch: `preview/steel-indigo-paywall`. Nothing here changes what real users see until **Launch day** below.

## The switch
| Account state | What they get |
|---|---|
| `profiles.paywall_enforced = false` (every real account today) | Everything, as now |
| `paywall_enforced = true`, `plan = 'free'` | Free limits (below) |
| `plan = 'pro'` (set by the Stripe webhook) | Everything |
| `role = 'admin'` | Everything, always; shows an **Admin** badge |
| Signed-out visitor, or a profile that can't be read (e.g. migration not run yet) | Everything, until `NEXT_PUBLIC_PAYWALL_LAUNCHED=true` |

Free limits, enforced twice (UI in `lib/planUtils.js`, database in `supabase/migrations/20261201_paywall_roles.sql`; change both together):
- 10 Start Here lessons (`FREE_SLUGS`); the rest show the Pro gate
- Frameworks: Save the Cat and Hero's Journey
- 1 project, 8 scenes and 4 characters per project, 5 saved ideas
- Workspace tabs Plot Holes, Timeline, Themes Map, Story Map, World are locked

## One-time setup (about 15 minutes)
1. **Run the migration.** Supabase → SQL Editor → paste `supabase/migrations/20261201_paywall_roles.sql` → Run. Safe to run twice.
   It also closes a hole: before it, any signed-in user could make themselves Pro from the browser console.
2. **Create the two accounts yourself** on the preview URL (Create account): e.g. `you+eve-admin@gmail.com` and `you+eve-free@gmail.com`. Use your own passwords.
3. **Promote them.** Edit the emails in the "TEST ACCOUNTS" block at the bottom of the migration, uncomment, run.
4. **Stripe test mode** (dashboard toggle "Test mode"):
   - Product "Eve Pro" with two prices: $4.99 monthly, $30 yearly. Copy both `price_…` IDs.
   - Developers → API keys → copy the **test** secret key (`sk_test_…`).
   - Developers → Webhooks → Add endpoint `https://<preview-url>/api/stripe/webhook`, events: `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_failed`. Copy the signing secret (`whsec_…`).
   - Settings → Billing → Customer portal: turn on "Cancel subscriptions" and "Update payment methods".
   - Settings → Customer emails: turn on successful-payment receipts and upcoming-renewal reminders (the Terms promise both).
5. **Vercel → Project → Settings → Environment Variables, scope: Preview only**:
   `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_PRO_MONTHLY`, `STRIPE_PRICE_PRO_ANNUAL`, and `SUPABASE_SERVICE_ROLE_KEY` if Preview doesn't have it yet. Redeploy the preview.
   Vercel preview URLs sit behind Vercel login; Stripe's webhook needs to reach it, so either turn on "Protection Bypass for Automation" or temporarily disable Deployment Protection for Preview.

## What to try
Signed in as **Test-FreeUser** (badge "Free · Upgrade"):
- `/learn` → Pro lessons show "Unlock with Pro"; opening one shows the gate after the first section.
- New project → only Save the Cat and Hero's Journey are selectable; a second project is refused.
- Add a 9th scene or 5th character → upgrade message. Beat auto-fill for Save the Cat (15 beats) is refused with an explanation.
- Plot Holes / Timeline / Themes Map / Story Map / World tabs are locked.
- `/pricing` → Get Pro → Stripe test checkout. Card `4242 4242 4242 4242`, any future date, any CVC. Back on `/pricing?upgraded=1`; refresh → badge says **Pro**, limits gone.
- Profile → Manage billing → cancel in the Stripe portal → at period end, back to Free (or use Stripe's test clock).
- Profile → Export my data → JSON download.

Signed in as **Test-Admin**: everything unlocked, "Admin" badge.

## Launch day (when Stripe goes live)
1. Live-mode prices, keys and webhook in **Production** env vars, plus `STRIPE_LIVE_ENABLED=true` (checkout refuses live keys without it).
2. `UPDATE public.profiles SET paywall_enforced = true;` and
   `ALTER TABLE public.profiles ALTER COLUMN paywall_enforced SET DEFAULT true;`
   (Decide first whether early users get grandfathered Pro instead: `UPDATE … SET plan = 'pro' WHERE created_at < '…'`.)
3. `NEXT_PUBLIC_PAYWALL_LAUNCHED=true` in Production, redeploy.
4. Fill in `lib/legal.js` (legal name or LLC, support email) and have a lawyer review /terms, /privacy, /refunds.

## Known gaps (not done on this branch)
- DevelopTab character seeding shows a generic error if the free character limit is hit.
- Stripe Tax is not configured; prices are tax-exclusive. Turn on Stripe Tax before live sales if you need to collect tax.
- `/learn/[slug]` lessons still use the site-wide title (pre-existing).
