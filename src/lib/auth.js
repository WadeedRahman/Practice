import { createClient } from '@supabase/supabase-js'

export function initSupabase() {
  const supabaseUrl = window.SUPABASE_URL
  const supabaseAnonKey = window.SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Supabase environment variables not set')
  }

  return createClient(supabaseUrl, supabaseAnonKey)
}
