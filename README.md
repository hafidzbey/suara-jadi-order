<p align="center">
  <img src="assets/logo.svg" alt="SuaraJadiOrder logo" width="640">
</p>

<h1 align="center">SuaraJadiOrder</h1>
<p align="center"><strong>Voice note berantakan. Pesanan jadi rapi.</strong></p>
<p align="center">
  <img alt="Status" src="https://img.shields.io/badge/status-prototype%20approved-064E3B">
  <img alt="Founder" src="https://img.shields.io/badge/founder-Abdulloh%20Hafidz-111827">
</p>

## Status

**Prototipe parser transkrip — disetujui Bos sebagai sample #1 (22 Des 2026).** Flow inti bekerja di browser: tempel transkrip voice note, keluar pesanan terstruktur yang bisa diedit, invoice, dan draft follow-up WhatsApp. Transkripsi suara asli (AssemblyAI) **belum terhubung**; belum ada akun seller, backend, user aktif, atau penjualan.

Kode prototipe ada di `index.html` — satu file mandiri, buka langsung di browser, tanpa backend dan tanpa API key.

## Masalah

Seller UMKM menerima pesanan lewat voice note dan chat WhatsApp. Voice note panjang harus didengarkan ulang, item, jumlah, dan alamat tersebar, sehingga salah kirim dan follow-up yang lupa menjadi biaya harian.

## Untuk siapa

Seller UMKM Indonesia (kuliner, fashion, produk rumahan) dengan 10–100 pesanan per hari yang rekapnya masih manual.

## Flow MVP

1. Seller forward/upload voice note pesanan (MVP: mulai dari transkrip).
2. Transkrip diubah menjadi pesanan terstruktur: item, jumlah, harga, nama pembeli, alamat, catatan.
3. Seller cek dan edit hasil — semua field bisa diubah, total terhitung otomatis.
4. Invoice rapi dan draft follow-up WhatsApp siap copy/kirim.

## Fitur & arah produk

- Parser transkrip Bahasa Indonesia di browser (termasuk format jumlah-dulu dan angka kata).
- Tiga contoh siap klik: kopi & bahan, kue & snack, fashion.
- Edit penuh: stepper jumlah, harga satuan, tambah/hapus item, ongkir.
- Invoice dan draft follow-up bisa dicopy dan didownload sebagai .txt.
- Label jujur di halaman soal batas demo — tidak pura-pura AI.

## Roadmap

- [ ] Interview 10 seller dari jaringan opt-in, 5 jadi beta.
- [ ] MVP voice asli: upload audio → transkripsi → parser → akun seller.
- [ ] Riwayat pesanan dan katalog harga per toko.
- [ ] Bundel dengan AdminRapi Chat untuk seller yang sama.

## Catatan stack produk ini

Prototipe saat ini: satu file HTML/CSS/JS mandiri di `index.html`, tanpa backend dan tanpa API key. Target MVP: transkripsi voice (AssemblyAI) sebagai inti, parser pesanan, akun seller, riwayat pesanan.

## Tech Stack & Architecture

> Status jujur: bagian ini adalah **arsitektur target / rencana integrasi**. Kode di repo ini belum tentu sudah memakai stack di bawah — lihat bagian Status untuk kondisi sebenarnya. Tidak ada klaim integrasi yang belum terjadi.

| Lapisan | Pilihan target | Catatan |
|---|---|---|
| Frontend | Next.js + TypeScript | App Router, server components bila cocok |
| UI | shadcn/ui + Tailwind CSS | Komponen dimiliki sendiri di repo, bukan black box |
| Autentikasi | Better Auth (pilihan utama) | Clerk dicatat sebagai alternatif bila kebutuhan berubah |
| Backend & data | Supabase (Postgres + Storage) | Row Level Security wajib aktif di semua tabel user |
| Deploy | Vercel dan/atau Cloudflare | Dipilih per produk berdasarkan kebutuhan edge/storage |
| Email transaksional | Resend (rencana) | Hanya setelah domain pengirim terverifikasi |

Kode integrasi Supabase sudah ada di repo ini dan siap dihubungkan nanti: `src/lib/supabase/client.ts` (browser client, anon key, aman mode demo tanpa env), `src/lib/supabase/server.ts` (server client, service role hanya di server), `src/lib/env.ts` (validasi env: demo vs production), dan `supabase/migrations/0001_init.sql` (tabel inti produk ini + `owner_id` + RLS default-deny + policy owner-only). Langkah menghubungkan project ada di [docs/SUPABASE.md](docs/SUPABASE.md). **Belum ada project Supabase live yang terhubung ke repo ini.**

Prinsip: rahasia hanya lewat environment variables (lihat `.env.example`, tanpa nilai), tidak ada secret di repo, dan setiap tabel Supabase yang menyimpan data user wajib RLS sebelum dipakai produksi.

## Brand

| Elemen | Detail |
|---|---|
| Nama | SuaraJadiOrder (working title — menunggu cek brand/trademark final sebelum peluncuran komersial) |
| Tagline | Voice note berantakan. Pesanan jadi rapi. |
| Logo | `assets/logo.svg` — mark geometris original + wordmark, terbaca di ukuran kecil |
| Warna utama | `#064E3B` |
| Warna aksen | `#A3E635` |
| Warna latar lembut | `#ECFDF5` |
| Tipografi | Headline: sans-serif geometris tebal (Inter/Plus Jakarta Sans). Body: Inter. Angka invoice: tabular nums agar total mudah dibaca. |
| Voice/tone | Bahasa Indonesia membumi, langsung ke hasil. Janji kecil yang bisa dibuktikan: rapi dalam hitungan detik, bukan otomasi ajaib. |

## Founder

Dibangun oleh **Abdulloh Hafidz** (Hafidz Dev) — full-stack developer & SEO dari Indonesia.
Portfolio: [abdullohhafidz.web.id](https://abdullohhafidz.web.id)

Produk ini bagian dari portofolio 10 produk yang dibangun bertahap dengan prinsip:
produk benar-benar dipakai user nyata dulu, baru fitur dan credit menyusul.
Angka user/penjualan hanya dilaporkan apa adanya — nol disebut nol.

## Lisensi

All rights reserved — prototype, not open source. Kode dan brand di repo ini milik Abdulloh Hafidz; repo publik untuk transparansi build-in-public, bukan lisensi penggunaan.
