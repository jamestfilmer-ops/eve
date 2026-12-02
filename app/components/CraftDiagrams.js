// Small explanatory SVG diagrams for the Visual Craft lessons.
// Pure SVG, no hooks, safe in server components. Brand palette only.
//
//   <ShotFrame shot="cu" />            one crop of the shared scene (ews, ws, ms, mcu, cu, ecu, two)
//   <ShotScaleStrip />                 all six crops with labels
//   <AngleSketch angle="low" />        eye, low, high, birds, dutch, canted
//   <MoveSketch move="pan" />          static, pan, tilt, dolly, dollyzoom, handheld, steadicam, crane
//   <CompositionSketch kind="thirds" /> thirds, headroom, symmetry, negative, foreground, lines
//   <LensSketch kind="wide" />         wide, normal, tele
//   <DiagramCard caption="...">...</DiagramCard>  frame + caption wrapper

const INK = '#2A2760'
const STEEL = '#3E5C7A'
const LAV = '#B9B2E0'
const LAV2 = '#9C98CF'
const WASH = '#EEEBF8'
const SKY = '#DCDAF0'
const PAPER = '#F3F2F8'
const SOFT = '#646280'
const FACE = '#E6DCCF'
const ACCENT = '#5D57A8'
const MONO = 'JetBrains Mono, monospace'

export function DiagramCard({ children, caption, label }) {
  return (
    <figure style={{ margin: 0 }}>
      <div style={{ background: PAPER, border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
        {children}
      </div>
      {(label || caption) && (
        <figcaption style={{ marginTop: '6px', fontFamily: 'var(--font-ui)', fontSize: '12px', lineHeight: '1.5', color: 'var(--text-mid)' }}>
          {label && <span style={{ fontFamily: MONO, fontWeight: 700, color: INK, marginRight: '6px' }}>{label}</span>}
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

/* ── Shot scale ─────────────────────────────────────────────────────────── */

// One person, drawn in "scene units". Feet at y=760, head top near y=560.
function Person({ dx = 0 }) {
  return (
    <g transform={`translate(${dx} 0)`}>
      {/* legs + shoes */}
      <rect x="785" y="670" width="13" height="86" fill={INK} />
      <rect x="802" y="670" width="13" height="86" fill={INK} />
      <ellipse cx="790" cy="758" rx="9" ry="3.5" fill="#1B1A33" />
      <ellipse cx="810" cy="758" rx="9" ry="3.5" fill="#1B1A33" />
      {/* arms */}
      <path d="M772 607 L762 668 L771 671 L780 614 Z" fill={STEEL} />
      <path d="M828 607 L838 668 L829 671 L820 614 Z" fill={STEEL} />
      <circle cx="766" cy="672" r="4.2" fill={FACE} />
      <circle cx="834" cy="672" r="4.2" fill={FACE} />
      {/* coat */}
      <path d="M771 606 Q800 597 829 606 L833 674 L767 674 Z" fill={STEEL} />
      <path d="M794 601 L800 621 L806 601 Z" fill={PAPER} />
      {/* neck + head */}
      <rect x="795.5" y="592" width="9" height="11" fill={FACE} />
      <ellipse cx="800" cy="572" rx="15.5" ry="14" fill={INK} />
      <ellipse cx="800" cy="580" rx="13" ry="16" fill={FACE} />
      <path d="M786.5 575 Q789 559 800 559 Q811 559 813.5 575 Q807 567 800 567.5 Q793 567 786.5 575 Z" fill={INK} />
      {/* brows */}
      <path d="M792 576.4 Q795 575.2 797.8 576.2" stroke={INK} strokeWidth="0.9" fill="none" strokeLinecap="round" />
      <path d="M802.2 576.2 Q805 575.2 808 576.4" stroke={INK} strokeWidth="0.9" fill="none" strokeLinecap="round" />
      {/* eyes */}
      {[795, 805].map(x => (
        <g key={x}>
          <ellipse cx={x} cy="580" rx="3" ry="1.8" fill="#fff" />
          <circle cx={x} cy="580" r="1.35" fill={STEEL} />
          <circle cx={x} cy="580" r="0.6" fill="#111" />
          <circle cx={x + 0.45} cy="579.55" r="0.28" fill="#fff" />
        </g>
      ))}
      {/* nose + mouth */}
      <path d="M800 581.5 L798.8 587 L801.2 587.3" stroke="#B8A898" strokeWidth="0.7" fill="none" strokeLinecap="round" />
      <path d="M796.4 591 Q800 592.8 803.6 591" stroke="#9A6B70" strokeWidth="0.8" fill="none" strokeLinecap="round" />
    </g>
  )
}

function Scene({ two = false }) {
  return (
    <g>
      <rect x="0" y="0" width="1600" height="900" fill={SKY} />
      <rect x="0" y="0" width="1600" height="300" fill="#CFCCEA" />
      <circle cx="1250" cy="250" r="62" fill={PAPER} opacity="0.85" />
      <polygon points="0,560 180,420 330,520 520,360 700,500 860,400 1040,520 1220,380 1420,500 1600,430 1600,745 0,745" fill={LAV} />
      <path d="M0 640 Q300 580 560 640 T1100 630 T1600 620 L1600 745 L0 745 Z" fill={LAV2} />
      <rect x="0" y="740" width="1600" height="160" fill="#7C78B8" />
      <path d="M700 900 L780 742 L820 742 L900 900 Z" fill="#8F8BC4" />
      {[[210, 1], [260, 0.8], [1380, 1.1]].map(([x, s]) => (
        <polygon key={x} points={`${x},${742 - 120 * s} ${x - 34 * s},742 ${x + 34 * s},742`} fill={INK} opacity="0.75" />
      ))}
      <Person />
      {two && <Person dx={70} />}
    </g>
  )
}

const CROPS = {
  ews: '0 0 1600 900',
  ws: '533.3 520 533.3 300',
  ms: '675.5 545 249 140',
  mcu: '715.5 552 169 95',
  cu: '750.2 556 99.6 56',
  ecu: '787.55 569 24.9 14',
  two: '710.5 545 249 140',
}

export function ShotFrame({ shot = 'ms' }) {
  return (
    <svg viewBox="0 0 160 90" role="img" aria-label={`Diagram of a ${shot.toUpperCase()} framing`} style={{ display: 'block', width: '100%', height: 'auto' }}>
      <svg x="0" y="0" width="160" height="90" viewBox={CROPS[shot]} preserveAspectRatio="xMidYMid slice">
        <Scene two={shot === 'two'} />
      </svg>
    </svg>
  )
}

export const SHOT_SCALE = [
  { key: 'ews', label: 'EWS', name: 'Extreme wide', line: 'The place is the subject.' },
  { key: 'ws',  label: 'WS',  name: 'Wide',         line: 'Head to toe, with room around.' },
  { key: 'ms',  label: 'MS',  name: 'Medium',       line: 'Waist up. Most dialogue.' },
  { key: 'mcu', label: 'MCU', name: 'Medium close', line: 'Chest up. Face starts to lead.' },
  { key: 'cu',  label: 'CU',  name: 'Close-up',     line: 'The face fills the frame.' },
  { key: 'ecu', label: 'ECU', name: 'Extreme close', line: 'One detail: eyes, a hand.' },
]

export function ShotScaleStrip() {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
      <p style={{ fontFamily: MONO, fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-soft)', margin: '0 0 4px' }}>
        Shot scale
      </p>
      <p style={{ fontFamily: 'var(--font-ui)', fontSize: '13px', color: 'var(--text-mid)', margin: '0 0 16px', lineHeight: '1.6' }}>
        Same person, same spot. Only the frame changes.
      </p>
      <div className="shot-scale-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px 12px' }}>
        {SHOT_SCALE.map(s => (
          <figure key={s.key} style={{ margin: 0 }}>
            <div style={{ borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--border)' }}>
              <ShotFrame shot={s.key} />
            </div>
            <figcaption style={{ marginTop: '6px', display: 'flex', alignItems: 'baseline', gap: '6px', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: MONO, fontSize: '12px', fontWeight: 700, color: INK }}>{s.label}</span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: '12px', fontWeight: 600, color: 'var(--text-dark)' }}>{s.name}</span>
              <span style={{ flexBasis: '100%', fontFamily: 'var(--font-ui)', fontSize: '12px', color: 'var(--text-soft)', lineHeight: '1.45' }}>{s.line}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

/* ── Shared bits for side-view sketches ─────────────────────────────────── */

function Figure({ x, ground = 112, h = 62, color = INK, opacity = 1 }) {
  const headR = h * 0.12
  const top = ground - h
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={top + headR} r={headR} fill={color} />
      <path d={`M${x - h * 0.13} ${top + headR * 2.3} L${x + h * 0.13} ${top + headR * 2.3} L${x + h * 0.1} ${ground - h * 0.42} L${x - h * 0.1} ${ground - h * 0.42} Z`} fill={color} />
      <rect x={x - h * 0.09} y={ground - h * 0.42} width={h * 0.075} height={h * 0.42} fill={color} />
      <rect x={x + h * 0.015} y={ground - h * 0.42} width={h * 0.075} height={h * 0.42} fill={color} />
    </g>
  )
}

// Camera body + lens, pointing toward (tx, ty)
function Camera({ x, y, tx, ty, color = ACCENT, cone = 18 }) {
  const ang = (Math.atan2(ty - y, tx - x) * 180) / Math.PI
  const dist = Math.hypot(tx - x, ty - y)
  const spread = Math.tan((cone * Math.PI) / 360) * dist
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${ang})`}>
        <path d={`M8 0 L${dist} ${-spread} L${dist} ${spread} Z`} fill={color} opacity="0.12" />
        <line x1="8" y1="0" x2={dist} y2="0" stroke={color} strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
        <rect x="-11" y="-6" width="15" height="12" rx="2" fill={color} />
        <path d="M4 -4 L10 -6 L10 6 L4 4 Z" fill={color} />
        <circle cx="-6" cy="-8.5" r="3" fill="none" stroke={color} strokeWidth="1.4" />
        <circle cx="0" cy="-8.5" r="3" fill="none" stroke={color} strokeWidth="1.4" />
      </g>
    </g>
  )
}

function Label({ x, y, children, anchor = 'middle', color = SOFT, size = 9.5 }) {
  return <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={color} fontFamily={MONO}>{children}</text>
}

function Arrow({ d, color = INK, id }) {
  return (
    <g>
      <defs>
        <marker id={id} markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" fill={color} />
        </marker>
      </defs>
      <path d={d} fill="none" stroke={color} strokeWidth="1.6" markerEnd={`url(#${id})`} strokeLinecap="round" />
    </g>
  )
}

function Svg({ children, label }) {
  return (
    <svg viewBox="0 0 240 135" role="img" aria-label={label} style={{ display: 'block', width: '100%', height: 'auto' }}>
      {children}
    </svg>
  )
}

function Ground({ y = 112 }) {
  return <line x1="10" y1={y} x2="230" y2={y} stroke={LAV2} strokeWidth="1.2" />
}

/* ── Camera angles ──────────────────────────────────────────────────────── */

export function AngleSketch({ angle = 'eye' }) {
  const fx = 160
  if (angle === 'dutch' || angle === 'canted') {
    const tilt = angle === 'dutch' ? 14 : 8
    return (
      <Svg label={`${angle} angle diagram`}>
        <g transform="translate(20 22)">
          <rect x="0" y="0" width="80" height="45" rx="3" fill={WASH} stroke={LAV2} />
          <line x1="0" y1="32" x2="80" y2="32" stroke={LAV2} />
          <Figure x={40} ground={44} h={32} />
          <Label x={40} y={60}>level</Label>
        </g>
        <g transform="translate(140 22)">
          <g transform={`rotate(${tilt} 40 22)`}>
            <rect x="0" y="0" width="80" height="45" rx="3" fill={WASH} stroke={ACCENT} strokeWidth="1.4" />
            <line x1="0" y1="32" x2="80" y2="32" stroke={LAV2} />
            <Figure x={40} ground={44} h={32} />
          </g>
          <Label x={40} y={66}>{`tilted ${tilt}°`}</Label>
        </g>
        <Label x={120} y={118} color={INK}>{angle === 'dutch' ? 'the horizon stops being level' : 'a slighter tilt, same unease'}</Label>
      </Svg>
    )
  }
  const cams = {
    eye:   { x: 40, y: 64, tx: fx, ty: 64, note: 'lens at eye height' },
    low:   { x: 60, y: 106, tx: fx, ty: 56, note: 'below, looking up' },
    high:  { x: 56, y: 16, tx: fx, ty: 80, note: 'above, looking down' },
    birds: { x: fx, y: 12, tx: fx, ty: 50, note: 'straight down' },
  }
  const c = cams[angle] || cams.eye
  return (
    <Svg label={`${angle} camera angle diagram`}>
      <Ground />
      <Figure x={fx} h={angle === 'low' ? 68 : angle === 'high' ? 56 : 62} />
      <Camera {...c} cone={angle === 'birds' ? 40 : 20} />
      <Label x={20} y={128} anchor="start" color={INK}>{c.note}</Label>
    </Svg>
  )
}

/* ── Camera movement ────────────────────────────────────────────────────── */

function Tripod({ x, y }) {
  return (
    <g stroke={SOFT} strokeWidth="1.3">
      <line x1={x} y1={y + 6} x2={x - 10} y2={112} />
      <line x1={x} y1={y + 6} x2={x + 10} y2={112} />
      <line x1={x} y1={y + 6} x2={x} y2={112} />
    </g>
  )
}

export function MoveSketch({ move = 'static' }) {
  const id = `mv-${move}`
  switch (move) {
    case 'static':
      return (
        <Svg label="Locked-off camera diagram">
          <Ground />
          <Tripod x={50} y={60} />
          <Camera x={50} y={60} tx={170} ty={62} />
          <Figure x={170} />
          <Label x={20} y={128} anchor="start" color={INK}>tripod locked, nothing moves</Label>
        </Svg>
      )
    case 'pan':
      return (
        <Svg label="Pan diagram, seen from above">
          <Label x={120} y={12} color={SOFT}>seen from above</Label>
          <circle cx="120" cy="112" r="6" fill={ACCENT} />
          {[-40, 40].map(a => (
            <g key={a} transform={`rotate(${a} 120 112)`}>
              <path d="M120 112 L95 40 L145 40 Z" fill={ACCENT} opacity="0.12" />
              <line x1="120" y1="112" x2="120" y2="40" stroke={ACCENT} strokeDasharray="3 3" opacity="0.7" />
            </g>
          ))}
          <Arrow id={id} d="M78 62 Q120 34 162 62" />
          <Label x={20} y={128} anchor="start" color={INK}>turns left to right on the spot</Label>
        </Svg>
      )
    case 'tilt':
      return (
        <Svg label="Tilt diagram, side view">
          <Ground />
          <Tripod x={60} y={70} />
          <Camera x={60} y={70} tx={180} ty={22} />
          <Camera x={60} y={70} tx={180} ty={104} color={LAV2} />
          <Arrow id={id} d="M96 96 Q110 70 96 44" />
          <Label x={20} y={128} anchor="start" color={INK}>pivots up and down on the spot</Label>
        </Svg>
      )
    case 'dolly':
      return (
        <Svg label="Dolly diagram, side view">
          <Ground />
          {[30, 50, 70, 90, 110, 130].map(x => <line key={x} x1={x} y1="106" x2={x + 6} y2="112" stroke={LAV2} strokeWidth="1.2" />)}
          <line x1="24" y1="106" x2="140" y2="106" stroke={SOFT} strokeWidth="1.4" />
          <rect x="34" y="88" width="30" height="16" rx="2" fill={LAV} />
          <Camera x={50} y={78} tx={190} ty={70} />
          <Figure x={190} />
          <Arrow id={id} d="M70 96 L128 96" />
          <Label x={20} y={128} anchor="start" color={INK}>the whole camera rolls closer</Label>
        </Svg>
      )
    case 'dollyzoom':
      return (
        <Svg label="Dolly zoom diagram, seen from above">
          <Label x={120} y={12} color={SOFT}>seen from above</Label>
          <rect x="196" y="24" width="30" height="84" fill={LAV} opacity="0.6" />
          <circle cx="170" cy="66" r="6" fill={INK} />
          <g>
            <circle cx="110" cy="66" r="5" fill={LAV2} />
            <path d="M110 66 L226 18 L226 114 Z" fill={LAV2} opacity="0.12" />
          </g>
          <g>
            <circle cx="30" cy="66" r="5" fill={ACCENT} />
            <path d="M30 66 L226 44 L226 88 Z" fill={ACCENT} opacity="0.16" />
          </g>
          <Arrow id={id} d="M100 88 L42 88" />
          <Label x={20} y={128} anchor="start" color={INK}>pull back, zoom in: face holds, room shifts</Label>
        </Svg>
      )
    case 'handheld':
      return (
        <Svg label="Handheld camera diagram">
          <Ground />
          <Camera x={60} y={64} tx={190} ty={64} />
          <Figure x={190} />
          <polyline points="30,40 38,34 44,42 52,33 58,41 66,35 72,43 80,36 88,42" fill="none" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          <Label x={20} y={128} anchor="start" color={INK}>small shakes from the operator&apos;s body</Label>
        </Svg>
      )
    case 'steadicam':
      return (
        <Svg label="Steadicam diagram">
          <Ground />
          <Figure x={34} h={58} color={LAV2} />
          <Camera x={62} y={66} tx={200} ty={66} />
          <Figure x={200} />
          <Arrow id={id} d="M40 30 C80 18 110 42 150 30" />
          <Label x={20} y={128} anchor="start" color={INK}>walks with you, but glides</Label>
        </Svg>
      )
    case 'crane':
      return (
        <Svg label="Crane diagram, side view">
          <Ground />
          <rect x="30" y="98" width="28" height="14" rx="2" fill={LAV} />
          <line x1="44" y1="98" x2="44" y2="84" stroke={SOFT} strokeWidth="2" />
          <line x1="44" y1="84" x2="120" y2="28" stroke={SOFT} strokeWidth="2.4" />
          <line x1="44" y1="84" x2="24" y2="98" stroke={SOFT} strokeWidth="2.4" />
          <Camera x={124} y={30} tx={200} ty={82} />
          <Figure x={200} />
          <Arrow id={id} d="M150 98 Q130 70 132 48" color={ACCENT} />
          <Label x={20} y={128} anchor="start" color={INK}>an arm lifts the camera high or low</Label>
        </Svg>
      )
    default:
      return null
  }
}

/* ── Composition ────────────────────────────────────────────────────────── */

function Frame16x9({ children, label }) {
  return (
    <svg viewBox="0 0 240 135" role="img" aria-label={label} style={{ display: 'block', width: '100%', height: 'auto' }}>
      <rect x="0" y="0" width="240" height="135" fill={WASH} />
      {children}
    </svg>
  )
}

export function CompositionSketch({ kind = 'thirds' }) {
  switch (kind) {
    case 'thirds':
      return (
        <Frame16x9 label="Rule of thirds diagram">
          <rect x="0" y="90" width="240" height="45" fill={LAV} opacity="0.6" />
          {[80, 160].map(x => <line key={x} x1={x} y1="0" x2={x} y2="135" stroke={ACCENT} strokeDasharray="4 3" opacity="0.6" />)}
          {[45, 90].map(y => <line key={y} x1="0" y1={y} x2="240" y2={y} stroke={ACCENT} strokeDasharray="4 3" opacity="0.6" />)}
          <Figure x={80} ground={118} h={76} />
          <circle cx="80" cy="45" r="4" fill="none" stroke={ACCENT} strokeWidth="1.5" />
          <Label x={168} y={24} anchor="start" color={INK}>eyes near</Label>
          <Label x={168} y={36} anchor="start" color={INK}>a crossing</Label>
          <Label x={168} y={106} anchor="start" color={INK}>horizon</Label>
          <Label x={168} y={118} anchor="start" color={INK}>on a line</Label>
        </Frame16x9>
      )
    case 'headroom':
      return (
        <Frame16x9 label="Headroom and lead room diagram">
          <rect x="0" y="0" width="150" height="135" fill={LAV} opacity="0.35" />
          <Figure x={176} ground={150} h={120} />
          <line x1="154" y1="2" x2="154" y2="29" stroke={INK} strokeWidth="1.2" />
          <line x1="149" y1="2" x2="159" y2="2" stroke={INK} strokeWidth="1.2" />
          <line x1="149" y1="29" x2="159" y2="29" stroke={INK} strokeWidth="1.2" />
          <Label x={146} y={19} anchor="end" color={INK}>headroom</Label>
          <Label x={74} y={70} color={INK}>lead room</Label>
          <Label x={74} y={82}>(where they look)</Label>
        </Frame16x9>
      )
    case 'symmetry':
      return (
        <Frame16x9 label="Symmetry diagram: a corridor with one figure off-center">
          {[0, 240].map(x => <line key={x} x1={x} y1="0" x2="120" y2="60" stroke={LAV2} />)}
          {[0, 240].map(x => <line key={`b${x}`} x1={x} y1="135" x2="120" y2="72" stroke={LAV2} />)}
          <rect x="100" y="50" width="40" height="30" fill={PAPER} stroke={LAV2} />
          <line x1="120" y1="0" x2="120" y2="135" stroke={ACCENT} strokeDasharray="4 3" opacity="0.5" />
          <Figure x={150} ground={108} h={44} />
          <Label x={60} y={124} color={INK}>mirror-perfect room</Label>
          <Label x={192} y={124} color={INK}>one thing off</Label>
        </Frame16x9>
      )
    case 'negative':
      return (
        <Frame16x9 label="Negative space diagram">
          <rect x="0" y="0" width="240" height="135" fill={LAV} opacity="0.25" />
          <Figure x={208} ground={126} h={36} />
          <Label x={96} y={64} color={INK} size={10}>empty frame</Label>
          <Label x={96} y={78}>is doing the talking</Label>
        </Frame16x9>
      )
    case 'foreground':
      return (
        <Frame16x9 label="Foreground framing diagram">
          <rect x="0" y="0" width="44" height="135" fill={INK} opacity="0.85" />
          <rect x="196" y="0" width="44" height="135" fill={INK} opacity="0.85" />
          <rect x="44" y="0" width="152" height="16" fill={INK} opacity="0.85" />
          <Figure x={128} ground={112} h={44} />
          <Label x={22} y={128} color={PAPER}>near</Label>
          <Label x={128} y={128} color={INK}>far</Label>
        </Frame16x9>
      )
    case 'lines':
      return (
        <Frame16x9 label="Leading lines diagram">
          <path d="M20 135 L112 70 L128 70 L220 135 Z" fill={LAV} opacity="0.6" />
          <line x1="0" y1="70" x2="240" y2="70" stroke={LAV2} />
          {[[20, 135], [220, 135], [0, 20], [240, 20]].map(([x, y]) => (
            <line key={`${x}-${y}`} x1={x} y1={y} x2="120" y2="66" stroke={ACCENT} strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          ))}
          <Figure x={120} ground={70} h={26} />
          <Label x={120} y={126} color={INK}>every line points at them</Label>
        </Frame16x9>
      )
    default:
      return null
  }
}

/* ── Lenses ─────────────────────────────────────────────────────────────── */

const LENSES = {
  wide:   { mm: '24mm',  fov: 74, subject: 0.42, bg: 0.45, blur: 0,   note: 'more world, small face' },
  normal: { mm: '50mm',  fov: 40, subject: 0.62, bg: 0.8,  blur: 0.6, note: 'about as the eye sees' },
  tele:   { mm: '135mm', fov: 15, subject: 0.86, bg: 1.6,  blur: 1.6, note: 'less world, big face' },
}

export function LensSketch({ kind = 'normal' }) {
  const L = LENSES[kind]
  const half = (L.fov / 2) * (Math.PI / 180)
  const reach = 96
  const spread = Math.min(Math.tan(half) * reach, 54)
  return (
    <svg viewBox="0 0 240 135" role="img" aria-label={`${L.mm} lens field of view diagram`} style={{ display: 'block', width: '100%', height: 'auto' }}>
      {/* top-down field of view */}
      <Label x={6} y={12} anchor="start">{`seen from above · ${L.mm}`}</Label>
      <path d={`M14 70 L${14 + reach} ${70 - spread} L${14 + reach} ${70 + spread} Z`} fill={ACCENT} opacity="0.14" />
      <line x1="14" y1="70" x2={14 + reach} y2={70 - spread} stroke={ACCENT} />
      <line x1="14" y1="70" x2={14 + reach} y2={70 + spread} stroke={ACCENT} />
      <circle cx="14" cy="70" r="5" fill={ACCENT} />
      <Label x={60} y={124} color={INK}>{`about ${L.fov}° across`}</Label>
      {/* resulting frame */}
      <g transform="translate(128 26)">
        <defs>
          <filter id={`blur-${kind}`}><feGaussianBlur stdDeviation={L.blur} /></filter>
          <clipPath id={`clip-${kind}`}><rect x="0" y="0" width="104" height="58.5" rx="3" /></clipPath>
        </defs>
        <g clipPath={`url(#clip-${kind})`}>
          <rect x="0" y="0" width="104" height="58.5" fill={SKY} />
          <g filter={`url(#blur-${kind})`} transform={`translate(52 46) scale(${L.bg}) translate(-52 -46)`}>
            <rect x="0" y="46" width="104" height="20" fill={LAV2} />
            {[14, 34, 70, 90].map(x => <polygon key={x} points={`${x},20 ${x - 8},46 ${x + 8},46`} fill={INK} opacity="0.55" />)}
            <rect x="44" y="24" width="16" height="22" fill={LAV} />
          </g>
          <g transform={`translate(52 60) scale(${L.subject}) translate(-52 -60)`}>
            <Figure x={52} ground={60} h={50} color={STEEL} />
          </g>
        </g>
        <rect x="0" y="0" width="104" height="58.5" rx="3" fill="none" stroke={LAV2} />
        <Label x={52} y={74} color={INK} size={8}>{L.note}</Label>
      </g>
    </svg>
  )
}
