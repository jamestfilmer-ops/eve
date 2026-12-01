import Link from 'next/link'
import { LEGAL } from '../../lib/legal'

// Shared layout for /terms, /privacy and /refunds.
// sections: [{ id, title, body: ReactNode }]
export default function LegalPage({ title, intro, sections, related }) {
  return (
    <div style={{ background: 'var(--grad-lavender)', minHeight: '100vh' }}>
      <article style={{ maxWidth: '720px', margin: '0 auto', padding: '64px 24px 96px' }}>
        <header style={{ marginBottom: '40px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-mid)', marginBottom: '8px' }}>Legal</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 4vw, 42px)', fontWeight: 700, color: 'var(--text-dark)', lineHeight: 1.15, marginBottom: '12px' }}>
            {title}
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-soft)' }}>Last updated {LEGAL.updated}</p>
          {intro && (
            <div style={{ marginTop: '24px', padding: '18px 20px', background: '#fff', border: '1px solid var(--green-border)', borderRadius: '12px', fontSize: '16px', lineHeight: 1.7, color: 'var(--text-dark)' }}>
              {intro}
            </div>
          )}
        </header>

        <nav aria-label="On this page" style={{ marginBottom: '40px' }}>
          <ol style={{ margin: 0, paddingLeft: '20px', columns: '2 220px', fontSize: '15px', lineHeight: 1.9 }}>
            {sections.map(s => (
              <li key={s.id}><a href={`#${s.id}`} style={{ color: 'var(--green)' }}>{s.title}</a></li>
            ))}
          </ol>
        </nav>

        <div className="legal-body" style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} style={{ scrollMarginTop: '80px' }}>
              <h2 id={`${s.id}-h`} style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '10px' }}>
                {i + 1}. {s.title}
              </h2>
              <div style={{ fontSize: '16px', lineHeight: 1.75, color: 'var(--text-mid)' }}>{s.body}</div>
            </section>
          ))}
        </div>

        <footer style={{ marginTop: '56px', paddingTop: '24px', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: '8px 24px', fontSize: '15px' }}>
          {related.map(r => <Link key={r.href} href={r.href} style={{ color: 'var(--green)', fontWeight: 600 }}>{r.label}</Link>)}
          <span style={{ color: 'var(--text-soft)' }}>Questions: {LEGAL.email}</span>
        </footer>
      </article>
    </div>
  )
}
