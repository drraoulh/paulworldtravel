// Public Supabase settings (safe in the browser: access is enforced by row level security).
// The Italian site's own Supabase project: its logins and data are separate from the other sites.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';
export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);
