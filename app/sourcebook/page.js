import Link from 'next/link'
import { SOURCEBOOK, amazonSearch } from '../../lib/sourcebook'

export const metadata = {
  title: 'The Sourcebook — Craft Books for Screenwriters and Novelists',
  description: 'The screenwriting, film and fiction craft books behind Eve’s lessons, from Egri, McKee and Syd Field to Walter Murch and William Goldman, with a short note on each.',
  openGraph: {
    title: 'The Sourcebook — Craft Books Behind Eve',
    description: 'Screenwriting, film and fiction craft books, with a short note on what each one is good for.',
    url: 'https://eve-screenwriting.vercel.app/sourcebook',
  },
  alternates: {
    canonical: 'https://eve-screenwriting.vercel.app/sourcebook',
  },
}

const mono = { fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase' }

export default function Sourcebook() {
  return (
    <div style={{ background: 'var(--white)', minHeight: '100vh' }}>

      {/* Header */}
      <section style={{ background: 'var(--grad-ink)', padding: '76px 24px 64px' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <p style={{ ...mono, color: 'var(--lavender)', marginBottom: '18px' }}>Learn</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: '700', color: '#fff', lineHeight: '1.1', marginBottom: '22px', letterSpacing: '-0.01em' }}>
            The Sourcebook
          </h1>
          <p style={{ fontSize: '17px', lineHeight: '1.75', color: 'rgba(255,255,255,0.78)', marginBottom: '14px', maxWidth: '620px' }}>
            The lessons in Eve are short on purpose. When one of them names Egri or McKee or Murch, this is where to find the book it came from.
          </p>
          <p style={{ fontSize: '15px', lineHeight: '1.75', color: 'rgba(255,255,255,0.6)', maxWidth: '620px' }}>
            Nobody needs all of these. Start with one from the first shelf, and check your library before you buy: most of them are on Libby or Hoopla, and older editions of the textbooks cost a few dollars used.
          </p>
        </div>
      </section>

      {/* Shelf nav */}
      <nav aria-label="Sourcebook shelves" style={{ background: '#fff', borderBottom: '1px solid var(--border)', padding: '14px 24px', position: 'sticky', top: '52px', zIndex: 10 }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '2px' }}>
          {SOURCEBOOK.map(shelf => (
            <a key={shelf.id} href={`#${shelf.id}`} style={{ display: 'inline-block', whiteSpace: 'nowrap', padding: '5px 14px', borderRadius: '20px', background: 'var(--off-white)', border: '1px solid var(--border)', fontFamily: 'var(--font-ui)', fontSize: '12px', fontWeight: '500', color: 'var(--text-mid)', textDecoration: 'none' }}>
              {shelf.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Shelves */}
      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '56px 24px 40px' }}>
        {SOURCEBOOK.map(shelf => (
          <section key={shelf.id} id={shelf.id} style={{ marginBottom: '64px', scrollMarginTop: '110px' }}>
            <header style={{ marginBottom: '8px', paddingBottom: '14px', borderBottom: '2px solid var(--green)' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 3.4vw, 32px)', fontWeight: '700', color: 'var(--text-dark)', marginBottom: '6px' }}>
                {shelf.label}
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--text-mid)', margin: 0 }}>{shelf.deck}</p>
            </header>

            <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {shelf.books.map(book => (
                <li key={book.title} className="sourcebook-row" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '8px 24px', padding: '22px 0', borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '19px', fontWeight: '700', color: 'var(--text-dark)', lineHeight: '1.3', marginBottom: '4px' }}>
                      {book.title}
                    </h3>
                    <p style={{ ...mono, fontSize: '12px', letterSpacing: '0.04em', textTransform: 'none', color: 'var(--text-soft)', marginBottom: '10px' }}>
                      {book.author}{book.year ? ` · ${book.year}` : ''}
                    </p>
                    <p style={{ fontSize: '15px', lineHeight: '1.75', color: 'var(--text-mid)', margin: 0, maxWidth: '640px' }}>
                      {book.note}
                    </p>
                  </div>
                  <a
                    href={amazonSearch(book.q)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Find ${book.title} on Amazon (opens in a new tab)`}
                    style={{ alignSelf: 'start', display: 'inline-flex', alignItems: 'center', gap: '6px', minHeight: '40px', whiteSpace: 'nowrap', padding: '8px 14px', border: '1px solid var(--green-border)', borderRadius: 'var(--radius-btn)', fontFamily: 'var(--font-ui)', fontSize: '13px', fontWeight: '600', color: 'var(--green)', textDecoration: 'none' }}
                  >
                    Find on Amazon
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true"><path d="M3 8l5-5m0 0H4m4 0v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <p style={{ fontSize: '13px', color: 'var(--text-soft)', lineHeight: '1.7', borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
          The Amazon links are plain searches with no affiliate code, so Eve earns nothing when you buy. The notes are ours; where a book makes an argument, the argument is the author&apos;s.
        </p>
      </main>

      {/* Next */}
      <section style={{ background: 'var(--off-white)', borderTop: '1px solid var(--border)', padding: '56px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: '700', color: 'var(--text-dark)', marginBottom: '6px' }}>Read a script next to the book.</h2>
            <p style={{ fontSize: '15px', color: 'var(--text-mid)', margin: 0 }}>The famous-scripts page links free copies of the films most of these books use as examples.</p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/scripts" className="btn-primary" style={{ textDecoration: 'none', fontSize: '14px', padding: '11px 22px' }}>Scripts to read</Link>
            <Link href="/reading-list" className="btn-ghost" style={{ textDecoration: 'none', fontSize: '14px', padding: '11px 20px' }}>Reading list</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
