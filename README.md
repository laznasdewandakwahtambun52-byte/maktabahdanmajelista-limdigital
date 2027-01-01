# Maktabah & Majelis Ta'lim Digital — Vercel + Supabase Ready

Paket ini sudah dikonfigurasi dengan kredensial Supabase Anda:
- **Supabase URL:** `https://xumdxqvkcfwuotzqxuqd.supabase.co`
- **Publishable Key:** `sb_publishable_2ZzXjw-XsKn4OVjr58C2Ag_yRCN-mNS`

## Isi Paket
1. `index.html` — Halaman utama aplikasi yang sudah terhubung ke `supabase-bridge.js`.
2. `supabase-bridge.js` — Jembatan REST API Supabase (otomatis override `MaktabahSync`).
3. `supabase_schema.sql` — Skema tabel (`app_state` dan `maktabah_items`) beserta policy RLS.
4. `migrate-from-gas.html` — Alat bantu migrasi data dari Google Apps Script ke Supabase.
5. `vercel.json` — Konfigurasi routing statis untuk Vercel.
6. `Code.gs` — File Google Apps Script cadangan untuk integrasi Google Sheets & Drive.

## Langkah Deploy ke Vercel
1. Jalankan isi file `supabase_schema.sql` di **Supabase Dashboard &rarr; SQL Editor**.
2. Upload/extract isi ZIP ini ke repositori GitHub Anda, lalu import ke **Vercel** (Framework Preset: **Other**).
3. Klik **Deploy**.
4. *(Opsional)* Buka `/migrate-from-gas.html` di situs Vercel Anda untuk memindahkan state lama dari GAS ke Supabase.
