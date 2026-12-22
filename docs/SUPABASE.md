# Menghubungkan Supabase + Better Auth (nanti, saat mau live)

Kode integrasi di repo SuaraJadiOrder ini (`src/lib/supabase/`, `src/lib/env.ts`,
`supabase/migrations/`) siap dipakai **tanpa project Supabase live**. Aplikasi jalan dalam mode demo selama env
kosong (`isSupabaseConfigured = false`). Dokumen ini langkah menghubungkannya
nanti, satu produk dulu, bukan semua sekaligus.

## 1. Buat project Supabase

1. Login ke supabase.com dengan akun Bos, buat project baru untuk produk
   yang mau live. Rekomendasi portofolio: satu project per produk live,
   produk belum live tidak dibuatkan project.
2. Pilih region terdekat user (Singapore untuk Indonesia), simpan password
   database di password manager Bos — tidak lewat chat, tidak di repo.
3. Catat batas free tier saat itu juga (project tidak aktif bisa di-pause,
   aturan komersial bisa berubah): cek sebelum deploy.

## 2. Ambil kredensial dari dashboard

Di dashboard project → Settings → API dan Database:

| Variabel | Sumber | Boleh ke client? |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL | Ya |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon public key | Ya, hanya bila RLS default-deny aktif |
| `SUPABASE_SERVICE_ROLE_KEY` | service_role key | **Tidak pernah** — server-only, melewati RLS |
| `DATABASE_URL` | Connection string Postgres (pooler untuk serverless) | **Tidak pernah** — server-only |
| `BETTER_AUTH_SECRET` | Generate acak minimal 32 karakter | **Tidak pernah** — server-only |
| `BETTER_AUTH_URL` | URL publik aplikasi (mis. https://produk.example) | Ya |

## 3. Isi environment

1. Salin `.env.example` di repo ini menjadi `.env.local`.
2. Isi nilai asli hanya di `.env.local` (pastikan masuk `.gitignore`) dan
   di dashboard hosting (Vercel/Cloudflare) per environment:
   development, preview, production terpisah.
3. Secret dimasukkan Bos lewat dashboard/secure entry, tidak lewat chat.
4. Restart dev server. Mode demo mati otomatis begitu semua env Supabase
   terisi; production tanpa env lengkap gagal start dengan pesan menyebut
   variabel yang kurang.

## 4. Jalankan migrasi

Urutan penting: tabel Better Auth dulu, lalu tabel bisnis.

1. Jalankan migrasi/CLI Better Auth terhadap `DATABASE_URL` untuk membuat
   tabel `user`, `session`, `account`, `verification`. Cek dokumentasi
   versi Better Auth yang terpasang; sesuaikan adapter bila memakai ORM.
2. Jalankan `supabase/migrations/0001_init.sql` (sudah disesuaikan untuk produk ini,
   tetap review sebelum menjalankan) lewat Supabase SQL Editor, atau CLI:

   ```bash
   supabase link --project-ref <project-ref>
   supabase db push
   ```

3. Migrasi berikutnya selalu file baru berversi di `supabase/migrations/`,
   tidak edit skema manual di dashboard tanpa file migrasi.
4. Aktifkan RLS tanpa policy publik pada tabel Better Auth.

## 5. Verifikasi RLS dan otorisasi dengan dua user

Wajib sebelum live, memakai dua akun uji berbeda (User A dan User B):

- [ ] User A membuat data; User A bisa membaca/mengubah/menghapus datanya.
- [ ] User B tidak bisa membaca data User A lewat UI, API route, maupun
      query client langsung dengan anon key.
- [ ] Mengganti ID di URL/body ke ID milik User A saat login sebagai
      User B menghasilkan 404/kosong, bukan data User A.
- [ ] Anon key tanpa login tidak bisa membaca tabel bisnis apa pun.
- [ ] Service role key tidak muncul di bundle client (cek build output /
      network tab) dan tidak ada secret di repo (secret scanning hijau).
- [ ] File user di Storage bucket privat; akses hanya signed URL dari
      server setelah cek otorisasi.

## 6. Checklist sebelum live

- [ ] Email verifikasi + reset password terhubung ke layanan email
      transaksional dengan domain pengirim milik Bos.
- [ ] Rate limit endpoint auth dan endpoint AI aktif.
- [ ] CI hijau: lint, typecheck, test flow inti, build, secret scan.
- [ ] Preview deployment per PR direview mobile (390px) + desktop.
- [ ] Env production terpisah dari preview; database production tidak
      dipakai coba-coba.
- [ ] Backup/rollback jelas: rollback kode ke deployment sebelumnya,
      skema diperbaiki migrasi maju.
- [ ] README repo diperbarui: status integrasi jujur (live/demo),
      cara jalan lokal, env yang dibutuhkan (nama saja).

## Batas paket ini

Kode ini pola integrasi yang siap disalin dan disesuaikan. Tanpa project
Supabase live, koneksi asli, migrasi, dan perilaku RLS **belum teruji**
terhadap database nyata — verifikasi langkah 5 di atas adalah buktinya,
bukan dokumen ini.
