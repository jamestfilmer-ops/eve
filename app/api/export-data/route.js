import { createClient } from '@supabase/supabase-js'

// GET /api/export-data — downloads everything the signed-in user has stored in Eve as JSON.
// Runs with the user's own token, so row-level security limits it to their rows.
// Backs the "Export my data" promise in the Privacy Policy.
const TABLES = [
  { table: 'projects',      by: 'user_id' },
  { table: 'ideas',         by: 'user_id' },
  { table: 'characters',    by: 'project' },
  { table: 'scenes',        by: 'project' },
  { table: 'plot_holes',    by: 'project' },
  { table: 'themes',        by: 'project' },
  { table: 'session_beats', by: 'project' },
  { table: 'world_elements', by: 'project' },
]

export async function GET(request) {
  const token = request.headers.get('authorization')?.split('Bearer ')[1]
  if (!token) return Response.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false } }
  )
  const { data: { user } } = await supabase.auth.getUser(token)
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 })

  const out = {
    exported_at: new Date().toISOString(),
    account: { id: user.id, email: user.email, created_at: user.created_at },
  }
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, bio, plan, writing_medium, writing_stage, created_at, updated_at')
    .eq('id', user.id)
    .single()
  out.profile = profile || null

  const { data: projects } = await supabase.from('projects').select('id').eq('user_id', user.id)
  const projectIds = (projects || []).map(p => p.id)

  for (const { table, by } of TABLES) {
    let q = supabase.from(table).select('*')
    if (by === 'user_id') q = q.eq('user_id', user.id)
    else if (projectIds.length) q = q.in('project_id', projectIds)
    else { out[table] = []; continue }
    const { data, error } = await q
    out[table] = error ? { error: 'not available' } : data
  }

  return new Response(JSON.stringify(out, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="eve-export-${new Date().toISOString().slice(0, 10)}.json"`,
      'Cache-Control': 'no-store',
    },
  })
}
