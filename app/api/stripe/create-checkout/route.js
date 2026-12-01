import { createClient } from '@supabase/supabase-js'
import Stripe from 'stripe'

const PRICES = {
  studio_monthly: process.env.STRIPE_PRICE_STUDIO_MONTHLY,
  studio_annual:  process.env.STRIPE_PRICE_STUDIO_ANNUAL,
  pro_monthly:    process.env.STRIPE_PRICE_PRO_MONTHLY,
  pro_annual:     process.env.STRIPE_PRICE_PRO_ANNUAL,
}

async function getAuthUser(request) {
  const token = request.headers.get('authorization')?.split('Bearer ')[1]
  if (!token) return null
  const { data: { user } } = await createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ).auth.getUser(token)
  return user ?? null
}

// Test keys always work. Live keys only work once STRIPE_LIVE_ENABLED=true is set,
// so a live key sitting in Production can't take real money before launch day.
function checkoutAllowed() {
  const key = process.env.STRIPE_SECRET_KEY || ''
  if (!key) return false
  if (key.startsWith('sk_test_') || key.startsWith('rk_test_')) return true
  return process.env.STRIPE_LIVE_ENABLED === 'true'
}

export async function POST(req) {
  if (!checkoutAllowed()) {
    return Response.json({ error: 'Pro subscriptions open soon. Early accounts have everything unlocked in the meantime.' }, { status: 503 })
  }
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
  try {
    // ── Auth: derive userId from verified session, never from body ──
    const user = await getAuthUser(req)
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const userId = user.id
    const email  = user.email

    const { priceKey, billing } = await req.json()

    if (!priceKey) {
      return Response.json({ error: 'Missing priceKey' }, { status: 400 })
    }

    const priceId = PRICES[priceKey]
    if (!priceId) {
      return Response.json({ error: `Unknown price key: ${priceKey}` }, { status: 400 })
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    )

    const { data: profile } = await supabase
      .from('profiles')
      .select('stripe_customer_id')
      .eq('id', userId)
      .single()

    let customerId = profile?.stripe_customer_id

    if (!customerId) {
      const customer = await stripe.customers.create({
        email,
        metadata: { supabase_user_id: userId },
      })
      customerId = customer.id
      await supabase
        .from('profiles')
        .update({ stripe_customer_id: customerId })
        .eq('id', userId)
    }

    // Send people back to the deployment they came from (preview or production)
    const origin = req.headers.get('origin') || process.env.NEXT_PUBLIC_SITE_URL
    const annual = priceKey.endsWith('_annual')

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${origin}/pricing?upgraded=1`,
      cancel_url: `${origin}/pricing?checkout=${annual ? 'annual' : 'monthly'}`,
      allow_promotion_codes: true,
      client_reference_id: userId,
      metadata: { supabase_user_id: userId },
      subscription_data: {
        metadata: { supabase_user_id: userId },
      },
      // Auto-renewal disclosure shown next to Stripe's pay button
      custom_text: {
        submit: {
          message: `Eve Pro renews automatically every ${annual ? 'year' : 'month'} at this price until you cancel. Cancel anytime from Profile > Manage billing in Eve. See Eve's Terms and Refund Policy.`,
        },
      },
    })

    return Response.json({ url: session.url })
  } catch (err) {
    console.error('Stripe checkout error:', err)
    return Response.json({ error: err.message }, { status: 500 })
  }
}
