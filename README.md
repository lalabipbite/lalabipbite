# 🍜 Lala-Bipbite E-Commerce Website

Website e-commerce kolaborasi untuk dua UMKM kuliner: **Lalaper** dan **BipBipBite**.

## 📋 Fitur Utama

### 1. **Halaman Beranda (Home)**
- Banner/Hero dengan teks selamat datang
- Deskripsi singkat website
- Showcase 6 produk unggulan dari kedua UMKM
- Call-to-action button "Belanja Sekarang"

### 2. **Halaman Toko (Shop)**
- Tampilan semua produk
- Filter kategori (Semua, Makanan, Minuman)
- Tampilan produk dalam grid responsive
- Modal detail produk dengan informasi UMKM

### 3. **Halaman Detail Produk**
- Foto produk (emoji sebagai placeholder)
- Harga
- Deskripsi lengkap
- Informasi asal UMKM
- Link Instagram UMKM terkait
- Tombol "Tambah ke Keranjang"

### 4. **Keranjang (Cart)**
- Daftar produk yang dipilih
- Tombol hapus untuk setiap item
- Perhitungan subtotal otomatis
- Biaya pengiriman flat rate Rp 5.000
- Total pembayaran

### 5. **Checkout**
- Form data pelanggan (Nama, Alamat, No WhatsApp)
- Ringkasan pesanan
- Metode pembayaran (Transfer Bank)
- Informasi rekening 3 bank (BRI, BCA, Mandiri)
- Integrasi WhatsApp untuk konfirmasi pesanan

### 6. **Halaman Tentang Kami**
- Penjelasan kolaborasi UMKM
- Profil 2 UMKM dengan produk mereka
- Link Instagram masing-masing UMKM
- Informasi kontak admin

## 📦 Struktur File

```
lala-bipbite-ecommerce/
├── index.html           # Halaman beranda
├── shop.html            # Halaman toko
├── cart.html            # Halaman keranjang
├── checkout.html        # Halaman checkout
├── about.html           # Halaman tentang kami
├── styles.css           # Styling global
├── data.js              # Data produk & UMKM
├── cart.js              # Logika keranjang
├── app.js               # Script halaman beranda
├── shop.js              # Script halaman toko
├── cart-page.js         # Script halaman keranjang
├── checkout.js          # Script checkout & WhatsApp
└── README.md            # File dokumentasi ini
```

## 🛍️ Data Produk

### UMKM A - Lalaper
- **Instagram:** @lalaperr.id
- **Produk Makanan:**
  - Mie Bacokan (Rp 15.000)
  - Odeng (Rp 12.000)
  - Chicaca (Rp 18.000)
- **Produk Minuman:**
  - Thai Tea (Rp 13.000)
  - Green Tea (Rp 11.000)

### UMKM B - BipBipBite
- **Instagram:** @bipbipbite
- **Produk Makanan:**
  - Kimbap (Rp 20.000)
  - Fried Dimsum (Rp 16.000)

## 💳 Informasi Pembayaran

Hanya menerima **Transfer Bank** dengan 3 pilihan rekening:

| Bank | Nomor Rekening | Atas Nama |
|------|----------------|-----------|
| BRI | 1234 5678 9012 345 | Lala-Bipbite |
| BCA | 0987 6543 2100 | Lala-Bipbite |
| Mandiri | 123 00 4567890 | Lala-Bipbite |

**Pengiriman:** Flat rate Rp 5.000 (sudah termasuk di semua pesanan)

## 📞 Kontak Admin

- **WhatsApp:** 085954093522
- **Email:** auliawildaniah@gmail.com

## 🚀 Cara Menggunakan

### 1. **Setup**
- Simpan semua file dalam satu folder
- Buka `index.html` di browser

### 2. **Berbelanja**
- Klik "Belanja Sekarang" atau masuk ke Toko
- Filter produk sesuai kebutuhan (Makanan/Minuman)
- Klik "Lihat Detail" untuk melihat informasi UMKM
- Klik "Tambah ke Keranjang"

### 3. **Checkout**
- Buka halaman Keranjang
- Periksa pesanan dan harga
- Klik "Lanjut ke Pembayaran"
- Isi form data pengiriman
- Pilih rekening untuk transfer
- Klik "Pesan Sekarang"
- Akan otomatis membuka WhatsApp dengan detail pesanan

### 4. **Konfirmasi Pesanan**
- Setelah transfer, kirim bukti transfer ke admin via WhatsApp
- Admin akan memproses pesanan

## 💾 Penyimpanan Data

- **Cart (Keranjang):** Disimpan di `localStorage` browser
- **Produk:** Hardcoded di `data.js` (dapat diubah ke database)
- **Pesanan:** Dikirim via WhatsApp ke admin

## 📱 Responsive Design

Website responsif untuk:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (480px - 767px)
- Phone (dibawah 480px)

## 🎨 Warna & Styling

- **Primary Color:** #FF6B6B (Merah)
- **Secondary Color:** #4ECDC4 (Teal)
- **Dark Color:** #2C3E50 (Biru Gelap)
- **Light Color:** #ECF0F1 (Abu-abu Terang)

## 🔧 Teknologi

- **HTML5:** Struktur halaman
- **CSS3:** Styling dan responsive
- **JavaScript Vanilla:** Interaktivitas tanpa framework
- **LocalStorage API:** Penyimpanan keranjang
- **WhatsApp Business API:** Integrasi pesanan

## ✨ Fitur Tambahan

- ✅ Notifikasi produk ditambahkan ke keranjang
- ✅ Update keranjang real-time
- ✅ Modal interaktif untuk detail produk
- ✅ Link WhatsApp otomatis dengan pesan terformat
- ✅ Format mata uang IDR otomatis
- ✅ Sticky navbar
- ✅ Smooth animations

## 📝 Catatan

- Data produk dapat dengan mudah diubah di file `data.js`
- Untuk production, gunakan database nyata
- Foto produk dapat diganti dengan gambar PNG/JPG
- Rekening dummy dapat diganti dengan rekening asli

## 🔐 Keamanan

⚠️ **Catatan:** Website ini adalah prototype untuk demo. Untuk production:
1. Gunakan backend server untuk proses pembayaran
2. Implementasikan sistem autentikasi
3. Enkripsi data sensitif
4. Gunakan HTTPS
5. Validasi data di server-side

---

**Dibuat dengan ❤️ untuk Kolaborasi Lalaper & BipBipBite**
