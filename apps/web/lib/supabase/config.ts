export function supabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && publishableKey ? { url, publishableKey } : null;
}

// The preview runs DemoForge in a cross-site iframe, where browsers drop SameSite=Lax
// cookies. SameSite=None requires Secure, which localhost also accepts.
export const authCookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: "none" as const,
};
