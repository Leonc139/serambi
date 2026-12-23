# Serambi

Toko online mini: katalog produk, keranjang, checkout, riwayat pesanan, dan panel admin untuk mengelola produk. Dibuat sebagai proyek belajar React + TypeScript dan portofolio, mulai dari frontend, API, sampai database.

**Demo:** https://serambi-store.vercel.app/

## Fitur

**Pembeli**
- Katalog produk dengan pencarian, filter kategori, dan gulir tanpa henti (infinite scroll). Pencarian dilakukan di server, kata kuncinya tersimpan di URL, jadi bisa dibagikan
- Detail produk, keranjang yang tersimpan di perangkat, dan checkout
- Daftar, masuk, ganti password, dan hapus akun
- Riwayat pesanan dengan pencarian nomor pesanan dan filter rentang tanggal, serta detail pesanan lengkap dengan foto produk
- Mode terang dan gelap
- Dapat dipasang sebagai aplikasi (PWA)

**Admin**
- Tambah, ubah, dan hapus produk lewat satu form bersama
- Pencarian di daftar produk, dan bisa melihat halaman detail produk seperti yang dilihat pembeli (tanpa tombol keranjang)
- Halaman admin hanya bisa dibuka akun berperan `admin`

## Teknologi

| Bagian | Yang dipakai |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS v4, React Router |
| Data dan state | TanStack Query (data server, termasuk infinite query), Zustand (keranjang) |
| Form dan validasi | React Hook Form, Zod |
| Komponen | React DayPicker (kalender filter tanggal), Lucide (ikon) |
| Backend | Express 5, TypeScript |
| Database | SQLite (libsql) di laptop, Turso di produksi |
| Deploy | Vercel |

## Menjalankan di laptop

Butuh Node.js 20.19 atau lebih baru.

```bash
# 1. Server
cd server
cp .env.example .env
npm install
npm run seed      # mengisi 30 produk contoh dari DummyJSON (butuh internet), cukup sekali
npm run dev       # http://localhost:3002

# 2. Frontend (di terminal lain)
cd frontend
cp .env.example .env
npm install
npm run dev       # http://localhost:5173
```

Tabel database dibuat otomatis saat server pertama kali jalan.

**Menjadikan sebuah akun sebagai admin.** Daftar dulu lewat aplikasi, lalu:

```bash
sqlite3 server/data.db "UPDATE users SET role = 'admin' WHERE email = 'email@kamu.com';"
```

Keluar lalu masuk lagi, dan menu akun akan menampilkan "Kelola produk".

**Mencoba sebagai aplikasi (PWA).** Service worker hanya aktif di build produksi:

```bash
cd frontend
npm run build
npm run preview
```

## Struktur

```
frontend/src
  features/     auth, cart, orders, products (schema, api, dan hooks per fitur)
  pages/        satu folder per halaman
  components/   komponen yang dipakai ulang (form, dialog, kalender, state kosong, dll.)
  lib/          fungsi dan hook bantu (format rupiah, tanggal, useDebounce, useInView, useQueryParam)
server/src
  routes/       endpoint Express
  storage/      seluruh query SQL
  middleware/   requireAuth, requireAdmin
  schema.ts     skema Zod untuk input dan output API
api/index.ts    pintu masuk server di Vercel
```

## Keputusan desain

**Harga dan total dihitung di server.** Saat checkout, klien hanya mengirim id produk dan jumlah. Server mengambil harga dari database dan menghitung totalnya sendiri, jadi harga tidak bisa dipalsukan dari browser.

**Stok dikurangi atomik dalam satu transaksi.** Pengurangan memakai `UPDATE ... WHERE stock >= ?` dan memeriksa jumlah baris yang berubah. Dua pembeli yang membeli barang terakhir bersamaan tidak akan membuat stok minus, dan kalau satu item gagal, seluruh pesanan dibatalkan (rollback).

**Item pesanan menyimpan salinan nama, harga, dan gambar.** Riwayat pesanan tetap benar walaupun produknya kemudian diubah, diganti fotonya, atau dihapus.

**Pencarian dan gulir tanpa henti lewat API.** Server menerima `q`, `category`, `limit`, `skip`, dan `ids`, memvalidasinya dengan Zod, lalu menjalankan query dengan `LIMIT ? OFFSET ?` ditambah `COUNT(*)` terpisah untuk total. Semua nilai dari pengguna masuk lewat parameter `?`, bukan digabung ke teks SQL. Di frontend, `useInfiniteQuery` memuat halaman berikutnya saat penanda di bawah daftar terlihat (`IntersectionObserver`, hook `useInView` buatan sendiri), dan permintaan pencarian ditunda 400 ms (`useDebounce`) supaya tidak menembak server di setiap ketikan.

**Akses admin dijaga tiga lapis.** Link menu disembunyikan untuk non-admin, `AdminRoute` menolak di frontend, dan `requireAdmin` menolak di server (401 kalau belum masuk, 403 kalau bukan admin). Lapisan server yang sebenarnya melindungi data. Dua lapisan lainnya hanya untuk kenyamanan pengguna.

**Satu form untuk tambah dan ubah.** `ProductForm` tidak tahu soal API. Ia hanya menerima nilai awal dan fungsi simpan, sehingga halaman tambah dan ubah memakai form yang sama tanpa menyalin kode.

**Skema Zod dipisah menurut tugasnya.** Skema input berisi aturan untuk form (wajib isi, batas nilai, pesan error), sedangkan skema output hanya memeriksa bentuk data dari server. Dengan begitu perubahan aturan form tidak merusak pembacaan data.

**Data server dan state lokal dipisah.** TanStack Query mengurus data dari server (cache, loading, error, penyegaran setelah ubah data), sedangkan Zustand hanya memegang keranjang yang tersimpan di perangkat.

**Keamanan akun.** Password di-hash dengan scrypt dan salt. Sesi memakai cookie `httpOnly`, dan percobaan masuk dibatasi 5 kali per 15 menit untuk satu email.

**Filter ada di URL.** Pencarian, kategori, dan filter tanggal disimpan di parameter URL, sehingga tombol kembali di browser dan berbagi tautan berfungsi seperti yang diharapkan. Perubahan filter menimpa riwayat browser (`replace`), jadi mengetik satu kata tidak mengotori riwayat dengan puluhan entri.

## Yang belum ada

- Pembayaran sungguhan (pesanan langsung berstatus dibuat, belum ada pembayaran)
- Unggah gambar (admin memasukkan URL gambar)
- Halaman admin untuk melihat pesanan yang masuk
- Mengubah peran pengguna lewat antarmuka (saat ini lewat database)
- Tes otomatis (Vitest sudah terpasang, tesnya belum ditulis)