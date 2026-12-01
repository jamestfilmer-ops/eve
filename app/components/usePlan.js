'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { getPlan, planLabel, guestPlan } from '../../lib/planUtils'

// usePlan — who is signed in and what they're entitled to.
// status: 'loading' | 'guest' | 'ready'
// plan:   'free' | 'pro'   (guests: see guestPlan() in lib/planUtils)
export function usePlan() {
  const [state, setState] = useState({ status: 'loading', plan: guestPlan(), label: null, profile: null, user: null })

  useEffect(() => {
    let mounted = true

    // Takes the session as an argument. Never call supabase.auth.* inside an
    // onAuthStateChange callback: Supabase holds its auth lock while the callback
    // runs, so getSession()/getUser()/signOut() anywhere else on the page would
    // wait forever (this froze Projects, Ideas, Profile and Sign out on Dec 1, 2026).
    async function load(session) {
      try {
        if (!session) { if (mounted) setState({ status: 'guest', plan: guestPlan(), label: null, profile: null, user: null }); return }
        const { data: profile } = await supabase
          .from('profiles')
          .select('plan, role, paywall_enforced, stripe_customer_id, stripe_subscription_status')
          .eq('id', session.user.id)
          .single()
        if (!mounted) return
        setState({ status: 'ready', plan: getPlan(profile), label: planLabel(profile), profile, user: session.user })
      } catch {
        if (mounted) setState({ status: 'guest', plan: guestPlan(), label: null, profile: null, user: null })
      }
    }

    supabase.auth.getSession().then(({ data }) => load(data?.session ?? null))

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event !== 'SIGNED_IN' && event !== 'SIGNED_OUT' && event !== 'USER_UPDATED') return
      // Defer so the database query runs after Supabase releases its auth lock
      setTimeout(() => load(session), 0)
    })
    return () => { mounted = false; sub?.subscription?.unsubscribe?.() }
  }, [])

  return state
}

// Starts Stripe Checkout for the signed-in user. Returns an error string or redirects.
export async function startCheckout(billing) {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    window.location.href = `/auth?signup=true&next=${encodeURIComponent('/pricing?checkout=' + billing)}`
    return null
  }
  const res = await fetch('/api/stripe/create-checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
    body: JSON.stringify({ priceKey: billing === 'monthly' ? 'pro_monthly' : 'pro_annual' }),
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok || !json.url) return json.error || 'Checkout is not available right now.'
  window.location.href = json.url
  return null
}
