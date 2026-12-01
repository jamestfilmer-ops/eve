// ─── Legal constants — change these in ONE place ──────────────────────────────
// Placeholder legal text to launch with. It is not legal advice and has not been
// reviewed by a lawyer. Replace with counsel-reviewed text before scaling.
// CONFIRM every value marked ⚠️ before production.

export const LEGAL = {
  product:      'Eve',
  operator:     'Isaac Lindell',                    // ⚠️ legal name or LLC; update if you form an entity
  operatorType: 'an individual doing business as Eve', // ⚠️ change to "a Tennessee limited liability company" if applicable
  location:     'Franklin, Tennessee, USA',
  email:        'isaacneedsacar@gmail.com',          // ⚠️ strongly recommend a domain address, e.g. support@yourdomain
  site:         'https://eve-screenwriting.vercel.app',
  governingLaw: 'Tennessee',                         // was Delaware; Tennessee matches where you operate
  venue:        'Williamson County, Tennessee',
  updated:      'December 1, 2026',
  minAge:       13,
  refundWindowDays: 7,                              // first payment, and each annual renewal
  priceChangeNoticeDays: 30,
  deletionDays: 30,
  prices: { monthly: '$4.99 per month', annual: '$30 per year' },
  // Every outside service that touches user data. Keep this list accurate.
  vendors: [
    { name: 'Vercel',   purpose: 'website hosting and request logs',                       link: 'https://vercel.com/legal/privacy-policy' },
    { name: 'Supabase', purpose: 'database, sign-in, and account emails',                  link: 'https://supabase.com/privacy' },
    { name: 'Stripe',   purpose: 'payments, subscriptions, receipts, and fraud prevention', link: 'https://stripe.com/privacy' },
  ],
}
