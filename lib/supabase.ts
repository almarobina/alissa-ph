"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Galing sa .env.local (o sa Environment Variables ng Vercel).
// Kapag wala ang mga ito, gagana pa rin ang app pero nakatago ang login at leaderboard.
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let client: SupabaseClient | null = null;

/** Ang Supabase client, o null kung hindi naka-setup o nasa server. */
export function getSupabase(): SupabaseClient | null {
  if (typeof window === "undefined" || !URL || !KEY) return null;
  if (!client) {
    try {
      client = createClient(URL, KEY, {
        auth: { flowType: "pkce", persistSession: true, detectSessionInUrl: true, autoRefreshToken: true },
      });
    } catch {
      client = null;
    }
  }
  return client;
}
