'use client'
import React, { useState, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { usePlan, startCheckout } from '../components/usePlan'
import { supabase } from '../../lib/supabase'
// Nav is rendered by root layout — do not import here

const COMPARISON = [
  { feature: 'Craft lessons',         free: '10 Start Here lessons',  pro: 'Every lesson'             },
  { feature: 'Story frameworks',      free: "Hero's Journey + Save the Cat", pro: 'Every framework'    },
  { feature: 'Active projects',       free: '1',                       pro: 'Unlimited'                },
  { feature: 'Characters per project',free: 'Up to 4',                 pro: 'Unlimited'                },
  { feature: 'Scenes per project',    free: 'Up to 8',                 pro: 'Unlimited'                },
  { feature: 'Saved ideas',           free: 'Up to 5',                 pro: 'Unlimited'                },
  { feature: 'Overview tab',          free: true,                      pro: true                       },
  { feature: 'Characters tab',        free: true,                      pro: true                       },
  { feature: 'Scenes tab',            free: true,                      pro: true                       },
  { feature: 'Plot Holes tab',        free: false,                     pro: true                       },
  { feature: 'Timeline view',         free: false,                     pro: true                       },
  { feature: 'Themes Map canvas',     free: false,                     pro: true                       },
  { feature: 'Story Map canvas',      free: false,                     pro: true                       },
  { feature: 'Export or delete your data', free: true,                pro: true                       },
  { feature: 'Your data stays yours', free: true,                      pro: true                       },
]

export default function PricingPage() {
  return (
    <Suspense>
      <Pricing />
    </Suspense>
  )
}

function Pricing() {
  const params = useSearchParams()
  const [annual, setAnnual] = useState(params.get('checkout') !== 'monthly')
  const { status, plan, profile } = usePlan()
  const [busy, setBusy] = useState(false)
  const [checkoutError, setCheckoutError] = useState(null)
  const upgraded = params.get('upgraded') === '1'
  const isPaidPro = !!profile && profile.plan && profile.plan !== 'free'

  async function handleGetPro() {
    setBusy(true); setCheckoutError(null)
    const err = await startCheckout(annual ? 'annual' : 'monthly')
    if (err) { setCheckoutError(err); setBusy(false) }
  }

  async function openPortal() {
    setBusy(true); setCheckoutError(null)
    const { data: { session } } = await supabase.auth.getSession()
    const res = await fetch('/api/stripe/portal', { method: 'POST', headers: { Authorization: `Bearer ${session?.access_token || ''}` } })
    const json = await res.json().catch(() => ({}))
    if (json.url) { window.location.href = json.url; return }
    setCheckoutError(json.error || 'Billing portal is not available right now.')
    setBusy(false)
  }
  const monthlyPrice = 4.99
  const annualMonthly = 2.50
  const annualTotal = 30

  return (
    <>
      <div style={{ background: 'var(--off-white)', minHeight: '100vh', paddingBottom: '80px' }}>

        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '72px 24px 48px', textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: '700', color: 'var(--text-dark)', lineHeight: '1.15', marginBottom: '16px' }}>
            Free to start.<br />Pro when you are ready.
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '18px', color: 'var(--text-mid)', lineHeight: '1.7', maxWidth: '480px', margin: '0 auto 36px' }}>
            The beginner lessons and one full project are free for good. Pro opens up the rest.
          </p>
          {upgraded && (
            <p role="status" style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', color: 'var(--green)', background: 'var(--green-pale)', border: '1px solid var(--green-border)', borderRadius: '10px', padding: '12px 16px', margin: '0 auto 24px', maxWidth: '480px' }}>
              Payment received. Pro switches on as soon as Stripe confirms it, usually within a few seconds. A receipt is on its way to your email.
            </p>
          )}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', background: 'var(--white)', border: '1px solid var(--border)', borderRadius: '40px', padding: '6px 8px' }}>
            <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)} style={{ minHeight: '44px', padding: '7px 20px', borderRadius: '30px', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: '600', fontSize: '13px', background: !annual ? 'var(--green)' : 'transparent', color: !annual ? '#fff' : 'var(--text-mid)', transition: 'all 0.15s' }}>
              Monthly
            </button>
            <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)} style={{ minHeight: '44px', padding: '7px 20px', borderRadius: '30px', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: '600', fontSize: '13px', background: annual ? 'var(--green)' : 'transparent', color: annual ? '#fff' : 'var(--text-mid)', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Annual
              <span style={{ fontSize: '12px', fontWeight: '700', background: annual ? 'rgba(255,255,255,0.25)' : 'var(--green-pale)', color: annual ? '#fff' : 'var(--green)', padding: '2px 8px', borderRadius: '10px' }}>Save 50%</span>
            </button>
          </div>
        </div>

        <div style={{ maxWidth: '820px', margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>

          <div style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '32px', boxShadow: 'var(--shadow-md), inset 0 1px 0 rgba(255,255,255,0.9)', transition: 'box-shadow 0.28s var(--ease-out), border-color 0.22s ease' }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-soft)', marginBottom: '8px' }}>Free</p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', marginBottom: '6px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '44px', fontWeight: '700', color: 'var(--text-dark)', lineHeight: 1 }}>$0</span>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'var(--text-soft)', paddingBottom: '6px' }}>forever</span>
            </div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'var(--text-mid)', marginBottom: '28px', lineHeight: '1.5' }}>Enough to know if Eve is right for you.</p>
            <Link href="/auth?signup=true" style={{ textDecoration: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '46px', marginBottom: '28px', width: '100%', padding: '12px', borderRadius: '8px', border: '1.5px solid var(--border)', background: 'transparent', fontFamily: 'var(--font-sans)', fontWeight: '700', fontSize: '14px', color: 'var(--text-dark)', cursor: 'pointer' }}>Start free</Link>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['10 Start Here lessons', "Hero's Journey + Save the Cat", '1 story project', 'Characters and Scenes tabs', 'Up to 8 scenes, 4 characters', 'No credit card required'].map(f => (
                <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: '2px' }}><circle cx="8" cy="8" r="7" fill="var(--green-pale)" stroke="var(--green-border)" strokeWidth="1"/><path d="M5 8l2 2 4-4" stroke="var(--green)" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'var(--text-mid)', lineHeight: '1.5' }}>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-dark" style={{ background: 'var(--grad-ink)', border: '1.5px solid var(--green)', borderRadius: '16px', padding: '32px', position: 'relative', overflow: 'hidden', boxShadow: 'var(--shadow-green), inset 0 1px 0 rgba(255,255,255,0.12)' }}>
            <div style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(255,255,255,0.2)', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '20px' }}>Most popular</div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', marginBottom: '8px' }}>Pro</p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', marginBottom: '6px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '44px', fontWeight: '700', color: '#fff', lineHeight: 1 }}>${(annual ? annualMonthly : monthlyPrice).toFixed(2)}</span>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'rgba(255,255,255,0.65)', paddingBottom: '6px' }}>/ month</span>
            </div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginBottom: '4px' }}>{annual ? `Billed $${annualTotal}/year` : 'Billed monthly'}</p>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'rgba(255,255,255,0.8)', marginBottom: '28px', lineHeight: '1.5' }}>The whole library and every workspace tool.</p>
            {isPaidPro ? (
              <button type="button" onClick={openPortal} disabled={busy} style={{ width: '100%', padding: '13px', borderRadius: '8px', border: 'none', background: '#fff', fontFamily: 'var(--font-sans)', fontWeight: '700', fontSize: '14px', color: 'var(--green)', cursor: 'pointer' , minHeight: '46px', marginBottom: '12px' }}>{busy ? 'Opening…' : 'Manage billing'}</button>
            ) : (
              <button type="button" onClick={handleGetPro} disabled={busy || status === 'loading'} style={{ width: '100%', padding: '13px', borderRadius: '8px', border: 'none', background: '#fff', fontFamily: 'var(--font-sans)', fontWeight: '700', fontSize: '14px', color: 'var(--green)', cursor: 'pointer' , minHeight: '46px', marginBottom: '12px' }}>
                {busy ? 'Opening checkout…' : status === 'guest' ? 'Create account and get Pro' : 'Get Pro'}
              </button>
            )}
            {checkoutError && <p role="alert" style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: '#fff', background: 'rgba(160,30,30,0.55)', borderRadius: '6px', padding: '8px 10px', marginBottom: '12px' }}>{checkoutError}</p>}
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', color: 'rgba(255,255,255,0.85)', lineHeight: '1.6', marginBottom: '28px' }}>
              {annual
                ? `Eve Pro is $${annualTotal} per year, charged when you subscribe and automatically every year until you cancel.`
                : `Eve Pro is $${monthlyPrice.toFixed(2)} per month, charged when you subscribe and automatically every month until you cancel.`}
              {' '}Cancel anytime from Profile → Manage billing. By subscribing you agree to the{' '}
              <Link href="/terms" style={{ color: '#fff' }}>Terms</Link>, <Link href="/refunds" style={{ color: '#fff' }}>Refund Policy</Link> and{' '}
              <Link href="/privacy" style={{ color: '#fff' }}>Privacy Policy</Link>. Payments are processed by Stripe.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Every lesson in the library', 'Every story framework', 'Unlimited projects', 'Plot Holes, Timeline, Themes Map', 'Story Map canvas', 'Unlimited scenes and characters', 'Cancel anytime'].map(f => (
                <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: '2px' }}><circle cx="8" cy="8" r="7" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/><path d="M5 8l2 2 4-4" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'rgba(255,255,255,0.9)', lineHeight: '1.5' }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ maxWidth: '820px', margin: '64px auto 0', padding: '0 24px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: '700', color: 'var(--text-dark)', marginBottom: '24px', textAlign: 'center' }}>Full comparison</h2>
          <div style={{ background: 'var(--white)', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-sm), inset 0 1px 0 rgba(255,255,255,0.9)' }}>
            <div className="cmp-row" style={{ display: 'grid', gridTemplateColumns: '1fr 120px 120px', borderBottom: '2px solid var(--border)' }}>
              <div style={{ padding: '14px 20px' }} />
              <div style={{ padding: '14px 20px', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-soft)' }}>Free</div>
              <div style={{ padding: '14px 20px', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--green)', fontWeight: '700' }}>Pro</div>
            </div>
            {COMPARISON.map((row, i) => (
              <div key={row.feature} className="cmp-row" style={{ display: 'grid', gridTemplateColumns: '1fr 120px 120px', borderBottom: i < COMPARISON.length - 1 ? '1px solid var(--border)' : 'none', background: i % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.015)' }}>
                <div style={{ padding: '13px 20px', fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'var(--text-dark)' }}>{row.feature}</div>
                <div style={{ padding: '13px 20px', textAlign: 'center' }}>
                  {row.free === true ? <svg width="16" height="16" viewBox="0 0 16 16" style={{ margin: '0 auto', display: 'block' }}><path d="M3 8l3.5 3.5L13 5" stroke="var(--green)" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
                  : row.free === false ? <svg width="16" height="16" viewBox="0 0 16 16" style={{ margin: '0 auto', display: 'block', opacity: 0.2 }}><path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="var(--text-dark)" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  : <span style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'var(--text-mid)' }}>{row.free}</span>}
                </div>
                <div style={{ padding: '13px 20px', textAlign: 'center' }}>
                  {row.pro === true ? <svg width="16" height="16" viewBox="0 0 16 16" style={{ margin: '0 auto', display: 'block' }}><path d="M3 8l3.5 3.5L13 5" stroke="var(--green)" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
                  : row.pro === false ? <svg width="16" height="16" viewBox="0 0 16 16" style={{ margin: '0 auto', display: 'block', opacity: 0.2 }}><path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="var(--text-dark)" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  : <span style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'var(--green)', fontWeight: '600' }}>{row.pro}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ maxWidth: '820px', margin: '48px auto 0', padding: '0 24px' }}>
          <div style={{ background: 'var(--green-pale)', border: '1px solid var(--green-border)', borderRadius: '12px', padding: '28px 32px', display: 'flex', gap: '20px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '240px' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: '700', color: 'var(--text-dark)', marginBottom: '6px' }}>Your work stays private.</p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'var(--text-mid)', lineHeight: '1.7', margin: 0 }}>
                Free or Pro, your projects are visible only to you. We don&apos;t sell your writing or use it to train anything, and you can export or delete all of it from your Profile page.
              </p>
            </div>
            <Link href="/auth?signup=true" style={{ textDecoration: 'none', alignSelf: 'center', display: 'inline-flex', alignItems: 'center', minHeight: '44px', background: 'var(--green)', color: '#fff', fontFamily: 'var(--font-sans)', fontWeight: '700', fontSize: '14px', padding: '12px 28px', borderRadius: '8px', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>Start free</Link>
          </div>
        </div>

        <div style={{ maxWidth: '620px', margin: '64px auto 0', padding: '0 24px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: '700', color: 'var(--text-dark)', marginBottom: '28px', textAlign: 'center' }}>Questions</h2>
          {[
            { q: 'Do I need a credit card to start?', a: 'No. Free accounts require nothing but an email address.' },
            { q: 'Can I cancel Pro anytime?', a: 'Yes. Cancel from your profile page and you keep Pro access until the end of your billing period.' },
            { q: 'What happens to my projects if I cancel?', a: 'Your projects stay in your account. On the free plan you can still view them but will need to upgrade to access the Pro workspace tabs.' },
            { q: 'Will prices go up?', a: 'Possibly. If they do, existing subscribers keep their current rate.' },
            { q: 'Is there a student discount?', a: 'Not yet — but at $2.50 a month on annual billing ($30 a year), it is already priced with students in mind.' },
          ].map((item, i) => (
            <div key={i} style={{ borderTop: '1px solid var(--border)', padding: '20px 0' }}>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '6px' }}>{item.q}</p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'var(--text-mid)', lineHeight: '1.7', margin: 0 }}>{item.a}</p>
            </div>
          ))}
        </div>

      </div>
    </>
  )
}
