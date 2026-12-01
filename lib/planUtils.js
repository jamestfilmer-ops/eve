// ─── Plan utilities — single source of truth for free/paid logic ───────────────
// Pricing (keep in sync with /pricing): Pro is $4.99/month or $30/year.
//
// HOW THE PAYWALL IS SWITCHED ON (see PAYWALL.md):
//   profiles.paywall_enforced = false  → user gets every Pro feature (pre-launch grace;
//                                         this is every real account today)
//   profiles.paywall_enforced = true   → free/pro limits apply to that account
//   profiles.role = 'admin'            → always Pro, never limited
// The same limits are enforced in the database (supabase/migrations/20261201_paywall.sql),
// so the UI checks below are for a clear experience, not the security boundary.

export const FREE_SLUGS = [
  'what-is-a-story',
  'character-before-plot',
  'the-first-page',
  'how-to-start',
  'fear-and-writing',
  'want-vs-need',
  'finding-your-story',
  'vonnegut-craft',
  'what-a-scene-does',
  'structure-basics',
]

// Workspace tabs that require Pro
export const PRO_TABS = ['Plot Holes', 'Timeline', 'Themes Map', 'Story Map', 'World']

// Signed-out visitors. Until launch day they see everything (as on the live site today).
// Set NEXT_PUBLIC_PAYWALL_LAUNCHED=true in Vercel to gate guests too.
export const PAYWALL_LAUNCHED = process.env.NEXT_PUBLIC_PAYWALL_LAUNCHED === 'true'
export function guestPlan() {
  return PAYWALL_LAUNCHED ? 'free' : 'pro'
}

// Frameworks available on the free plan (slugs as stored in projects.framework)
export const FREE_FRAMEWORKS = ['save-the-cat', 'heros-journey']

// Free plan limits. Mirrored in the database trigger — change both together.
export const FREE_LIMITS = { projects: 1, scenes: 8, characters: 4, ideas: 5 }

// Check if a slug is free for all users
export function isFreelesson(slug) {
  return FREE_SLUGS.includes(slug)
}

// profile: a row from `profiles` with at least plan, role, paywall_enforced.
// Returns 'pro' or 'free'.
export function getPlan(profile) {
  // No readable profile (signed out, or the paywall migration hasn't run yet):
  // treat like a guest so nobody is locked out before launch.
  if (!profile) return guestPlan()
  if (profile.role === 'admin') return 'pro'
  if (!profile.paywall_enforced) return 'pro'
  return profile.plan && profile.plan !== 'free' ? 'pro' : 'free'
}

// Label for the account badge in the nav and profile.
export function planLabel(profile) {
  if (!profile) return null
  if (profile.role === 'admin') return 'Admin'
  return getPlan(profile) === 'pro' ? 'Pro' : 'Free'
}

// The database raises errors whose message starts with FREE_LIMIT:<thing>.
export function isLimitError(error) {
  return !!error && typeof error.message === 'string' && error.message.includes('FREE_LIMIT:')
}

export function limitMessage(error) {
  const msg = error?.message || ''
  if (msg.includes('FREE_LIMIT:projects'))   return `The free plan includes ${FREE_LIMITS.projects} story project. Upgrade to Pro for unlimited projects.`
  if (msg.includes('FREE_LIMIT:scenes'))     return `The free plan includes up to ${FREE_LIMITS.scenes} scenes per project. Upgrade to Pro for unlimited scenes.`
  if (msg.includes('FREE_LIMIT:characters')) return `The free plan includes up to ${FREE_LIMITS.characters} characters per project. Upgrade to Pro for unlimited characters.`
  if (msg.includes('FREE_LIMIT:ideas'))      return `The free plan saves up to ${FREE_LIMITS.ideas} ideas. Upgrade to Pro for unlimited ideas.`
  if (msg.includes('FREE_LIMIT:framework'))  return 'That framework is part of Pro. The free plan includes Save the Cat and Hero’s Journey.'
  return 'That is part of Eve Pro.'
}
