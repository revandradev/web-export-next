# Product Requirements Document (PRD): Export Goods Web App

## 1. Overview
Sebuah platform web modern satu halaman (single-page) yang dirancang untuk memfasilitasi pengguna dalam melakukan ekspor barang secara global. Fokus utama adalah kemudahan penggunaan, transparansi biaya, dan pelacakan pengiriman yang real-time.

## 2. Target Pengguna
- **UMKM**: Pelaku usaha kecil yang ingin merambah pasar internasional.
- **E-commerce Sellers**: Penjual online yang melayani pengiriman luar negeri.
- **Individu**: Orang yang ingin mengirim barang ke luar negeri secara personal.

## 3. Fitur Utama (Standard Features)
| Fitur | Deskripsi |
| :--- | :--- |
| **Hero Section** | Headline menarik dengan Call-to-Action (CTA) "Mulai Ekspor Sekarang". |
| **Layanan Kami** | Daftar kategori barang yang bisa diekspor (Fashion, Food, Craft, dsb). |
| **Shipping Calculator** | Input asal, tujuan, berat, dan dimensi untuk estimasi biaya instan. |
| **Real-time Tracking** | Pencarian status pengiriman menggunakan nomor resi. |
| **Prosedur Ekspor** | Panduan singkat langkah-langkah ekspor untuk pemula. |
| **Formulir Booking** | Formulir sederhana untuk pemesanan pengambilan barang (pickup). |
| **FAQ & Testimoni** | Pertanyaan umum dan ulasan dari pengguna yang puas. |
| **Kontak & Footer** | WhatsApp integration, alamat kantor, dan link media sosial. |

## 4. Desain & UX (Mobile First)
Desain harus mengikuti prinsip **Premium & Modern Aesthetics**:
- **Single Page Navigation**: Pengguna cukup scroll untuk melihat semua informasi. Sticky navigation untuk akses cepat ke section tertentu.
- **Visual Excellence**: Menggunakan gradien halus, tipografi modern (Inter/Roboto), dan ikonografi yang bersih.
- **Micro-animations**: Efek hover pada tombol dan transisi antar section yang mulus.
- **Mobile First**: Optimasi layout untuk perangkat mobile (sentuhan jari yang nyaman, teks yang mudah dibaca tanpa zoom).
- **Max-Width Container**: Mengunci lebar konten maksimal (misal: `max-w-7xl` atau `1280px`) dan dipusatkan (centered) agar tidak terlalu melebar di layar laptop/desktop besar.
- **Premium Color Palette**:
    - *Primary*: Deep Navy (#0F172A) untuk kesan profesional dan terpercaya.
    - *Accent*: Golden Amber (#D97706) atau Royal Blue (#2563EB) untuk elemen interaktif (CTA).
    - *Neutral*: Slate Gray (#64748B) untuk teks pendukung dan Light Gray (#F8FAFC) untuk background yang bersih.
- **Glassmorphism**: Penggunaan efek kartu transparan pada background yang elegan.

## 5. Spesifikasi Teknis (Rekomendasi)
- **Frontend**: Next.js 14/15 (App Router).
- **Styling**: Tailwind CSS v4 (untuk performa dan fleksibilitas).
- **Icons**: Lucide React atau FontAwesome.
- **Animations**: Framer Motion untuk transisi yang premium.
- **SEO**: Meta tags yang komprehensif, sitemap, dan struktur heading yang benar.

## 6. User Flow
1. **Landing**: Pengguna masuk dan melihat nilai jual utama (Hero).
2. **Cek Harga**: Pengguna menghitung estimasi biaya di Shipping Calculator.
3. **Pesan**: Pengguna mengisi formulir booking singkat.
4. **Lacak**: Pengguna memantau barang mereka melalui Tracking Section.

---
> [!NOTE]
> PRD ini dirancang untuk implementasi cepat namun tetap mempertahankan standar kualitas tinggi dalam hal desain dan fungsionalitas.
