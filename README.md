# Kupon Generator Qurban Profesional

Generator kupon qurban profesional berbasis web (HTML/CSS/JS murni). Aplikasi ini berjalan sepenuhnya di sisi klien (browser) tanpa memerlukan *backend* atau server tambahan, sehingga sangat praktis, cepat, dan mudah digunakan.

## ✨ Fitur Utama

- **Desain Profesional**: Tampilan kupon mengusung tema *monochrome* yang bersih, elegan, padat, dan hemat tinta saat dicetak.
- **Panel Konfigurasi Interaktif (Accordion)**: Ubah data kepanitiaan, judul kupon, hari/tanggal, hingga nomor urut dengan mudah melalui panel editor interaktif yang dapat dilipat (*accordion*).
- **Auto-Save (Penyimpanan Otomatis)**: Semua data yang Anda ketikkan otomatis tersimpan di dalam *LocalStorage* browser Anda. Tidak perlu takut data hilang jika tidak sengaja me-refresh halaman.
- **Manajemen Sapi & Peserta Dinamis**: Anda bisa menambah maupun menghapus sapi, serta menyisipkan nama peserta qurban (shohibul qurban) dengan mudah hanya dengan memisahkannya menggunakan koma (`,`).
- **Offset Nomor (Mulai Nomor)**: Anda bisa mengatur nomor awal pencetakan (misal: mencetak dari nomor 51 hingga 100) sehingga Anda bisa membagi gelombang *print* agar memori printer tidak kepenuhan (*hang*).
- **Cetak Langsung (Print-Ready)**: Layout sudah dikalkulasi dengan presisi untuk kertas A4. Cukup tekan *Cetak* untuk menghasilkan kupon yang proporsional.

## 🚀 Cara Penggunaan

1. **Buka Aplikasi**: Buka file `coupon.html` di browser web favorit Anda (Chrome, Firefox, Safari, Edge, dll). Tidak perlu menjalankan server apapun.
2. **Ubah Data**: Pada panel pengaturan di sebelah kiri, lengkapi data yang Anda perlukan:
   - **Info Umum**: Judul, Nama Panitia, Masjid, Hari, & Tanggal.
   - **Detail Tambahan**: Label, Mulai Nomor, Jumlah Kupon.
   - **Daftar Sapi**: Tambahkan daftar sapi beserta peserta patungannya.
3. **Pratinjau (Real-time)**: Semua tulisan yang Anda masukkan akan dirender langsung di sebelah kanan layar.
4. **Cetak**: Klik tombol **"🖨️ Cetak / Simpan PDF"**. Editor sebelah kiri akan otomatis menghilang di kertas cetakan, dan browser akan langsung mencetak dalam format kertas **A4**.

## 🛠️ Struktur Repositori

```text
coupon-generator/
├── coupon.html         # Halaman antarmuka utama generator
├── assets/
│   ├── style.css       # Mengatur tata letak antarmuka, tema monochrome, dan konfigurasi margin cetak
│   ├── script.js       # Mengatur manipulasi DOM, sistem auto-save, dan perhitungan nomor kupon
│   └── cow.png         # Logo/icon default sapi pada kupon
└── README.md           # Dokumentasi informasi proyek
```

## 💡 Tips Saat Mencetak (*Printing*)

- Jika Anda akan mencetak dalam jumlah masif (misal: ratusan lembar), **SANGAT DISARANKAN** untuk mencetaknya secara bertahap (misal: 10 lembar dokumen/80 kupon per tahap) dengan menggunakan fitur **Mulai Nomor**. Hal ini mencegah terjadinya kerusakan/*hang* pada printer.
- Pastikan pengaturan ukuran kertas pada browser telah diset menjadi **A4**, dengan margin diset ke **Default** atau **None**.
- Centang opsi **Background graphics** (*Cetak grafis latar belakang*) pada menu print browser Anda agar aksen pinggiran kupon (*border* dan pembatas tabel) tercetak tebal dan solid.

---
*Dibuat untuk memudahkan operasional administrasi kepanitiaan Qurban.*
