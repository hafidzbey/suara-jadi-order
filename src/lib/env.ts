import { z } from "zod";

/**
 * Validasi environment untuk integrasi Supabase + Better Auth.
 *
 * Pola portofolio 10 produk Abdulloh Hafidz:
 * - Mode demo (development tanpa env Supabase): aplikasi tetap jalan,
 *   `isSupabaseConfigured = false`, fitur data/auth menampilkan status demo.
 * - Production: env wajib yang kurang membuat aplikasi gagal start dengan
 *   pesan jelas menyebut NAMA variabel yang kurang — tidak pernah nilainya.
 *
 * Catatan Next.js: variabel NEXT_PUBLIC_ harus dirujuk statis seperti di
 * bawah supaya ikut ter-bundle ke client. Variabel tanpa prefix itu
 * server-only dan tidak boleh diimpor dari komponen client.
 */

const optionalString = z
  .string()
  .trim()
  .optional()
  .transform((value: string | undefined) => (value ? value : undefined));

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  // Boleh terbaca browser. Anon key aman di client HANYA bila RLS
  // default-deny aktif di semua tabel (lihat supabase/migrations).
  NEXT_PUBLIC_SUPABASE_URL: optionalString,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: optionalString,

  // Server-only. Service role melewati RLS — tidak pernah ke client,
  // tidak pernah diawali NEXT_PUBLIC_.
  SUPABASE_SERVICE_ROLE_KEY: optionalString,

  // Koneksi Postgres Supabase untuk Better Auth + query server.
  DATABASE_URL: optionalString,

  // Server-only. Secret session Better Auth, minimal 32 karakter acak.
  BETTER_AUTH_SECRET: optionalString,
  BETTER_AUTH_URL: optionalString,
});

export type Env = z.infer<typeof envSchema>;

const parsed = envSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  DATABASE_URL: process.env.DATABASE_URL,
  BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
  BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
});

if (!parsed.success) {
  const issues = parsed.error.issues
    .map((issue: { path: (string | number)[] }) => issue.path.join("."))
    .join(", ");
  throw new Error(`Environment tidak valid pada variabel: ${issues}`);
}

export const env: Env = parsed.data;

const SUPABASE_VARS = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "DATABASE_URL",
] as const;

const AUTH_VARS = ["BETTER_AUTH_SECRET", "BETTER_AUTH_URL"] as const;

function missingVars(names: readonly (keyof Env)[]): string[] {
  return names.filter((name) => !env[name]).map((name) => String(name));
}

/** True hanya bila semua env Supabase terisi. False = mode demo. */
export const isSupabaseConfigured: boolean =
  missingVars(SUPABASE_VARS).length === 0;

/** True hanya bila env Better Auth terisi. */
export const isAuthConfigured: boolean = missingVars(AUTH_VARS).length === 0;

export const missingSupabaseVars: string[] = missingVars(SUPABASE_VARS);
export const missingAuthVars: string[] = missingVars(AUTH_VARS);

const isProduction = env.NODE_ENV === "production";

if (isProduction && (!isSupabaseConfigured || !isAuthConfigured)) {
  const missing = [...missingSupabaseVars, ...missingAuthVars].join(", ");
  throw new Error(
    `Production membutuhkan environment lengkap. Variabel yang belum diisi: ${missing}. ` +
      "Isi lewat dashboard hosting / .env.local, jangan commit nilai asli ke repo.",
  );
}
