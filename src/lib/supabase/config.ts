/** True only when both public Supabase values are filled in. Until then the site runs without a database. */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
export const mediaUrl = (path: string) => `${supabaseUrl}/storage/v1/object/public/project-media/${path}`;
