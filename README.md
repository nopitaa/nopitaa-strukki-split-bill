# Strukki

**Foto struknya, pilih siapa makan apa, lalu kirim tagihan tiap orang lewat WhatsApp.**

Aplikasi web untuk membagi tagihan makan bareng sesuai pesanan masing-masing, lengkap dengan diskon, servis, dan pajak. Struk dibaca dengan Gemini API.

**[Coba langsung di patungan-nota.vercel.app](https://patungan-nota.vercel.app)**

| Scan struk | Bagi per item | Kirim tagihan |
|:---:|:---:|:---:|
| <img src="docs/scan.png" width="250" alt="Kotak pilihan foto struk atau pilih dari galeri"> | <img src="docs/bagi.png" width="250" alt="Daftar item dengan tombol nama pemesan"> | <img src="docs/tagihan.png" width="250" alt="Tagihan tiap orang dengan isi pesan WhatsApp"> |

## Masalah yang diselesaikan

Sehabis makan bareng, membagi rata sering tidak adil, sedangkan menghitung per orang merepotkan karena ada diskon, servis, dan pajak. Strukki membaca struknya, membagi setiap biaya secara proporsional, lalu menyiapkan pesan tagihan yang tinggal dikirim.

## Fitur

- **Scan struk** dari kamera atau galeri, sampai 5 foto untuk struk panjang
- **Bagi per item dan porsi**, termasuk satu menu yang dimakan bersama
- **Diskon, servis, pajak, dan ongkir** dalam rupiah atau persen
- **Pemeriksa total** yang memberi tahu kalau hitungan berbeda dari struk
- **Pesan WhatsApp siap kirim** per orang atau rekap untuk grup, berisi rincian dan nomor rekening
- **Riwayat nota** beserta status lunas, kontak, dan beberapa rekening

## Cara kerja

```mermaid
flowchart LR
    A[Foto struk] --> B[Browser<br>potong dan kecilkan gambar]
    B --> C[Vercel Function<br>api/scan.js]
    C --> D[Gemini API]
    D -->|JSON sesuai skema| C
    C --> E[Browser<br>bagi tagihan]
    E --> F[Pesan WhatsApp]
```

## Keputusan teknis

**Jumlah tagihan selalu sama dengan total struk.** Membagi Rp10.000 untuk tiga orang menyisakan Rp1 kalau sekadar dibulatkan. Strukki menghitung dengan bilangan bulat dan membagikan sisanya memakai metode *largest remainder*, jadi tidak ada rupiah yang hilang. Pembulatan ke atas tersedia sebagai pilihan terpisah.

**API key tidak pernah sampai ke browser.** Foto dikirim ke fungsi server, dan hanya server yang memegang kuncinya.

**Hasil AI tidak langsung dipercaya.** Jawaban Gemini dibatasi dengan JSON Schema, totalnya dibandingkan dengan yang tertulis di struk, dan semua angka bisa dikoreksi.

**Tetap jalan saat model utama bermasalah.** Kalau jatah habis atau layanan sibuk, server mencoba model cadangan dan memberi catatan supaya hasilnya diperiksa lebih teliti.

**Struk panjang dipotong sebelum dikirim.** Potongannya dibuat sedikit tumpang tindih supaya tulisan tetap terbaca setelah gambar dikecilkan.

## Teknologi

| Bagian | Yang dipakai |
|---|---|
| Tampilan | HTML, CSS, dan JavaScript tanpa framework |
| Server | Node.js 22, Vercel Functions |
| AI | Gemini API lewat `@google/genai` |
| Penyimpanan | `localStorage` di browser |

## Menjalankan di komputer sendiri

Butuh Node.js 22 atau lebih baru dan [API key Gemini](https://aistudio.google.com/apikey).

```bash
npm install
```

Salin `.env.example` menjadi `.env`, isi `GEMINI_API_KEY`, lalu jalankan:

```bash
npm start
```

Buka http://localhost:3000.

<details>
<summary>Memasang di Vercel</summary>

```bash
npx vercel
npx vercel env add GEMINI_API_KEY --environment production
npx vercel --prod
```

Scan terbuka untuk semua pengunjung dan memakai jatah API key pemiliknya. Supaya tidak menimbulkan biaya, pakai proyek Google yang tidak mengaktifkan penagihan.

</details>

## Struktur folder

```text
public/index.html   Tampilan dan perhitungan
api/scan.js         Fungsi server pembaca struk
server.js           Server untuk menjalankan secara lokal
docs/               Tangkapan layar
```

## Privasi

Server tidak menyimpan foto. Nota, kontak, dan rekening hanya tersimpan di browser pengguna. Foto struk diproses Google Gemini, dan pada jatah gratis dapat dipakai Google untuk mengembangkan produknya. Peringatan ini juga tampil sebelum pengguna memotret.

## Keterbatasan

- Data tidak tersinkron antarperangkat dan hilang kalau data browser dihapus.
- Ketelitian scan bergantung pada kualitas foto, jadi hasilnya perlu dicocokkan dengan struk.
- Belum ada batas scan per pengunjung, sehingga jatah gratis bisa habis dipakai bersama.

## Pembuat

Dibuat oleh [nopitaa](https://github.com/nopitaa) dengan bantuan Claude Code sebagai asisten pemrograman.
