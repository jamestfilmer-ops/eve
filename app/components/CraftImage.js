// Shared image component for visual craft lessons
// Handles Unsplash (free commercial license, requires attribution),
// Wikimedia Commons public domain, and SVG diagrams
//
// UNSPLASH USAGE:
// - Direct hotlink to images.unsplash.com as required by their API guidelines
// - Attribution to photographer is displayed below each image
// - Free for commercial use under Unsplash license

export function UnsplashImage({ id, alt, credit, creditUrl, caption, aspectRatio = '16/9' }) {
  return (
    <figure style={{ margin: 0 }}>
      <div style={{
        position: 'relative',
        width: '100%',
        aspectRatio,
        overflow: 'hidden',
        borderRadius: '8px',
        background: 'var(--off-white)',
      }}>
        <img
          src={`https://images.unsplash.com/${id}?w=900&q=75&auto=format&fit=crop`}
          alt={alt}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          loading="lazy"
        />
      </div>
      {(caption || credit) && (
        <figcaption style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '12px',
          marginTop: '7px',
          flexWrap: 'wrap',
        }}>
          {caption && (
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: '12px', color: 'var(--text-mid)', fontStyle: 'italic', lineHeight: '1.5', flex: 1 }}>
              {caption}
            </span>
          )}
          {credit && (
            <a
              href={creditUrl || 'https://unsplash.com'}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: 'var(--text-soft)', textDecoration: 'none', whiteSpace: 'nowrap' }}
            >
              Photo: {credit} / Unsplash
            </a>
          )}
        </figcaption>
      )}
    </figure>
  )
}

export function WikiImage({ src, alt, caption, credit, aspectRatio = '4/3' }) {
  return (
    <figure style={{ margin: 0 }}>
      <div style={{
        position: 'relative',
        width: '100%',
        aspectRatio,
        overflow: 'hidden',
        borderRadius: '8px',
        background: '#111',
      }}>
        <img
          src={src}
          alt={alt}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          loading="lazy"
        />
      </div>
      {(caption || credit) && (
        <figcaption style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '12px',
          marginTop: '7px',
          flexWrap: 'wrap',
        }}>
          {caption && (
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: '12px', color: 'var(--text-mid)', fontStyle: 'italic', lineHeight: '1.5', flex: 1 }}>
              {caption}
            </span>
          )}
          {credit && (
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: 'var(--text-soft)', whiteSpace: 'nowrap' }}>
              Public domain / Wikimedia Commons
            </span>
          )}
        </figcaption>
      )}
    </figure>
  )
}

export function ImagePair({ left, right }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
      <div>{left}</div>
      <div>{right}</div>
    </div>
  )
}

// Public-domain still with a visible credit linking to its Commons file page.
// `still` is an entry from lib/pdStills.js. Tall images (posters) are shown whole
// on a dark mat rather than cropped.
export function PdStill({ still, caption, alt, maxHeight = 420 }) {
  if (!still) return null
  return (
    <figure style={{ margin: 0 }}>
      <div style={{ background: '#16152B', borderRadius: '8px', overflow: 'hidden', display: 'flex', justifyContent: 'center' }}>
        <img
          src={still.src}
          alt={alt || caption || still.film}
          loading="lazy"
          style={{ display: 'block', width: '100%', height: 'auto', maxHeight: `${maxHeight}px`, objectFit: 'contain', aspectRatio: still.ratio }}
        />
      </div>
      <figcaption style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginTop: '7px', flexWrap: 'wrap' }}>
        {caption && (
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: '12px', color: 'var(--text-mid)', lineHeight: '1.55', flex: '1 1 260px' }}>{caption}</span>
        )}
        <a href={still.page} target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: 'var(--text-soft)', textDecoration: 'none', whiteSpace: 'nowrap' }}>
          {still.film}, {still.year} · Public domain
        </a>
      </figcaption>
    </figure>
  )
}
