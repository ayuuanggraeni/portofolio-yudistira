# Portfolio Website Yudistira Anggraeni - Implementation Plan

## Repository Research
- Workspace hanya berisi `supabase_schema.sql` yang mendefinisikan tabel `messages` untuk menampung pesan dari form kontak (dengan RLS policy untuk read & insert publik).
- Belum ada file HTML/CSS/JS untuk website portfolio.
- Website harus dibangun dari nol dengan struktur yang rapi dan siap dikembangkan.

## Files and Modules
- `index.html`: Halaman utama berisi semua section (Navbar, Hero, About, Skills, Projects, Education, Contact, Footer) dengan struktur HTML semantik.
- `css/style.css`: Seluruh styling — palet warna (putih/hitam/abu-abu), tipografi Inter/Poppins, layout responsive, animasi smooth, dan micro-interactions.
- `js/script.js`: Logika interaksi — smooth scroll navigation, mobile menu toggle, scroll reveal animations, form kontak dengan validasi, integrasi Supabase untuk menyimpan pesan, tombol WhatsApp dinamis.

## Implementation Steps
1. **Setup struktur file**: Buat `index.html`, folder `css/` dan `js/` dengan file masing-masing.
2. **Bangun `index.html`**: Tulis struktur semantik untuk semua section sesuai permintaan — Navbar, Hero, About, Skills (technical & soft), Projects, Education timeline, Contact (form + info + WhatsApp), Footer.
3. **Bangun `css/style.css`**:
   - Reset & variabel CSS (warna, font, spacing).
   - Navbar sticky dengan efek scroll.
   - Hero dengan layout asimetris, foto profil, CTA buttons.
   - About, Skills cards, Projects cards, Education timeline, Contact form, Footer.
   - Animasi: fade-in on scroll, hover effects, transitions.
   - Responsive breakpoints untuk desktop, tablet, mobile.
4. **Bangun `js/script.js`**:
   - Smooth scroll untuk link navigasi.
   - Mobile hamburger menu toggle.
   - Scroll reveal animation (IntersectionObserver).
   - Active nav link highlight berdasarkan posisi scroll.
   - Validasi form kontak + integrasi Supabase (jika kredensial tersedia) atau fallback pesan sukses.
   - Tombol WhatsApp dengan link dinamis.
5. **Konten**: Isi teks dalam bahasa Indonesia natural & profesional sesuai profil yang diberikan (tanpa fiksi pengalaman/sertifikat).

## Dependencies and Considerations
- **Font**: Gunakan Google Fonts (Inter + Poppins) via `<link>` di head.
- **Ikon**: Gunakan inline SVG atau Ionicons/Font Awesome via CDN untuk ikon skill & sosial media.
- **Supabase**: Tabel `messages` sudah tersedia di schema. Cek apakah project Supabase terhubung; jika ya, integrasikan form. Jika tidak, form tetap berfungsi dengan validasi client-side dan pesan sukses (siap dikonfigurasi nanti).
- **Foto profil**: Tidak ada file gambar yang diberikan. Gunakan placeholder dengan inisial "YA" atau placeholder image dari placeholder service yang bersih (atau gunakan div dengan gradient + inisial agar tidak terlihat seperti template).
- **Responsive**: Mobile-first approach dengan breakpoints di 768px dan 1024px.

## Validation
- Buka `index.html` di browser, pastikan semua section tampil dengan benar.
- Cek responsif di ukuran mobile, tablet, desktop (via devtools).
- Uji form kontak: validasi email required, submit berhasil.
- Uji navigasi smooth scroll dan mobile menu.
- Jalankan `GetDiagnostics` untuk memastikan tidak ada error linting.

## Risks
- **Foto profil tidak tersedia**: Gunakan placeholder avatar dengan inisial yang stylish agar tetap terlihat profesional, bukan placeholder generik.
- **Kredensial Supabase belum dikonfigurasi**: Form tetap berfungsi (client-side only) dan siap diintegrasikan saat kredensial tersedia.
- **Responsif layout**: Pastikan testing di berbagai viewport agar tidak ada overflow atau elemen yang terpotong.
