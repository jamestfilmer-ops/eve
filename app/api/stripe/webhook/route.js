import { createClient } from '@supabase/supabase-js'
import Stripe from 'stripe'



// Map Stripe price IDs to plan names
function getPlanFromPriceId(priceId) {
  const map = {
    [process.env.STRIPE_PRICE_STUDIO_MONTHLY]: 'studio',
    [process.env.STRIPE_PRICE_STUDIO_ANNUAL]:  'studio',
    [process.env.STRIPE_PRICE_PRO_MONTHLY]:    'pro',
    [process.env.STRIPE_PRICE_PRO_ANNUAL]:     'pro',
  }
  return map[priceId] || 'free'
}

export async function POST(req) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')

  let event
  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret)
  } catch (err) {
    console.error('Webhook signature failed:', err.message)
    return new Response(`Webhook Error: ${err.message}`, { status: 400 })
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )

  try {
    switch (event.type) {
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const sub = event.data.object
        const userId = sub.metadata?.supabase_user_id
        if (!userId) break

        const item = sub.items?.data?.[0]
        const priceId = item?.price?.id
        const plan = getPlanFromPriceId(priceId)
        const status = sub.status // active, trialing, past_due, unpaid, canceled, incomplete

        // Stripe API 2025-03+ moved current_period_end onto the subscription item.
        // An invalid date here used to throw and 500 the webhook, so Pro never activated.
        const periodEnd = item?.current_period_end ?? sub.current_period_end
        const expires = Number.isFinite(periodEnd) ? new Date(periodEnd * 1000).toISOString() : null

        // past_due keeps Pro while Stripe retries the card (Smart Retries); unpaid/canceled ends it
        const keepsAccess = status === 'active' || status === 'trialing' || status === 'past_due'

        const { error } = await supabase
          .from('profiles')
          .update({
            plan: keepsAccess ? plan : 'free',
            stripe_customer_id: typeof sub.customer === 'string' ? sub.customer : sub.customer?.id,
            stripe_subscription_id: sub.id,
            stripe_subscription_status: status,
            plan_expires_at: expires,
          })
          .eq('id', userId)
        if (error) throw error
        break
      }

      case 'customer.subscription.deleted': {
        const sub = event.data.object
        const userId = sub.metadata?.supabase_user_id
        if (!userId) break

        await supabase
          .from('profiles')
          .update({
            plan: 'free',
            stripe_subscription_id: null,
            stripe_subscription_status: 'canceled',
            plan_expires_at: null,
          })
          .eq('id', userId)
        break
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object
        const customerId = invoice.customer
        const { data: profile } = await supabase
          .from('profiles')
          .select('id')
          .eq('stripe_customer_id', customerId)
          .single()
        if (profile) {
          await supabase
            .from('profiles')
            .update({ stripe_subscription_status: 'past_due' })
            .eq('id', profile.id)
        }
        break
      }

      case 'checkout.session.completed': {
        // Links the Stripe customer to the account as soon as checkout finishes.
        // The plan itself is set by customer.subscription.created/updated above.
        const cs = event.data.object
        const userId = cs.client_reference_id || cs.metadata?.supabase_user_id
        if (userId && cs.customer) {
          await supabase.from('profiles')
            .update({ stripe_customer_id: typeof cs.customer === 'string' ? cs.customer : cs.customer.id })
            .eq('id', userId)
        }
        break
      }

      default:
        // Unhandled event type — ignore
        break
    }
  } catch (err) {
    console.error('Webhook handler error:', err)
    return new Response('Internal error', { status: 500 })
  }

  return new Response('OK', { status: 200 })
}
