import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { env, isSupabaseConfigured } from "../env";

/**
 * Server client Supabase dengan service role key.
 *
 * PERINGATAN KEAMANAN — baca sebelum memakai:
 * - Service role MELEWATI Row Level Security. Query dari client ini
 *   bisa membaca/menulis data SEMUA user.
 * - Karena itu otorisasi WAJIB dicek di server pada setiap query:
 *   filter owner_id / tenant_id berasal dari session Better Auth,
 *   tidak pernah dari input client. Lihat src/lib/db/queries.example.ts.
 * - File ini server-only. Guard di bawah melempar error bila sampai
 *   terimpor di browser, dan `import "server-only"` membuat build
 *   Next.js gagal bila bocor ke komponen client.
 *
 * Mode demo (env kosong): return null supaya aplikasi tetap jalan
 * tanpa project Supabase live.
 */

let serverClient: SupabaseClient | null = null;

export function getSupabaseServerClient(): SupabaseClient | null {
  if (typeof window !== "undefined") {
    throw new Error(
      "getSupabaseServerClient() dipanggil di browser. Service role key tidak boleh pernah sampai ke client.",
    );
  }

  if (!isSupabaseConfigured) {
    return null;
  }

  if (!serverClient) {
    serverClient = createClient(
      env.NEXT_PUBLIC_SUPABASE_URL as string,
      env.SUPABASE_SERVICE_ROLE_KEY as string,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      },
    );
  }

  return serverClient;
}
