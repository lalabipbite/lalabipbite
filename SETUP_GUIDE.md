# 🔧 SETUP GUIDE - Deployment & Customization

## 📦 Folder Structure Lengkap

```
lala-bipbite-ecommerce/
│
├── 📄 HTML Pages
│   ├── index.html              # Halaman Beranda
│   ├── shop.html               # Halaman Toko
│   ├── cart.html               # Halaman Keranjang
│   ├── checkout.html           # Halaman Checkout
│   └── about.html              # Halaman Tentang Kami
│
├── 💻 JavaScript
│   ├── data.js                 # Data Produk & UMKM
│   ├── cart.js                 # Logika Keranjang
│   ├── app.js                  # Script Home
│   ├── shop.js                 # Script Shop
│   ├── cart-page.js            # Script Cart Page
│   └── checkout.js             # Script Checkout
│
├── 🎨 Styling
│   └── styles.css              # CSS Komprehensif
│
└── 📚 Dokumentasi
    ├── README.md               # Dokumentasi Utama
    ├── TESTING.md              # Panduan Testing
    ├── QUICK_START.txt         # Quick Start
    ├── SUMMARY.md              # Project Summary
    └── SETUP_GUIDE.md          # File Ini
```

---

## 🎯 Customization Guide

### 1. Ubah Nama Website

**File: Semua .html files**

Cari & ganti:
- `Lala-Bipbite` → Nama website Anda
- `🍜` → Emoji pilihan Anda

Contoh di `index.html`:
```html
<!-- Sebelum -->
<div class="logo">🍜 Lala-Bipbite</div>

<!-- Sesudah -->
<div class="logo">🍽️ Nama Toko Anda</div>
```

---

### 2. Ubah Data Produk

**File: data.js**

Struktur produk:
```javascript
{
    id: 1,
    nama: "Nama Produk",
    kategori: "makanan", // atau "minuman"
    harga: 15000,
    deskripsi: "Deskripsi produk",
    gambar: "🍜", // Gunakan emoji atau path gambar
    umkm: "Lalaper", // atau "BipBipBite"
    instagram: "@lalaperr.id",
    link_instagram: "https://instagram.com/lalaperr.id"
}
```

### Tambah Produk Baru:
```javascript
{
    id: 8,  // ID baru (increment)
    nama: "Produk Baru",
    kategori: "makanan",
    harga: 25000,
    deskripsi: "Deskripsi produk baru",
    gambar: "🍛", // Emoji atau <img>
    umkm: "UMKM Baru",
    instagram: "@umkm_baru",
    link_instagram: "https://instagram.com/umkm_baru"
}
```

---

### 3. Ubah Informasi UMKM

**File: data.js**

```javascript
const umkms = {
    "Lalaper": {
        instagram: "@lalaperr.id",
        link: "https://instagram.com/lalaperr.id"
    },
    "UMKM Baru": {
        instagram: "@umkm_baru",
        link: "https://instagram.com/umkm_baru"
    }
};
```

**File: about.html**

Ubah bagian UMKM cards:
```html
<div class="umkm-card">
    <h3>🍜 UMKM Baru</h3>
    <p><strong>Spesialisasi:</strong> Kategori</p>
    <ul>
        <li>Produk 1</li>
        <li>Produk 2</li>
    </ul>
    <p><strong>Instagram:</strong> <a href="https://instagram.com/umkm_baru" target="_blank">@umkm_baru</a></p>
</div>
```

---

### 4. Ubah Informasi Pembayaran

**File: checkout.html**

```html
<div class="bank-account">
    <strong>🏦 BRI</strong>
    <p>Nomor Rekening: 1234567890123456</p>
    <p>a.n Nama Pemilik Rekening</p>
</div>
```

**Contoh lengkap:**
```html
<div class="bank-account">
    <strong>🏦 BNI</strong>
    <p>Nomor Rekening: 1111 2222 3333</p>
    <p>a.n PT Lala-Bipbite</p>
</div>
```

---

### 5. Ubah Kontak Admin

**Cari di 3 tempat:**

**a) checkout.html**
```html
<p class="payment-note">⚠️ Setelah transfer, silakan konfirmasi ke admin melalui WhatsApp dengan screenshot bukti transfer.</p>
```

**b) Ubah nomor WA & email di:**
- `index.html` → Footer
- `about.html` → Contact Info
- `checkout.html` → Payment Note

**Contoh:**
```html
<!-- Sebelum -->
<a href="https://wa.me/6285954093522">085954093522</a>

<!-- Sesudah -->
<a href="https://wa.me/62812345678">0812345678</a>
```

---

### 6. Ubah Warna Website

**File: styles.css**

Cari `:root` di bagian atas:
```css
:root {
    --primary-color: #FF6B6B;      /* Warna utama */
    --secondary-color: #4ECDC4;    /* Warna sekunder */
    --dark-color: #2C3E50;         /* Warna gelap */
    --light-color: #ECF0F1;        /* Warna terang */
    --gray-color: #95A5A6;         /* Warna abu-abu */
    --success-color: #27AE60;      /* Warna sukses */
}
```

**Contoh perubahan:**
```css
:root {
    --primary-color: #3498DB;      /* Biru */
    --secondary-color: #E74C3C;    /* Merah */
    --dark-color: #1C2833;         /* Hitam gelap */
    --light-color: #ECF0F1;        /* Abu-abu terang */
    --gray-color: #7F8C8D;         /* Abu-abu */
    --success-color: #27AE60;      /* Hijau */
}
```

**Website warna generator:** https://coolors.co

---

### 7. Ubah Gambar Produk

#### Opsi A: Tetap Gunakan Emoji (Mudah)
Di `data.js`:
```javascript
gambar: "🍛" // Ubah emoji
```

#### Opsi B: Gunakan Foto (Lebih Profesional)

1. **Buat folder `images`:**
```
lala-bipbite-ecommerce/
└── images/
    ├── product-1.jpg
    ├── product-2.jpg
    └── ... lainnya
```

2. **Update data.js:**
```javascript
{
    id: 1,
    nama: "Mie Bacokan",
    ...
    gambar: "images/product-1.jpg", // Path foto
    ...
}
```

3. **Update CSS untuk img:**
```css
.product-image img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 8px;
}
```

4. **Update shop.js & app.js:**
```javascript
// Sebelum
<div class="product-image">${product.gambar}</div>

// Sesudah (jika gambar adalah URL)
<div class="product-image">
    <img src="${product.gambar}" alt="${product.nama}">
</div>
```

---

## 🌐 Deployment Options

### Option 1: Deploy ke Netlify (GRATIS & MUDAH)

1. **Buat akun:** https://netlify.com
2. **Drag & drop folder** ke Netlify
3. **Website live!** (dapatkan domain gratis .netlify.com)

### Option 2: Deploy ke GitHub Pages (GRATIS)

1. Push ke GitHub repository
2. Settings → Pages → Pilih main branch
3. Website live di `username.github.io/repo-name`

### Option 3: Hosting Berbayar

- **GoDaddy** - Shared hosting Rp 30.000/bulan
- **Hostinger** - Dari Rp 14.500/bulan
- **IDCloudHost** - Cloud Rp 19.000/bulan

### Option 4: Local Server (Development Only)

```bash
# Terminal
python -m http.server 8000

# Buka: http://localhost:8000
```

---

## 🔌 Backend Integration (Opsional untuk Production)

Saat ini website hanya frontend. Untuk menerima pesanan ke database:

### Setup Backend Sederhana dengan Node.js + Firebase:

1. **Install Node.js**
2. **Buat folder `backend`**
3. **Install Firebase:**
```bash
npm install firebase
```

4. **Simpan pesanan ke Firestore:**
```javascript
// checkout.js
const db = firebase.firestore();

async function savePesanan(data) {
    await db.collection("pesanan").add({
        nama: data.nama,
        alamat: data.alamat,
        wa: data.wa,
        produk: data.produk,
        total: data.total,
        timestamp: new Date()
    });
}
```

---

## 📧 Email Notification Setup (Opsional)

Terima notifikasi email saat ada pesanan:

1. Daftar **Sendgrid** atau **Mailgun** (gratis limited)
2. Integrasikan dengan backend
3. Kirim email ke admin saat checkout

---

## 🔐 Security Best Practices

Sebelum produksi:

- [ ] Validasi input di server
- [ ] Encrypt data sensitif
- [ ] Gunakan HTTPS
- [ ] Rate limiting
- [ ] CSRF protection
- [ ] Hide info sensitif dari console
- [ ] Update dependencies regular

---

## 📊 Analytics Setup (Opsional)

Pantau traffic website:

```html
<!-- Tambah di index.html sebelum </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

Daftar di: https://analytics.google.com

---

## 📱 Social Media Links

Update di semua file:

```html
<!-- Tambah di footer -->
<div class="social-links">
    <a href="https://instagram.com/lalaperr.id" target="_blank">Instagram</a>
    <a href="https://facebook.com/lalaper" target="_blank">Facebook</a>
    <a href="https://tiktok.com/@lalaper" target="_blank">TikTok</a>
</div>
```

---

## ✅ Pre-Launch Checklist

- [ ] Semua produk sudah di-update
- [ ] Semua link Instagram/WhatsApp benar
- [ ] Rekening pembayaran sudah diganti
- [ ] Nomor admin sudah benar
- [ ] Testing di desktop & mobile
- [ ] Performance test (Lighthouse)
- [ ] SEO meta tags ditambah
- [ ] Terms & Conditions dibuat
- [ ] Privacy Policy dibuat
- [ ] Domain custom (optional)

---

## 🚀 Launch!

Website Anda siap. Bagikan link ke pelanggan dan mulai terima pesanan!

---

**Butuh bantuan?** Hubungi admin di WhatsApp atau email.

**Happy selling! 🎉**
