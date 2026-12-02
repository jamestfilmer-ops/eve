'use client'
import React, { useEffect } from 'react'
import Link from 'next/link'

function PricingSection() {
  const [annual, setAnnual] = React.useState(true)

  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .stat-number')
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  const monthlyPrice  = 4.99
  const annualMonthly = 2.50
  const annualTotal   = 30

  return (
    <section id="pricing" style={{ background: 'var(--off-white)', padding: '80px 24px' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-soft)', marginBottom: '14px' }}>Pricing</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '700', color: 'var(--text-dark)', lineHeight: '1.15', marginBottom: '14px' }}>
            Free to start. Pro when you&apos;re ready.
          </h2>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '16px', color: 'var(--text-mid)', maxWidth: '380px', margin: '0 auto 24px', lineHeight: '1.7' }}>
            The beginner lessons and one project are free for good. Pay when you want the rest.
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'var(--white)', border: '1px solid var(--border)', borderRadius: '40px', padding: '5px 7px' }}>
            <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)} style={{ minHeight: '44px', padding: '6px 18px', borderRadius: '30px', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontWeight: '600', fontSize: '13px', background: !annual ? 'var(--green)' : 'transparent', color: !annual ? '#fff' : 'var(--text-mid)', transition: 'all 0.15s' }}>Monthly</button>
            <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)} style={{ minHeight: '44px', padding: '6px 18px', borderRadius: '30px', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontWeight: '600', fontSize: '13px', background: annual ? 'var(--green)' : 'transparent', color: annual ? '#fff' : 'var(--text-mid)', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: '7px' }}>
              Annual
              <span style={{ fontSize: '12px', fontWeight: '700', background: annual ? 'rgba(255,255,255,0.25)' : 'var(--green-pale)', color: annual ? '#fff' : 'var(--green)', padding: '2px 7px', borderRadius: '10px' }}>Save 50%</span>
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '24px' }}>
          <div style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow-md), inset 0 1px 0 rgba(255,255,255,0.9)', transition: 'box-shadow 0.28s var(--ease-out), border-color 0.22s ease' }}>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-soft)', marginBottom: '8px' }}>Free</p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', marginBottom: '6px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '44px', fontWeight: '700', color: 'var(--text-dark)', lineHeight: 1 }}>$0</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: '14px', color: 'var(--text-soft)', paddingBottom: '6px' }}>forever</span>
            </div>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '14px', color: 'var(--text-mid)', marginBottom: '22px', lineHeight: '1.5' }}>Enough to find out whether this helps.</p>
            <Link href="/auth?signup=true" style={{ textDecoration: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '46px', marginBottom: '22px', width: '100%', padding: '12px', borderRadius: '8px', border: '1.5px solid var(--border)', background: 'transparent', fontFamily: 'var(--font-ui)', fontWeight: '700', fontSize: '14px', color: 'var(--text-dark)', cursor: 'pointer' }}>Start free</Link>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', flex: 1 }}>
              {["10 Start Here lessons", "Hero's Journey + Save the Cat", "1 story project", "Characters and Scenes tabs", "Up to 8 scenes, 4 characters", "No credit card required"].map(f => (
                <div key={f} style={{ display: 'flex', gap: '9px', alignItems: 'flex-start' }}>
                  <svg width="15" height="15" viewBox="0 0 15 15" style={{ flexShrink: 0, marginTop: '2px' }}><circle cx="7.5" cy="7.5" r="6.5" fill="var(--green-pale)" stroke="var(--green-border)" strokeWidth="1"/><path d="M4.5 7.5l2 2 4-4" stroke="var(--green)" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: '13px', color: 'var(--text-mid)', lineHeight: '1.5' }}>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: 'var(--grad-ink)', border: '1.5px solid var(--green)', borderRadius: '16px', padding: '32px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow-green), inset 0 1px 0 rgba(255,255,255,0.12)' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 50%)', pointerEvents: 'none' }} />
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', marginBottom: '8px' }}>Pro</p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', marginBottom: '4px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '44px', fontWeight: '700', color: '#fff', lineHeight: 1 }}>${(annual ? annualMonthly : monthlyPrice).toFixed(2)}</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: '14px', color: 'rgba(255,255,255,0.65)', paddingBottom: '6px' }}>/ month</span>
            </div>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '12px', color: 'rgba(255,255,255,0.55)', marginBottom: '4px' }}>{annual ? `Billed $${annualTotal}/year` : 'Billed monthly'}</p>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '14px', color: 'rgba(255,255,255,0.8)', marginBottom: '22px', lineHeight: '1.5' }}>The full lesson library and every workspace tool.</p>
            <Link href={`/pricing?checkout=${annual ? 'annual' : 'monthly'}`} style={{ textDecoration: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '46px', marginBottom: '10px', width: '100%', padding: '12px', borderRadius: '8px', border: 'none', background: '#fff', fontFamily: 'var(--font-ui)', fontWeight: '700', fontSize: '14px', color: 'var(--green)', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>Get Pro</Link>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '12px', color: 'rgba(255,255,255,0.8)', marginBottom: '22px', lineHeight: '1.5' }}>Renews automatically until you cancel. Cancel anytime from your profile.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', flex: 1 }}>
              {["Every lesson in the library", "Every story framework", "Unlimited projects", "Plot Holes, Timeline, Themes Map", "Story Map canvas", "Unlimited scenes and characters", "Cancel anytime"].map(f => (
                <div key={f} style={{ display: 'flex', gap: '9px', alignItems: 'flex-start' }}>
                  <svg width="15" height="15" viewBox="0 0 15 15" style={{ flexShrink: 0, marginTop: '2px' }}><circle cx="7.5" cy="7.5" r="6.5" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/><path d="M4.5 7.5l2 2 4-4" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: '13px', color: 'rgba(255,255,255,0.9)', lineHeight: '1.5' }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p style={{ textAlign: 'center', fontFamily: 'var(--font-ui)', fontSize: '13px', color: 'var(--text-soft)' }}>
          Your writing is private. We don&apos;t sell it or use it to train anything.{' '}
          <a href="/pricing" style={{ color: 'var(--green)', textDecoration: 'none', fontWeight: '600' }}>Full comparison &rarr;</a>
        </p>
      </div>
    </section>
  )
}

const learnItems = [
  { href: '/learn',             title: 'Craft lessons',     body: 'One idea per lesson: what a midpoint is for, why people in good scenes rarely say what they mean, how a camera angle changes who holds the power. Most take under ten minutes.' },
  { href: '/frameworks',        title: 'Story frameworks',  body: "Save the Cat, the Hero's Journey, Story Circle, Kishōtenketsu and more, laid out beat by beat with what each one is good at and where it gets in the way." },
  { href: '/scripts',           title: 'Scripts to read',   body: 'Produced screenplays you can read free online, from Casablanca to Parasite, each with a note on what to watch for while you read.' },
  { href: '/sourcebook',        title: 'The Sourcebook',    body: 'The craft books worth owning, from Egri and McKee to Murch on editing and Goldman on how Hollywood actually works. Short notes on each, with where to buy.' },
  { href: '/glossary',          title: 'Glossary',          body: 'What a slug line, a button, a B-story and a save-the-cat moment are, in a sentence or two.' },
  { href: '/road-to-hollywood', title: 'Industry guides',   body: 'How scripts get read, how novels get agents, and where short stories get published, written for someone with no contacts yet.' },
]

const createItems = [
  { title: 'Story projects',   body: 'Scenes grouped by act, characters with a want, a need and a flaw, a timeline, and a map of the themes you keep circling.' },
  { title: 'Beat tracker',     body: 'Pick a framework and see which beats your scenes already cover and which are still blank. Freeform works too.' },
  { title: 'Plot holes',       body: "Write down the thing that doesn't add up while you still remember it was a problem. Mark it fixed when it is." },
  { title: 'Idea bank',        body: "Loose lines, images and premises that don't belong to a project yet. Pull one in when it finds a home." },
  { title: 'Session mode',     body: 'Work through a framework one question at a time. Good for the twenty minutes before work or after the kids are down.' },
  { title: 'PDF export',       body: 'Print your outline, scenes and characters, or send them to the one friend who reads your drafts.' },
]

function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M2.5 6h7m0 0L6.5 3m3 3l-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Home() {
  return (
    <div style={{ background: 'var(--white)' }}>

      {/* HERO */}
      <section style={{ padding: '76px 24px 68px', background: 'var(--white)' }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'center' }} className="hero-grid">

          <div>
            <p className="fade-up" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-soft)', marginBottom: '16px' }}>
              For people writing their first stories
            </p>
            <h1 className="fade-up fade-up-delay-1" style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(32px, 4.2vw, 58px)',
              fontWeight: '700',
              lineHeight: '1.1',
              color: 'var(--green)',
              marginBottom: '20px',
              letterSpacing: '-0.02em',
            }}>
              Learn how stories are built.<br />
              <em style={{ fontStyle: 'italic', color: 'var(--green-light)' }}>Then build yours here.</em>
            </h1>
            <p className="fade-up fade-up-delay-2" style={{
              fontSize: 'clamp(15px, 1.5vw, 17px)',
              color: 'var(--text-mid)',
              lineHeight: '1.75',
              marginBottom: '30px',
              maxWidth: '470px',
            }}>
              Eve has two halves. One is a library of short lessons on structure, character and dialogue, with real scripts and books to go with them. The other is a workspace where your scenes, characters and half-formed ideas stay organized between the evenings you get to write.
            </p>
            <div className="fade-up fade-up-delay-3 hero-cta-row" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link href="/for-beginners" className="btn-primary" style={{ textDecoration: 'none', fontSize: '15px', padding: '13px 26px' }}>
                Start learning
              </Link>
              <Link href="/start" className="btn-ghost" style={{ textDecoration: 'none', fontSize: '15px', padding: '13px 22px' }}>
                Start a story
              </Link>
            </div>
          </div>

          {/* Workspace mockup */}
          <div className="fade-up fade-up-delay-2 hero-mockup" style={{
            background: '#fff',
            border: '1px solid var(--border)',
            borderRadius: '18px',
            padding: '24px',
            boxShadow: '0 14px 56px rgba(42,39,96,0.12), 0 3px 12px rgba(27,26,51,0.06)',
          }}>
            <div style={{ display: 'flex', gap: '4px', marginBottom: '16px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
              {['Scenes', 'Characters', 'Beat Tracker', 'Plot Holes'].map((t, i) => (
                <span key={t} style={{
                  fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: '600',
                  padding: '3px 9px', borderRadius: '5px',
                  background: i === 2 ? 'var(--green-pale)' : 'transparent',
                  color: i === 2 ? 'var(--green)' : 'var(--text-soft)',
                  border: i === 2 ? '1px solid var(--green-border)' : '1px solid transparent',
                }}>{t}</span>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <div>
                <p style={{ fontSize: '12px', color: 'var(--text-soft)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '2px' }}>Story Project</p>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '17px', color: 'var(--text-dark)', margin: 0 }}>The Long Road Home</h3>
              </div>
              <span className="badge">Act 2 of 3</span>
            </div>
            <div style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-soft)', marginBottom: '5px' }}>
                <span>Save the Cat beats covered</span><span>6 of 15</span>
              </div>
              <div style={{ height: '4px', background: 'var(--green-pale)', borderRadius: '2px' }}>
                <div style={{ width: '40%', height: '100%', background: 'var(--green-light)', borderRadius: '2px' }} />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              {[
                { done: true,  text: 'Inciting incident: the dam notice arrives' },
                { done: true,  text: 'What Ruth wants: keep the ferry running' },
                { done: false, text: 'Midpoint: what can she no longer undo?' },
                { done: false, text: 'Why does the board meet in July?' },
                { done: false, text: 'Low point, end of Act 2' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '9px', padding: '7px 10px', borderRadius: '7px', background: item.done ? 'var(--green-pale)' : 'var(--off-white)', border: `1px solid ${item.done ? 'var(--green-border)' : 'var(--border)'}` }}>
                  <div style={{ width: '15px', height: '15px', borderRadius: '3px', flexShrink: 0, background: item.done ? 'var(--green)' : 'transparent', border: item.done ? 'none' : '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {item.done && <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 4l2 2 4-4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </div>
                  <span style={{ fontSize: '12px', color: item.done ? 'var(--green)' : 'var(--text-dark)' }}>{item.text}</span>
                </div>
              ))}
            </div>
            <div className="tip-box" style={{ marginTop: '14px', fontSize: '12px' }}>
              <strong>From the lesson on midpoints:</strong> something changes here that the character can&apos;t take back.
            </div>
          </div>
        </div>
      </section>

      {/* TWO HALVES — at a glance */}
      <section style={{ background: 'var(--off-white)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '28px 24px' }}>
        <div className="hp-split" style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {[
            { href: '#learn',  kicker: 'Learn',  line: 'How stories work, explained one idea at a time.' },
            { href: '#create', kicker: 'Create', line: 'A place to keep your own story in order while you write it.' },
          ].map(h => (
            <a key={h.href} href={h.href} className="card card-lift" style={{ textDecoration: 'none', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
              <div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--green-light)', marginBottom: '4px' }}>{h.kicker}</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '17px', color: 'var(--text-dark)', margin: 0, lineHeight: '1.35' }}>{h.line}</p>
              </div>
              <span style={{ color: 'var(--green)' }}><ArrowIcon /></span>
            </a>
          ))}
        </div>
      </section>

      {/* LEARN */}
      <section id="learn" className="section-fade" style={{ background: 'var(--white)', padding: '72px 24px', scrollMarginTop: '64px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="hp-split" style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '48px', alignItems: 'start' }}>
            <div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-soft)', marginBottom: '10px' }}>Learn</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3.4vw, 40px)', fontWeight: '700', color: 'var(--text-dark)', lineHeight: '1.15', marginBottom: '18px', letterSpacing: '-0.01em' }}>
                The parts of film school you can get from a library card.
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--text-mid)', lineHeight: '1.8', marginBottom: '14px' }}>
                Most of what screenwriting teachers cover is written down somewhere, spread across decades of craft books and thousands of produced scripts. The lessons here pull it together and keep it short.
              </p>
              <p style={{ fontSize: '15px', color: 'var(--text-mid)', lineHeight: '1.8', marginBottom: '26px' }}>
                Each lesson names where an idea came from, whether that&apos;s Syd Field, Lajos Egri or a Pixar story artist, so you can go read the original when one clicks.
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <Link href="/for-beginners" className="btn-primary" style={{ textDecoration: 'none', fontSize: '14px', padding: '11px 22px' }}>Start with the basics</Link>
                <Link href="/learn" className="btn-ghost" style={{ textDecoration: 'none', fontSize: '14px', padding: '11px 20px' }}>Browse the library</Link>
              </div>
            </div>
            <div className="hp-link-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {learnItems.map(item => (
                <Link key={item.href} href={item.href} className="card card-lift" style={{ textDecoration: 'none', padding: '20px 22px', display: 'flex', flexDirection: 'column' }}>
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '16px', color: 'var(--green)' }}>{item.title}</span>
                    <span style={{ color: 'var(--green-light)' }}><ArrowIcon /></span>
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--text-mid)', lineHeight: '1.7' }}>{item.body}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CREATE */}
      <section id="create" className="section-fade" style={{ background: 'var(--grad-ink)', padding: '72px 24px', scrollMarginTop: '64px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="hp-split" style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '48px', alignItems: 'start' }}>
            <div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--lavender)', marginBottom: '10px' }}>Create</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3.4vw, 40px)', fontWeight: '700', color: '#fff', lineHeight: '1.15', marginBottom: '18px', letterSpacing: '-0.01em' }}>
                Somewhere to keep the story while you work it out.
              </h2>
              <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.78)', lineHeight: '1.8', marginBottom: '14px' }}>
                Early drafts live in notebooks, phone notes and the back of receipts. A project in Eve gives all of it one home: scenes in order, characters with their wants written down, and a list of the problems you haven&apos;t solved yet.
              </p>
              <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.78)', lineHeight: '1.8', marginBottom: '26px' }}>
                The writing itself happens wherever you like to write. Eve holds the plan around it, and the lessons are a click away when you get stuck on a beat.
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <Link href="/start" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: '44px', background: '#fff', color: 'var(--green)', borderRadius: 'var(--radius-btn)', padding: '11px 22px', fontFamily: 'var(--font-ui)', fontWeight: '700', fontSize: '14px' }}>Start a story</Link>
                <Link href="/auth?signup=true" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: '44px', background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 'var(--radius-btn)', padding: '11px 20px', fontFamily: 'var(--font-ui)', fontWeight: '600', fontSize: '14px' }}>Create a free account</Link>
              </div>
            </div>
            <div className="hp-link-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {createItems.map(item => (
                <div key={item.title} style={{ padding: '20px 22px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '16px', color: '#fff', marginBottom: '8px' }}>{item.title}</p>
                  <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.72)', lineHeight: '1.7', margin: 0 }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <PricingSection />

      {/* FINAL CTA */}
      <section className="section-fade" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '520px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 42px)', fontWeight: '700', color: 'var(--text-dark)', lineHeight: '1.15', marginBottom: '14px', letterSpacing: '-0.02em' }}>
            Start with one scene.
          </h2>
          <p style={{ color: 'var(--text-mid)', fontSize: '16px', marginBottom: '28px', lineHeight: '1.7' }}>
            The one you keep replaying in the car is a fine place to begin. A free account holds one project and opens the beginner lessons, no card required.
          </p>
          <Link href="/start" className="btn-primary" style={{ textDecoration: 'none', fontSize: '16px', padding: '14px 34px' }}>
            Start a story
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: 'var(--text-dark)', padding: '56px 24px 36px' }}>
        <div className="footer-grid" style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: '48px', marginBottom: '36px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: 'var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontSize: '12px', fontWeight: '700', fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>E</span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: '600', color: '#fff' }}>Eve</span>
            </div>
            <p style={{ fontSize: '14px', color: '#A9A6C4', lineHeight: '1.8', maxWidth: '240px' }}>
              Lessons on how stories are built, and a workspace for building yours.
            </p>
          </div>

          {[
            { heading: 'Product', links: [
              { href: '/dashboard', label: 'Dashboard' },
              { href: '/projects',  label: 'Projects' },
              { href: '/session',   label: 'Session Mode' },
              { href: '/ideas',     label: 'Idea Bank' },
              { href: '/pricing',   label: 'Pricing' },
            ]},
            { heading: 'Learn', links: [
              { href: '/for-beginners', label: 'Start Here' },
              { href: '/learn',         label: 'Craft Library' },
              { href: '/learn/tracks',  label: 'Learning Paths' },
              { href: '/frameworks',    label: 'Frameworks' },
              { href: '/glossary',      label: 'Glossary' },
            ]},
            { heading: 'Guides', links: [
              { href: '/road-to-hollywood',   label: 'Road to Hollywood' },
              { href: '/road-to-publishing',  label: 'Road to Publishing' },
              { href: '/road-to-short-story', label: 'Road to Short Story' },
              { href: '/sourcebook',          label: 'The Sourcebook' },
              { href: '/reading-list',        label: 'Reading List' },
              { href: '/scripts',             label: 'Famous Scripts' },
            ]},
            { heading: 'Legal', links: [
              { href: '/about',   label: 'About' },
              { href: '/terms',   label: 'Terms of Service' },
              { href: '/privacy', label: 'Privacy Policy' },
              { href: '/refunds', label: 'Refunds & Billing' },
            ]},
          ].map((col, i) => (
            <div key={i}>
              <p style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', color: '#A9A6C4', textTransform: 'uppercase', marginBottom: '14px' }}>{col.heading}</p>
              {col.links.map((l, j) => (
                <a key={j} href={l.href} className="footer-link">{l.label}</a>
              ))}
            </div>
          ))}
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: 'rgba(255,255,255,0.28)', flexWrap: 'wrap', gap: '8px' }}>
          <p style={{ color: '#A9A6C4' }}>&#169; {new Date().getFullYear()} Eve. All rights reserved.</p>
          <p style={{ color: '#A9A6C4' }}>Made for people learning the craft.</p>
        </div>
      </footer>

    </div>
  )
}
