# Design System — Kopi Kala (Storytelling & Lightspeed Revamp)

Dokumen ini mendefinisikan panduan identitas visual, tipografi, palet warna, ornamen organik, serta koreografi animasi premium berkecepatan tinggi yang diterapkan pada situs **Kopi Kala**.

---

## 1. Identitas Visual

* **Industri**: Food & Beverage / Café / Coffee Shop Premium
* **Tone**: Modern Editorial, Warm Tactile, Luxury Storytelling
* **Energy**: Bold, Organic, Welcoming, Premium
* **Karakteristik Utama**: Struktur asimetris modern yang dipadukan dengan aksen organik berupa material tekstur sobekan kertas buatan tangan (*hand-torn Bezier*), elemen melayang dinamis, latar belakang bernafas (*dreamy breathing orbs*), dan kontras visual bertema gelap-terang yang elegan.

---

## 2. Tipografi Premium

Sistem tipografi menggunakan Next.js Font Optimization untuk memecah ketergantungan melingkar (*circular font reference*), dipetakan ke dalam variabel Tailwind berikut:

* **Display Font** (`--font-jakarta`): `'Plus Jakarta Sans', sans-serif` — Digunakan untuk headings yang ekspresif, tebal, dan bernuansa modern geometric.
* **Body Font** (`--font-inter`): `'Inter', sans-serif` — Mengatur seluruh keterbacaan teks deskripsi, formulir, dan menu dengan spasi baris yang longgar.
* **Editorial Accent Font** (`--font-playfair`): `'Playfair Display', serif` — Digunakan sebagai aksen tulisan miring (*italicized styling*) pada sub-judul cerita untuk menghidupkan vibe editorial majalah mewah.

### Skala Tipografi Utama
* **Headline Hero**: `text-[48px] md:text-[64px] font-extrabold leading-[1.1] tracking-tight`
* **Section Headings**: `text-[32px] md:text-[40px] font-extrabold leading-tight`
* **Card Titles**: `text-lg font-bold text-[#1E1B18]`
* **Body Descriptions**: `text-sm md:text-base leading-relaxed text-zinc-400` / `#707070`
* **Labels & Badges**: `text-xs font-bold uppercase tracking-wider`

---

## 3. Palet Warna Harmonis

```css
:root {
  /* Background & Themes */
  --color-bg-dark: #1E1B18;         /* Hitam kopi tua (Hero & Footer background) */
  --color-bg-light: #FFFFFF;        /* Putih bersih (Menu & Form background) */
  --color-bg-cream: #FFF0D4;        /* Krem pasir hangat (About Us background) */
  --color-bg-card: #FFFFFF;         /* Putih solid untuk background card menu */

  /* Text Colors */
  --color-text-light: #FFFFFF;      /* Teks putih untuk area background gelap */
  --color-text-dark: #1E1B18;       /* Teks hitam kopi untuk area terang */
  --color-text-muted: #707070;      /* Abu-abu redup untuk deskripsi sekunder */

  /* Accent Colors */
  --color-accent-primary: #FF8100;  /* Oranye vibrant untuk CTA utama & sorotan teks */
  --color-accent-secondary: #A16207;/* Emas kecokelatan/deep gold untuk hover state */
  --color-border-subtle: #E5E7EB;   /* Abu-abu super tipis untuk input border */
}
```

---

## 4. Ornamen Sobekan Kertas & Batasan Transisi (`TornPaper.tsx`)

Aksen organik dirancang secara unik untuk meninggalkan bentuk segitiga mesin yang kaku:
* **Organic Bezier Path**: Menggunakan deret kurva Bezier Kubik (`C` anchors) acak dengan variasi ketinggian bukit dan lembah yang dinamis, mensimulasikan kertas daur ulang yang disobek dengan tangan.
* **Double-Layer Tactility**: Menghadirkan lapisan oranye semi-transparan kedua (`fill-[#FF8100]/15`) dengan pergeseran vertikal `5px` untuk menggambarkan serat-serat kayu (*deckled edges*) asli.
* **Penyelarasan Warna Transisi (About ➡️ Gallery)**:
  * Sobekan kertas di dasar `AboutSection.tsx` diselaraskan ke warna **`fill-[#1E1B18]`** agar membaur serasi ke Galeri gelap di bawahnya.
  * Menghapus komponen kertas sobek `<TornPaper />` di bagian atas `GallerySection.tsx` untuk melenyapkan penumpukan ganda (*double-tear overlay clash*) yang mengganggu estetika.
* **Borderless Transition above Footer**: Transisi di atas footer sengaja dibuat tanpa sekat pembatas (`border-t` dihapus, `<TornPaper />` dihilangkan) agar area reservasi yang terang memudar alami secara sinematik ke dalam area gelap footer.

---

## 5. Arsitektur Performa Lightspeed & Gambar Asinkron

Untuk menjamin kenyamanan akses berkecepatan tinggi tanpa lag atau penurunan FPS (Frame Per Second), situs menerapkan optimasi performa puncak:
* **Static High-Resolution Hero Backdrop**: Mengganti video streaming besar yang memakan kuota jaringan dengan **gambar statis** rustic coffee counter estetik Unsplash (`opacity-45`). Ini melenyapkan composite & repaint overhead GPU/CPU di latar belakang halaman.
* **LCP (Largest Contentful Paint) Priority**:
  * Menambahkan atribut **`loading="eager" fetchPriority="high" decoding="async"`** pada aset utama gelas kopi splashing di Hero. Ini memaksa browser langsung memuat gambar esensial tersebut secara asinkron tanpa menunda rendering komponen lainnya.
* **Pemuatan Gambar Tertunda Massal (`loading="lazy"`)**:
  * Seluruh aset gambar sekunder di bawah halaman (`AboutSection`, `MenuSection`, `GallerySection`) dikonfigurasi dengan `loading="lazy"` dan `decoding="async"`. Gambar hanya akan diunduh ketika berada di layar pandang (*viewport*) pengguna.

---

## 6. Koreografi Animasi Snappy & Storytelling

Seluruh section dianimasikan menggunakan kurva Bezier pelambatan mewah kustom:
```typescript
const storyEase: [number, number, number, number] = [0.16, 1, 0.3, 1];
```

### Variasi Tema Koreografi Tiap Section:

1. **Hero Section (`HeroSection.tsx` — Snappy Waltz Entry & Float)**:
   * **Animasi Masuk Cepat**: Durasi luncuran dikompresi dari lambat (`1.4s - 1.8s`) menjadi sangat tangkas (**`0.7s - 0.9s`**).
   * **Jeda Singkat Berurutan**: Delays diperketat (Headline pada `0.1s`, Gelas kopi splash pada `0.2s`, CTA pada `0.25s`, Lencana ulasan/harga pada `0.35s - 0.4s`) agar visual langsung tersaji instan seketika halaman dibuka.
   * *Nested Motion*: Outer div menangani masuknya badge/gelas, inner div menjalankan loop melayang vertikal halus (`y: [0, -12, 0]`) tanpa gangguan getaran koordinat masuk.
   * Latar belakang memiliki ornamen berpendar lembut (*breathing glowing orbs*) yang membesar mengecil perlahan (`scale: [1, 1.15, 1]`, tempo `16s`/`20s`).

2. **About Section (`AboutSection.tsx` — Double-Door Waltz Reveal)**:
   * **Collage Image (Kiri)**: Menyapu masuk dari kiri mendatar (`x: -50`) dipadu rotasi kemiringan lembut (`rotate: -3`) seolah-olah kartu pos disorongkan ke meja.
   * **Editorial Texts (Kanan)**: Menyapu masuk berlawanan arah dari kanan (`x: 40`/`30`), melahirkan transisi pintu ganda (*double-door unfolding*) yang sangat memikat mata pembaca.

3. **Menu Section (`MenuSection.tsx` — Organic Autumn Cascade)**:
   * **Selection Grid Cards**: Mengalir naik secara diagonal dari bawah-kiri (`y: 60`, `x: -15`) dibarengi rotasi pemulihan bertahap (`rotate: -1.5` -> `0`), menyerupai piring saji premium yang sedang dihidangkan secara natural.

4. **Reservations Section (`ReservationsSection.tsx` — 3D Folding Book Unfold)**:
   * Menggunakan kedalaman tiga dimensi (`[perspective: 1200px]`, `rotateY: -15` dan `rotateY: 15`). Saat digulir, kolom form di kiri dan gambar biji kopi di kanan membuka keluar layaknya halaman katalog menu hardcover tebal sedang dibuka.

5. **Gallery Section (`GallerySection.tsx` — Parallax + Floating Title)**:
   * Menggunakan GSAP ScrollTrigger ter-scrub (`scrub: 1`) to menggerakkan 3 kolom lifestyle gallery secara asimetris ke atas dan ke bawah dengan kecepatan bervariasi.

---

## 7. Integrasi Lokasi Peta SCBD & WhatsApp Booking

* **Google Maps Interaktif SCBD Jakarta**:
  * Mengintegrasikan **iframe Google Maps SCBD** fungsional berukuran pas.
  * **Tampilan Mobile Sempurna**: Mengatur tinggi peta secara responsif (**`h-[320px]`** di seluler untuk kenyamanan scroll satu kolom, naik ke **`h-[480px]`** di desktop), serta melenyapkan limitasi `hidden lg:block` agar peta dapat diakses oleh semua perangkat seluler!
  * **Glassmorphic Floating Info Card**: Dilengkapi kartu kaca melayang (`backdrop-blur-md` & `bg-[#1E1B18]/90`) berisi detail lokasi dan tombol CTA langsung ke Google Maps resmi.
* **Direct WhatsApp Booking Reservation**: Form pengisian data secara dinamis mengompilasi data reservasi nama, telepon, tanggal, waktu, dan catatan tambahan, kemudian meredireksi langsung ke Indonesian WhatsApp API: `https://wa.me/628123456789?text=...` dengan teks rapi berpoin-poin.
* **Lightweight Custom SVGs**: FooterSection menggunakan SVG in-line buatan tangan kustom untuk ikon sosial Instagram, Facebook, dan WhatsApp. Bebas ketergantungan eksternal, menjamin kecepatan muat, dan aman dari kegagalan ekspor pustaka ikon (*zero icon build warnings*).
* **Flexible Info Grid**: Kolom informasi deskripsi footer menggunakan layout `lg:grid-cols-5` dengan kolase deskripsi `lg:col-span-2` dan setelan paragraf lebar `max-w-none` agar kalimat terbentang mendatar sempurna.
