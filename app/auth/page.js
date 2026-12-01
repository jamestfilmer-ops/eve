'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { supabase } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

// Only allow same-site relative redirects (prevents open-redirects via ?next=)
function safeNext(raw, fallback) {
  if (!raw || typeof raw !== 'string') return fallback
  if (!raw.startsWith('/') || raw.startsWith('//')) return fallback
  return raw
}

const labelStyle = { fontSize: '13px', fontWeight: '600', color: 'var(--text-dark)', display: 'block', marginBottom: '5px' }

function AuthForm() {
  const params = useSearchParams()
  const next = params.get('next')
  const [isSignup, setIsSignup] = useState(params.get('signup') === 'true')
  const [form, setForm]     = useState({ email: '', password: '', name: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.email || !form.password) return
    setLoading(true)
    setError(null)
    try {
      if (isSignup) {
        const { error } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: {
            data: { full_name: form.name },
            emailRedirectTo: `${window.location.origin}/dashboard`,
          },
        })
        if (error) throw error
        // Supabase auto-confirms when email confirmation is off in project settings
        window.location.href = safeNext(next, '/welcome')
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: form.email,
          password: form.password,
        })
        if (error) throw error
        window.location.href = safeNext(next, '/dashboard')
      }
    } catch (err) {
      setError(err?.message || 'Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: 'var(--grad-lavender)', padding: '24px',
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '30px', fontWeight: '700', color: 'var(--green)' }}>Eve</span>
          </Link>
          <h1 style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-mid)', fontSize: '15px', fontWeight: '500', marginTop: '8px' }}>
            {isSignup ? 'Create your account' : 'Sign in to Eve'}
          </h1>
        </div>

        <div className="card" style={{ padding: '32px' }}>
          <div role="tablist" aria-label="Account" style={{ display: 'flex', background: 'var(--off-white)', borderRadius: '8px', padding: '4px', marginBottom: '24px' }}>
            {['Sign in', 'Create account'].map((label, i) => {
              const active = (i === 0 && !isSignup) || (i === 1 && isSignup)
              return (
                <button key={i} type="button" role="tab" aria-selected={active} onClick={() => { setIsSignup(i === 1); setError(null) }} style={{
                  flex: 1, minHeight: '40px', padding: '8px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-ui)', fontSize: '14px',
                  fontWeight: active ? '600' : '500',
                  background: active ? '#fff' : 'transparent',
                  color: active ? 'var(--green)' : 'var(--text-mid)',
                  boxShadow: active ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                }}>{label}</button>
              )
            })}
          </div>

          <form onSubmit={handleSubmit} noValidate={false} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {isSignup && (
              <div>
                <label htmlFor="auth-name" style={labelStyle}>Your name</label>
                <input id="auth-name" name="name" autoComplete="name" className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
            )}
            <div>
              <label htmlFor="auth-email" style={labelStyle}>Email</label>
              <input id="auth-email" name="email" className="input" type="email" required autoComplete="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '5px' }}>
                <label htmlFor="auth-password" style={{ ...labelStyle, marginBottom: 0 }}>Password</label>
                {!isSignup && (
                  <Link href="/auth/forgot-password" style={{ fontSize: '13px', color: 'var(--green)', fontWeight: '500' }}>
                    Forgot password?
                  </Link>
                )}
              </div>
              <input id="auth-password" name="password" className="input" type="password" required minLength={isSignup ? 8 : undefined}
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
              {isSignup && <p style={{ fontSize: '13px', color: 'var(--text-soft)', marginTop: '6px' }}>At least 8 characters.</p>}
            </div>

            {error && (
              <p role="alert" style={{ fontSize: '14px', color: '#8A1C1C', background: '#FBEAEA', border: '1px solid #F0C9C9', borderRadius: '8px', padding: '10px 12px', margin: 0 }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={loading || !form.email || !form.password}
              style={{ width: '100%', justifyContent: 'center', minHeight: '46px', fontSize: '15px', marginTop: '4px', opacity: (!form.email || !form.password) ? 0.5 : 1 }}
            >
              {loading ? 'One moment…' : isSignup ? 'Create account' : 'Sign in'}
            </button>

            {isSignup && (
              <p style={{ fontSize: '13px', color: 'var(--text-mid)', lineHeight: 1.6, margin: 0 }}>
                By creating an account you agree to the <Link href="/terms" style={{ color: 'var(--green)' }}>Terms of Service</Link> and
                acknowledge the <Link href="/privacy" style={{ color: 'var(--green)' }}>Privacy Policy</Link>.
              </p>
            )}
          </form>
        </div>

        <p style={{ textAlign: 'center', fontSize: '14px', color: 'var(--text-mid)', marginTop: '20px' }}>
          {isSignup ? 'Already have an account? ' : "Don't have an account? "}
          <button type="button" onClick={() => { setIsSignup(!isSignup); setError(null) }} style={{ background: 'none', border: 'none', color: 'var(--green)', cursor: 'pointer', fontWeight: '600', fontSize: '14px', minHeight: '44px' }}>
            {isSignup ? 'Sign in' : 'Create one'}
          </button>
        </p>

      </div>
    </div>
  )
}

export default function Auth() {
  return (
    <Suspense>
      <AuthForm />
    </Suspense>
  )
}
