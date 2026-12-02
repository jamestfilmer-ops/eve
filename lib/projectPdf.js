// Dependency-free PDF builder for the project export.
//
// Why this exists: the old /api/export-pdf route shelled out to `python3` and
// ReportLab. Vercel's Node runtime has neither, so every export failed with a 500.
// This file writes a valid PDF 1.4 by hand using the 14 standard PDF fonts, which
// every reader ships with, so nothing needs to be embedded or installed.
//
// Runs in the browser and in Node. Returns a Uint8Array.
//
// Text is encoded as WinAnsi (cp1252). Characters outside that set are reduced to
// their closest ASCII form (ō -> o) or replaced with '?'.

// Glyph widths per 1000 units for WinAnsi codes 32..255 (from the Adobe AFM files).
const WIDTHS = {
  'Helvetica': [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,761,556,556,222,556,333,1000,556,556,333,1000,667,333,1000,556,611,556,556,222,222,333,333,350,556,1000,333,1000,500,333,944,556,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],
  'Helvetica-Bold': [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,761,556,611,278,556,500,1000,556,556,333,1000,667,333,1000,611,611,611,611,278,278,500,500,350,556,1000,333,1000,556,333,944,611,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556],
  'Times-Bold': [250,333,555,500,500,1000,833,278,333,333,500,570,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,570,570,570,500,930,722,667,722,722,667,611,778,778,389,500,778,667,944,722,778,611,778,722,556,667,722,722,1000,722,722,667,333,278,333,581,500,333,500,556,444,556,444,333,500,556,278,333,556,278,833,556,500,556,556,444,389,333,556,500,722,500,500,444,394,220,394,520,761,500,500,333,500,500,1000,500,500,333,1000,556,333,1000,500,667,500,500,333,333,500,500,350,500,1000,333,1000,389,333,722,500,444,722,250,333,500,500,500,500,220,500,333,747,300,500,570,333,747,333,400,570,300,300,333,556,540,250,333,300,330,500,750,750,750,500,722,722,722,722,722,722,1000,722,667,667,667,667,389,389,389,389,722,722,778,778,778,778,778,570,778,722,722,722,722,722,611,556,500,500,500,500,500,500,722,444,444,444,444,444,278,278,278,278,500,556,500,500,500,500,500,570,500,556,556,556,556,500,556,500],
  'Times-Italic': [250,333,420,500,500,833,778,214,333,333,500,675,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,675,675,675,500,920,611,611,667,722,611,611,722,722,333,444,667,556,833,667,722,611,722,611,500,556,722,611,833,611,556,556,389,278,389,422,500,333,500,500,444,500,444,278,500,500,278,278,444,278,722,500,500,500,500,389,389,278,500,444,667,444,444,389,400,275,400,541,761,500,500,333,500,556,889,500,500,333,1000,500,333,944,500,556,500,500,333,333,556,556,350,500,889,333,980,389,333,667,500,389,556,250,389,500,500,500,500,275,500,333,760,276,500,675,333,760,333,400,675,300,300,333,500,523,250,333,300,310,500,750,750,750,500,611,611,611,611,611,611,889,667,611,611,611,611,333,333,333,333,722,667,722,722,722,722,722,675,722,722,722,722,722,556,611,500,500,500,500,500,500,500,667,444,444,444,444,444,278,278,278,278,500,500,500,500,500,500,500,675,500,500,500,500,500,444,500,444],
  'Courier': [600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,761,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600,600],}

const FONT_KEYS = {
  'Helvetica': 'F1',
  'Helvetica-Bold': 'F2',
  'Times-Bold': 'F3',
  'Times-Italic': 'F4',
  'Courier': 'F5',
}

// Unicode -> cp1252 byte for the 0x80–0x9F block.
const CP1252 = {
  0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86,
  0x2021: 0x87, 0x02C6: 0x88, 0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C,
  0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95,
  0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B,
  0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F,
}

function toCodes(str) {
  const out = []
  const s = String(str ?? '').replace(/\r\n?/g, '\n').replace(/\t/g, '    ')
  for (const ch of s) {
    const cp = ch.codePointAt(0)
    if (cp === 10) { out.push(10); continue }
    if (cp >= 32 && cp <= 126) { out.push(cp); continue }
    if (cp >= 160 && cp <= 255) { out.push(cp); continue }
    if (CP1252[cp]) { out.push(CP1252[cp]); continue }
    const base = ch.normalize('NFD').replace(/[̀-ͯ]/g, '')
    if (base.length === 1 && base.charCodeAt(0) >= 32 && base.charCodeAt(0) <= 126) { out.push(base.charCodeAt(0)); continue }
    if (cp < 32) continue
    out.push(63) // '?'
  }
  return out
}

function codeWidth(code, font, size) {
  const table = WIDTHS[font]
  const w = code >= 32 && code <= 255 ? table[code - 32] : 500
  return (w * size) / 1000
}

function widthOf(codes, font, size) {
  let w = 0
  for (const c of codes) w += codeWidth(c, font, size)
  return w
}

// Wrap text into lines (arrays of codes) that fit maxWidth. Honors newlines.
function wrap(text, font, size, maxWidth) {
  const codes = toCodes(text)
  const paragraphs = [[]]
  for (const c of codes) { if (c === 10) paragraphs.push([]); else paragraphs[paragraphs.length - 1].push(c) }
  const lines = []
  for (const para of paragraphs) {
    if (para.length === 0) { lines.push([]); continue }
    // split into words, keeping single spaces between
    const words = []
    let cur = []
    for (const c of para) { if (c === 32) { if (cur.length) words.push(cur); cur = [] } else cur.push(c) }
    if (cur.length) words.push(cur)
    let line = []
    const space = codeWidth(32, font, size)
    for (let word of words) {
      // hard-break words longer than the line
      while (widthOf(word, font, size) > maxWidth) {
        if (line.length) { lines.push(line); line = [] }
        let cut = 1
        while (cut < word.length && widthOf(word.slice(0, cut + 1), font, size) <= maxWidth) cut++
        lines.push(word.slice(0, cut))
        word = word.slice(cut)
      }
      if (!word.length) continue
      const candidate = line.length ? widthOf(line, font, size) + space + widthOf(word, font, size) : widthOf(word, font, size)
      if (candidate <= maxWidth) { line = line.length ? [...line, 32, ...word] : word }
      else { lines.push(line); line = word }
    }
    if (line.length) lines.push(line)
  }
  return lines
}

function pdfString(codes) {
  let s = '('
  for (const c of codes) {
    if (c === 40 || c === 41 || c === 92) s += '\\' + String.fromCharCode(c)
    else if (c < 32 || c > 126) s += '\\' + c.toString(8).padStart(3, '0')
    else s += String.fromCharCode(c)
  }
  return s + ')'
}

function rgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255].map(v => v.toFixed(3)).join(' ')
}

const C = {
  ink:   '#2A2760',
  steel: '#3E5C7A',
  dark:  '#1B1A33',
  mid:   '#47455F',
  soft:  '#646280',
  wash:  '#EEEBF8',
  rule:  '#DEDCEA',
}

const PAGE_W = 612
const PAGE_H = 792
const MARGIN_X = 61
const MARGIN_TOP = 64
const MARGIN_BOTTOM = 70
const CONTENT_W = PAGE_W - MARGIN_X * 2

class Layout {
  constructor() {
    this.pages = []
    this.newPage()
  }
  newPage() {
    this.ops = []
    this.pages.push(this.ops)
    this.y = PAGE_H - MARGIN_TOP
  }
  ensure(h) {
    if (this.y - h < MARGIN_BOTTOM) this.newPage()
  }
  textLine(codes, x, y, font, size, color) {
    this.ops.push(`BT /${FONT_KEYS[font]} ${size} Tf ${rgb(color)} rg ${x.toFixed(2)} ${y.toFixed(2)} Td ${pdfString(codes)} Tj ET`)
  }
  // Paragraph that may break across pages. Returns nothing; advances y.
  para(text, { font = 'Helvetica', size = 10, color = C.dark, leading, x = MARGIN_X, width = CONTENT_W, after = 4 } = {}) {
    if (text === undefined || text === null || String(text).trim() === '') return
    const lead = leading || size * 1.45
    for (const line of wrap(text, font, size, width)) {
      this.ensure(lead)
      this.y -= lead
      if (line.length) this.textLine(line, x, this.y + (lead - size) * 0.35, font, size, color)
    }
    this.y -= after
  }
  rule(color = C.rule, weight = 0.75, gapBefore = 6, gapAfter = 10) {
    this.ensure(gapBefore + gapAfter)
    this.y -= gapBefore
    this.ops.push(`${rgb(color)} RG ${weight} w ${MARGIN_X} ${this.y.toFixed(2)} m ${PAGE_W - MARGIN_X} ${this.y.toFixed(2)} l S`)
    this.y -= gapAfter
  }
  heading(text, size = 16) {
    this.ensure(size * 1.4 + 40) // keep heading with at least a couple of lines
    this.y -= 14
    this.para(text, { font: 'Times-Bold', size, color: C.ink, after: 0 })
    this.rule(C.rule, 0.75, 4, 10)
  }
  label(text) {
    this.para(String(text).toUpperCase(), { font: 'Courier', size: 8, color: C.soft, after: 1, leading: 11 })
  }
  // Key/value row: small mono label on the left, wrapped value on the right.
  field(label, value, { labelW = 86 } = {}) {
    if (value === undefined || value === null || String(value).trim() === '') return
    const lines = wrap(value, 'Helvetica', 10, CONTENT_W - labelW)
    const lead = 14.5
    lines.forEach((line, i) => {
      this.ensure(lead)
      this.y -= lead
      if (i === 0) this.textLine(toCodes(String(label).toUpperCase()), MARGIN_X, this.y + 3.5, 'Courier', 8, C.soft)
      this.textLine(line, MARGIN_X + labelW, this.y + 3, 'Helvetica', 10, C.dark)
    })
    this.y -= 2
  }
}

function present(v) {
  return v !== undefined && v !== null && String(v).trim() !== ''
}

function charField(c, key) {
  if (present(c?.[key])) return c[key]
  if (c?.details && present(c.details[key])) return c.details[key]
  return ''
}

/**
 * Build the project export.
 * @param {{ project: object, characters?: object[], scenes?: object[], plotHoles?: object[], frameworkName?: string }} data
 * @returns {Uint8Array}
 */
export function buildProjectPdf({ project = {}, characters = [], scenes = [], plotHoles = [], frameworkName = '' }) {
  const L = new Layout()
  const title = project.title || 'Untitled'

  // Title block
  L.y -= 18
  L.para(title, { font: 'Times-Bold', size: 28, color: C.ink, leading: 34, after: 6 })
  if (present(project.logline)) L.para(project.logline, { font: 'Times-Italic', size: 12, color: C.mid, leading: 17, after: 4 })
  L.rule(C.ink, 1.5, 6, 12)

  const done = scenes.filter(s => s.status === 'complete').length
  L.field('Genre', project.genre)
  L.field('Framework', frameworkName || (project.framework ? String(project.framework).replace(/-/g, ' ') : ''))
  L.field('Scenes', `${scenes.length} total, ${done} complete`)
  L.field('Characters', String(characters.length))
  const openHoles = plotHoles.filter(h => h.status !== 'resolved')
  L.field('Open holes', String(openHoles.length))
  L.field('Exported', new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }))

  // Scenes, grouped by act
  if (scenes.length) {
    L.heading('Scenes')
    const acts = {}
    scenes.forEach(s => { const a = Number(s.act_number) || 1; (acts[a] = acts[a] || []).push(s) })
    Object.keys(acts).map(Number).sort((a, b) => a - b).forEach(act => {
      L.ensure(40)
      L.y -= 6
      L.para(`Act ${act}`, { font: 'Times-Italic', size: 13, color: C.steel, after: 2 })
      acts[act]
        .slice()
        .sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0))
        .forEach((s, i) => {
          const status = s.status === 'complete' ? 'Done' : 'Draft'
          const head = `${i + 1}.  ${s.title || 'Untitled scene'}`
          const statusW = widthOf(toCodes(status), 'Helvetica-Bold', 8) + 2
          const lines = wrap(head, 'Helvetica-Bold', 10.5, CONTENT_W - statusW - 16)
          // Keep a scene's heading, beat and notes on one page when the block is short enough.
          const blockH = lines.length * 15
            + (present(s.beat_label) ? 12 : 0)
            + (present(s.notes) ? wrap(s.notes, 'Helvetica', 9.5, CONTENT_W - 16).length * 13.5 : 0)
          L.ensure(Math.min(blockH, 220))
          lines.forEach((line, li) => {
            L.ensure(15)
            L.y -= 15
            L.textLine(line, MARGIN_X, L.y + 3, 'Helvetica-Bold', 10.5, C.dark)
            if (li === 0) L.textLine(toCodes(status), PAGE_W - MARGIN_X - statusW, L.y + 3.5, 'Helvetica-Bold', 8, status === 'Done' ? C.ink : C.soft)
          })
          if (present(s.beat_label)) L.para(s.beat_label, { font: 'Courier', size: 8.5, color: C.soft, x: MARGIN_X + 16, width: CONTENT_W - 16, after: 0, leading: 12 })
          if (present(s.notes)) L.para(s.notes, { size: 9.5, color: C.mid, x: MARGIN_X + 16, width: CONTENT_W - 16, after: 0, leading: 13.5 })
          L.y -= 6
        })
    })
  }

  // Characters
  if (characters.length) {
    L.heading('Characters')
    characters.forEach(c => {
      L.ensure(44)
      L.para(c.name || 'Unnamed', { font: 'Times-Bold', size: 13, color: C.dark, after: 0, leading: 17 })
      if (present(c.role)) L.para(c.role, { font: 'Courier', size: 8.5, color: C.soft, after: 3, leading: 12 })
      ;[['Want', 'want'], ['Need', 'need'], ['Flaw', 'flaw'], ['Ghost', 'ghost'], ['Arc', 'arc'], ['Notes', 'notes']]
        .forEach(([label, key]) => L.field(label, charField(c, key), { labelW: 64 }))
      L.y -= 10
    })
  }

  // Open plot holes
  if (openHoles.length) {
    L.heading('Open plot holes')
    openHoles.forEach(h => {
      const text = h.description || h.title || ''
      if (!present(text)) return
      const sev = present(h.severity) ? `  (${h.severity})` : ''
      const lines = wrap(text + sev, 'Helvetica', 10, CONTENT_W - 14)
      lines.forEach((line, i) => {
        L.ensure(14.5)
        L.y -= 14.5
        if (i === 0) L.textLine(toCodes('•'), MARGIN_X, L.y + 3, 'Helvetica', 10, C.ink)
        L.textLine(line, MARGIN_X + 14, L.y + 3, 'Helvetica', 10, C.dark)
      })
      L.y -= 4
    })
  }

  // Footer on every page
  const total = L.pages.length
  L.pages.forEach((ops, i) => {
    ops.push(`${rgb(C.rule)} RG 0.5 w ${MARGIN_X} 46 m ${PAGE_W - MARGIN_X} 46 l S`)
    ops.push(`BT /F5 7.5 Tf ${rgb(C.soft)} rg ${MARGIN_X} 34 Td ${pdfString(toCodes(title.length > 60 ? title.slice(0, 57) + '...' : title))} Tj ET`)
    const pg = toCodes(`${i + 1} / ${total}`)
    ops.push(`BT /F5 7.5 Tf ${rgb(C.soft)} rg ${(PAGE_W - MARGIN_X - widthOf(pg, 'Courier', 7.5)).toFixed(2)} 34 Td ${pdfString(pg)} Tj ET`)
  })

  return serialize(L.pages, title)
}

function serialize(pages, title) {
  const objects = [] // index 0 => obj 1
  const add = body => { objects.push(body); return objects.length }

  const catalogId = add(null)
  const pagesId = add(null)
  const fontIds = {}
  Object.entries(FONT_KEYS).forEach(([name, key]) => {
    fontIds[key] = add(`<< /Type /Font /Subtype /Type1 /BaseFont /${name} /Encoding /WinAnsiEncoding >>`)
  })
  const fontDict = Object.entries(fontIds).map(([k, id]) => `/${k} ${id} 0 R`).join(' ')

  const pageIds = []
  pages.forEach(ops => {
    const stream = ops.join('\n')
    const contentId = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`)
    const pageId = add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << ${fontDict} >> >> /Contents ${contentId} 0 R >>`)
    pageIds.push(pageId)
  })
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`
  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`
  const infoId = add(`<< /Title ${pdfString(toCodes(title))} /Producer (Eve) /CreationDate (D:${new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14)}Z) >>`)

  // All content is 7-bit ASCII (non-ASCII bytes are octal-escaped), so string length == byte length.
  let out = '%PDF-1.4\n%âãÏÓ\n'
  const offsets = []
  objects.forEach((body, i) => {
    offsets.push(out.length)
    out += `${i + 1} 0 obj\n${body}\nendobj\n`
  })
  const xref = out.length
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  offsets.forEach(o => { out += `${String(o).padStart(10, '0')} 00000 n \n` })
  out += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R /Info ${infoId} 0 R >>\nstartxref\n${xref}\n%%EOF\n`

  const bytes = new Uint8Array(out.length)
  for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255
  return bytes
}

export function projectPdfFilename(project) {
  const base = String(project?.title || 'project').replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase()
  return `${base || 'project'}.pdf`
}
