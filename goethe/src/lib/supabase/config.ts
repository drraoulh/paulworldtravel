// Public Supabase settings (safe in the browser: access is enforced by row level security).
// Same project as the TCF site: the login is shared, the Goethe data lives in goethe_* tables.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';
export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);
