# Dwiyana Dharmayasa — Portfolio Website (2026)

Website portfolio bilingual (`EN | ID`) yang dibangun dengan **React + Vite + Tailwind CSS v4** mengikuti identitas visual *Portfolio 2026* (Pure White `#FFFFFF`, Deep Charcoal `#1E1E24`, Electric Pastel Yellow `#F4FF7D`, tipografi `Plus Jakarta Sans` + `Inter`).

## Cara Menjalankan di Lokal

```bash
npm install
npm run dev
```

## Cara Update Konten (Tanpa Ngoprek Kode UI)

1. **Edit Teks, Proyek, Link Video/Musik, atau Sosmed:**
   - Buka [`src/data/portfolio.ts`](src/data/portfolio.ts).
   - Isi `SOCIAL_LINKS` untuk menambahkan LinkedIn / Instagram / Behance.
   - Ganti shortlink `https://q.me-qr.com/...` dengan URL asli Instagram Reels, YouTube, atau link musik *The Last Boulevard* kapan saja.
2. **Ganti Gambar dengan Export Mentah Figma/Canva:**
   - Cukup timpa file dengan nama yang sama di dalam folder `public/images/`.
3. **Update File PDF Unduhan:**
   - Ganti file `public/Dwiyana-Dharmayasa-Portfolio-2026.pdf` (usahakan ukuran `< 5 MB`).

## Deploy Gratis (\$0) ke Vercel

1. Buat atau buka repository GitHub khusus portfoliomu (misalnya `dwiyanass/my-portfolio`), lalu salin isi folder `portfolio-web/` ini ke root repo tersebut dan push ke branch `main`.
2. Login ke [vercel.com](https://vercel.com) menggunakan akun GitHub (gratis \$0, tanpa kartu kredit).
3. Klik **Add New → Project**, pilih repository `dwiyanass/my-portfolio` (atau jika masih memakai `dwiyanass/idea-crafting`, cukup set **Root Directory** ke `portfolio-web`).
4. Biarkan preset default **Vite** (`npm run build`, output `dist`), lalu klik **Deploy**.
5. Dalam ±1 menit, website portfolio langsung aktif dengan HTTPS gratis dan otomatis update setiap kali kamu push perubahan baru!
