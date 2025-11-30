# PANDUAN INSTALASI & TESTING

## 🎯 Langkah-Langkah Menjalankan Website

### Opsi 1: Buka File Langsung (Termudah)
1. Buka folder `lala-bipbite-ecommerce`
2. Klik kanan pada `index.html`
3. Pilih "Open with" → Browser pilihan Anda (Chrome, Firefox, dll)
4. Website siap digunakan

### Opsi 2: Menggunakan Python Simple Server
1. Buka Command Prompt / Terminal
2. Navigasi ke folder project:
   ```
   cd c:\Users\User\OneDrive\Documents\tes1\lala-bipbite-ecommerce
   ```
3. Jalankan server:
   ```
   python -m http.server 8000
   ```
4. Buka browser ke: `http://localhost:8000`

### Opsi 3: Menggunakan Live Server (VS Code)
1. Install ekstensi "Live Server" di VS Code
2. Klik kanan pada `index.html`
3. Pilih "Open with Live Server"
4. Website terbuka otomatis di browser

---

## ✅ Fitur yang Telah Diimplementasikan

### ✓ Halaman Beranda
- Banner hero dengan teks selamat datang
- Deskripsi website
- 6 produk unggulan showcase
- Tombol CTA "Belanja Sekarang"

### ✓ Halaman Toko
- Grid produk responsif
- Filter kategori (Semua, Makanan, Minuman)
- Modal detail produk dengan:
  - Foto (emoji)
  - Harga
  - Deskripsi
  - Info UMKM
  - Link Instagram
  - Tombol tambah keranjang

### ✓ Keranjang
- Tampilan semua item
- Tombol hapus per item
- Perhitungan subtotal
- Biaya pengiriman (Rp 5.000)
- Total pembayaran
- Tombol checkout

### ✓ Checkout
- Form data pelanggan (Nama, Alamat, WhatsApp)
- Ringkasan pesanan lengkap
- Informasi 3 rekening bank
- Tombol "Pesan Sekarang"
- Integrasi WhatsApp otomatis

### ✓ Halaman Tentang Kami
- Penjelasan kolaborasi
- Profil 2 UMKM
- Link Instagram
- Kontak admin

### ✓ Fitur Teknis
- LocalStorage untuk keranjang (persist saat refresh)
- Responsive design (mobile-friendly)
- Format Rupiah otomatis
- Navbar sticky
- Modal interaktif
- Smooth animations
- Update cart count real-time

---

## 🧪 Testing Checklist

### Home Page
- [ ] Banner muncul dengan benar
- [ ] 6 produk terlihat
- [ ] Tombol "Belanja Sekarang" berfungsi → ke Shop

### Shop Page
- [ ] Semua produk ditampilkan
- [ ] Filter "Makanan" menampilkan 5 produk
- [ ] Filter "Minuman" menampilkan 2 produk
- [ ] Klik "Lihat Detail" membuka modal
- [ ] Modal menampilkan info UMKM dan link Instagram
- [ ] Tombol "Tambah ke Keranjang" berfungsi

### Cart Page
- [ ] Produk yang ditambahkan muncul di keranjang
- [ ] Cart count di navbar terupdate
- [ ] Subtotal & Total terhitung benar
- [ ] Ongkos kirim Rp 5.000 muncul
- [ ] Tombol "Hapus" menghapus item

### Checkout Page
- [ ] Produk di keranjang ditampilkan
- [ ] Total pembayaran benar (Subtotal + Rp 5.000)
- [ ] Form bisa diisi
- [ ] Info 3 rekening terlihat
- [ ] Klik "Pesan Sekarang" → Buka WhatsApp dengan pesan
- [ ] Pesan berisi detail pesanan lengkap

### About Page
- [ ] Info kolaborasi muncul
- [ ] 2 kartu UMKM terlihat
- [ ] Link Instagram berfungsi
- [ ] Kontak admin muncul

### Responsive
- [ ] Desktop: Layout normal
- [ ] Tablet: Responsive dengan baik
- [ ] Mobile: Navbar collapse, grid 2 kolom

---

## 📝 Contoh Alur Penggunaan

1. **Buka website** → Halaman beranda muncul
2. **Klik "Belanja Sekarang"** → Masuk ke halaman Toko
3. **Klik "Lihat Detail"** pada Mie Bacokan → Modal muncul + info Lalaper + link Instagram
4. **Klik "Tambah ke Keranjang"** → Modal tertutup, notifikasi muncul, cart count ++
5. **Klik Makanan** di filter → Hanya 5 produk makanan terlihat
6. **Klik "Tambah ke Keranjang" 1 produk** → Cart count jadi 2
7. **Klik keranjang** → Lihat 2 item + subtotal + ongkir
8. **Klik "Lanjut ke Pembayaran"** → Checkout form
9. **Isi form** → Nama: Budi, Alamat: Jl. xxx, WA: 6281234567890
10. **Klik "Pesan Sekarang"** → Buka WhatsApp dengan detail pesanan
11. **Konfirmasi ke admin** → Pesanan diterima

---

## 🔄 Local Storage

Keranjang disimpan di `localStorage` dengan key: `cart`

Anda bisa clear di DevTools (F12) → Application → Local Storage untuk reset keranjang.

---

## 📞 Testing WhatsApp Integration

Saat checkout, akan membuka:
```
https://wa.me/6285954093522?text=[PESAN_PESANAN]
```

Pesan otomatis berisi:
- Nama pelanggan
- Alamat
- List pesanan dengan harga
- Total pembayaran
- Info rekening

---

## 🎨 Preview Screenshot (Deskripsi)

**Home Page:**
- Hero gradient merah-teal
- 6 product cards dengan emoji
- Navbar sticky di atas

**Shop Page:**
- Filter buttons horizontal
- Grid produk 4 kolom (desktop)
- Modal detail produk

**Cart Page:**
- Sidebar summary stick
- List item keranjang
- Total + ongkir terhitung

**Checkout Page:**
- 2 kolom: order summary + form
- 3 bank info dengan format rapi
- Warning note merah

**About Page:**
- 2 kartu UMKM colorful
- Info detail produk
- Kontak admin

---

Semua file sudah siap! Cukup buka `index.html` untuk mulai menggunakan website.
