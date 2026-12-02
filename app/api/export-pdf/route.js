import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { buildProjectPdf, projectPdfFilename } from '../../../lib/projectPdf'

// The app now builds the PDF in the browser (see OverviewTab in app/projects/[id]/page.js).
// This route stays for any caller that still POSTs here, and uses the same builder.

// Verify the caller's Supabase JWT — returns the authenticated user or null
async function getAuthUser(request) {
  const token = request.headers.get('authorization')?.split('Bearer ')[1]
  if (!token) return null
  const { data: { user } } = await createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ).auth.getUser(token)
  return user ?? null
}

export async function POST(request) {
  try {
    // ── Auth: trust the session, never the body ──────────────────
    const user = await getAuthUser(request)
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const userId = user.id   // verified server-side — ignore any userId in body

    const { projectId } = await request.json()
    if (!projectId) {
      return NextResponse.json({ error: 'Missing projectId' }, { status: 400 })
    }

    // Service-role client only for reading — ownership enforced by the query filter
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    )

    const [projRes, charRes, sceneRes, holeRes] = await Promise.all([
      supabase.from('projects').select('*').eq('id', projectId).eq('user_id', userId).single(),
      supabase.from('characters').select('*').eq('project_id', projectId).order('created_at'),
      supabase.from('scenes').select('*').eq('project_id', projectId).order('act_number').order('order_index'),
      supabase.from('plot_holes').select('*').eq('project_id', projectId).order('created_at'),
    ])

    if (projRes.error || !projRes.data) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    const project    = projRes.data
    const characters = charRes.data  || []
    const scenes     = sceneRes.data || []
    const plotHoles  = holeRes.data  || []

    // Built with the dependency-free writer in lib/projectPdf.js. The previous
    // version shelled out to python3 + ReportLab, which Vercel does not provide.
    const bytes = buildProjectPdf({ project, characters, scenes, plotHoles })
    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${projectPdfFilename(project)}"`,
      },
    })

  } catch (err) {
    console.error('Export error:', err)
    return NextResponse.json({ error: 'PDF generation failed' }, { status: 500 })
  }
}
