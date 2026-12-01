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
    async function load() {
      try {
        const { data: { session } } = await supabase.auth.getSession()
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
    load()
    const { data: sub } = supabase.auth.onAuthStateChange(() => load())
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
