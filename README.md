# Strukki

Aplikasi bagi tagihan sesuai pesanan. Foto struk dikirim ke server kecil ini, lalu server meminta Gemini API membacanya dengan API key milikmu. Dan kamu bisa mencobanya langsung disini https://patungan-nota.vercel.app

## Yang dibutuhkan
1. Node.js 22 atau lebih baru: https://nodejs.org
2. API key Gemini dari https://aistudio.google.com/apikey. Supaya tetap gratis, pakai proyek yang **tidak** mengaktifkan penagihan (billing).

## Cara A: di komputer sendiri
1. Jalankan `npm install`
2. Salin `.env.example` menjadi `.env`, lalu isi `GEMINI_API_KEY`
3. Jalankan `npm start`, lalu buka http://localhost:3000

## Cara B: di Vercel, supaya bisa dibuka dari HP
Jalankan satu per satu di folder ini:

1. `npx vercel login`
2. `npx vercel`
3. `npx vercel env add GEMINI_API_KEY --environment production`
4. `npx vercel --prod`

Setelah mengubah API key, jalankan langkah 4 lagi.

## Memasukkan struk
Tekan **Scan struk**, lalu pilih:
- **Foto struk** membuka kamera, satu foto sekali jepret.
- **Pilih dari galeri** bisa beberapa foto sekaligus (maksimal 5), cocok untuk struk panjang yang difoto per bagian.

## Jatah gratis
- Scan terbuka untuk umum: semua pengunjung memakai jatah yang sama, yaitu jatah API key kamu. Jangan aktifkan penagihan di proyek Google-nya.
- Batasnya ditentukan Google dan bisa berubah. Lihat angka untuk proyekmu di Google AI Studio.
- Kalau jatah `gemini-3.8-flash` habis, server mencoba `gemini-3.5-flash-lite`. Hasilnya diberi catatan supaya diperiksa lebih teliti.

## Privasi dan keamanan
- Di jatah gratis, Google dapat memakai foto dan hasilnya untuk mengembangkan produknya. Tutup nomor kartu, nama, dan data pribadi lain sebelum memotret.
- Jangan membagikan `.env` dan jangan menaruh API key di `public/index.html`.
- Server ini tidak menyimpan foto. Nota, kontak, dan rekening hanya ada di browser masing-masing.

## Isi folder
- `public/index.html`: aplikasinya
- `api/scan.js`: pembaca struk
- `server.js`: server untuk Cara A
- `vercel.json`: pengaturan untuk Cara B
