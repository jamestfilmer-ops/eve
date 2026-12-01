import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase env vars:', { supabaseUrl: !!supabaseUrl, supabaseAnonKey: !!supabaseAnonKey })
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Reads the signed-in user from the locally stored session: no network round trip.
// Same return shape as supabase.auth.getUser(), so it is a drop-in for client pages.
// Row-level security still protects every query; API routes must keep verifying the
// token with auth.getUser(token).
export async function getSessionUser() {
  const { data, error } = await supabase.auth.getSession()
  return { data: { user: data?.session?.user ?? null }, error }
}
