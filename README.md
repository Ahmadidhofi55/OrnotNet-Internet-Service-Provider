🚀
OrnotNet Landing Page
!
Halo! Selamat datang di
OrnotNet Landing Page
. Ini pada dasarnya proyek web keren yang pakai Next.js, dibikin responsif pakai Tailwind CSS, plus ditambahin komponen UI interaktif dari Flowbite dan beberapa animasi keren.
Cek Langsung Demonya:
$$Tautkan ke Vercel/Netlify Anda Di Sini$$
✨ Fitur Kerennya
Pakai Next.js 14: Jelas pakai App Router terbaru dong, biar ngebut dan Server-Side Rendering (SSR)-nya oke.
Ngasih Style Gampang: Pakai Tailwind CSS, jadi nggak perlu pusing nulis CSS dari nol. Cepat dan konsisten!
Komponen UI Lengkap: Udah ada Flowbite sama Flowbite-React, jadi tinggal pakai aja komponen kayak dropdown, modal, atau carousel.
Ada Mode Gelap: Pastinya! Gampang banget nge-setelnya langsung di tailwind.config.ts dan app/globals.css.
Animasi Mantap:
Animasi Pas Scroll (AOS): Ada efek fade dan slide halus pas halaman di-scroll. Ini pakai wrapper AosProvider khusus biar aman di Next.js.
tailwindcss-animate: Buat animasi-animasi kecil yang manis (kayak fade-in, slide-in) pas ada interaksi di komponen.
💻 Teknologi yang Dipakai
Next.js - Framework React
React - Library UI
TypeScript - Pengetikan Statis
Tailwind CSS - Framework CSS
Flowbite - Library Komponen berbasis Tailwind
Flowbite-React - Komponen React untuk Flowbite
AOS (Animate On Scroll) - Library untuk animasi saat scroll
tailwindcss-animate - Plugin animasi Tailwind
🔧 Mau Coba Jalanin?
Gampang kok! Ikuti langkah-langkah ini buat jalanin proyeknya di komputer kamu.
Yang Kamu Butuhin:
Cuma dua hal ini kok:
Node.js (versi 18.0 ke atas ya)
npm (atau yarn / pnpm, terserah enaknya kamu)
Cara Install
Clone repo-nya:
git clone [https://github.com/](https://github.com/)[username-anda]/[nama-repo-anda].git


Masuk ke foldernya:
cd [nama-repo-anda]


Install semua bahan-bahannya:
(Ini bakal nginstal semua yang dibutuhin: Next.js, React, Tailwind, Flowbite, AOS, dll.)
npm install

(atau yarn install / pnpm install)
Jalanin Server Dev-nya
Buat jalanin server-nya di lokal:
npm run dev


Buka http://localhost:3000 di browser kamu buat lihat hasilnya. Halamannya bakal otomatis ke-refresh sendiri kalau kamu ada ubah kode.
🧭 Struktur Proyek (Biar Nggak Bingung)
Ini gambaran singkat file-file pentingnya dan gunanya buat apa:
.
├── /app
│   ├── /layout.tsx     # Layout utama.
│   │                   # └ Di sini kita bungkus pakai <AosProvider> biar AOS jalan.
│   ├── /page.tsx       # Halaman utama kamu.
│   │                   # └ Di sini tempatnya pakai animasi AOS (cth: data-aos="fade-up").
│   └── /globals.css    # CSS global kamu.
│                       # └ Isinya arahan @tailwind yang wajib itu.
│                       # └ Variabel warna :root dan .dark juga di sini.
│
├── /components
│   └── /AosProvider.tsx# Komponen WAJIB "use client" buat AOS.
│                       # └ Tugasnya nge-jalanin AOS.init() dengan aman di browser.
│
├── tailwind.config.ts  # Konfigurasi Tailwind kamu.
│                       # └ Tempat daftarin plugin: flowbite dan tailwindcss-animate.
│                       # └ Ngasih tahu Tailwind di mana nyari kelas Flowbite-React.
│
├── next.config.mjs     # Konfigurasi Next.js (biasanya sih standar aja).
└── package.json        # Daftar semua 'bahan-bahan' proyek (npm).


📜 Lisensi
Proyek ini pakai Lisensi MIT. Artinya? Cek aja file LICENSE (kalau ada) buat info lengkapnya.
