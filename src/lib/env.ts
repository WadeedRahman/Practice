export function required(v: string | undefined, name: string) {
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
}

export const VITE_SUPABASE_URL = required(import.meta.env.VITE_SUPABASE_URL, "VITE_SUPABASE_URL");
export const VITE_SUPABASE_ANON_KEY = required(import.meta.env.VITE_SUPABASE_ANON_KEY, "VITE_SUPABASE_ANON_KEY");
