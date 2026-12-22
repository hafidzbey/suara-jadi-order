import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { env, isSupabaseConfigured } from "../env";

/**
 * Browser client Supabase — HANYA anon key.
 *
 * Pada pola Better Auth portofolio ini, client idealnya tidak query
 * database langsung; data bisnis lewat server actions/API routes yang
 * memvalidasi session. Client ini disediakan untuk kebutuhan terbatas
 * (mis. Storage signed upload yang sudah diotorisasi server, realtime
 * publik) dan hanya aman bila RLS default-deny aktif di semua tabel.
 *
 * Mode demo (env kosong): return null. UI wajib menangani null sebagai
 * status demo, bukan error.
 */

let browserClient: SupabaseClient | null = null;

export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) {
    return null;
  }

  if (!browserClient) {
    browserClient = createClient(
      env.NEXT_PUBLIC_SUPABASE_URL as string,
      env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string,
    );
  }

  return browserClient;
}
