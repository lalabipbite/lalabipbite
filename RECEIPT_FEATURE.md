# 📄 RECEIPT FEATURE - STRUK PEMESANAN

## Overview

Fitur receipt menambahkan halaman struk pemesanan yang profesional dengan kemampuan:
- ✅ Menampilkan struk pemesanan lengkap
- ✅ Nomor pesanan otomatis yang unik
- ✅ Cetak struk (print)
- ✅ Download struk (text file)
- ✅ Kirim struk ke WhatsApp admin
- ✅ Format profesional seperti kasir/struk nyata

---

## 🔄 Alur Checkout → Receipt

```
CHECKOUT PAGE
     ↓
User isi form (Nama, Alamat, WA)
     ↓
Klik "Pesan Sekarang"
     ↓
Data disimpan ke sessionStorage
     ↓
Redirect ke RECEIPT PAGE
     ↓
Receipt page generate struk + nomor pesanan unik
     ↓
User bisa:
  - Cetak struk (Print)
  - Download struk (Text)
  - Kirim ke WhatsApp Admin
     ↓
Setelah kirim WhatsApp → Clear cart & refresh
```

---

## 📁 File Yang Ditambah/Diubah

### ✅ File Baru:
1. **receipt.html** - Halaman struk pemesanan
2. **receipt.js** - Script untuk generate & manage struk

### ✅ File Diubah:
1. **checkout.js** - Modified untuk redirect ke receipt.html

---

## 📄 Receipt Page Features

### 1. **Header Struk**
```
🍜 LALA-BIPBITE 🍱
Struk Pemesanan
━━━━━━━━━━━━━━━━
No. Pesanan: LB-XXXXX-XXXXX
Tanggal: Bulan Tanggal, Tahun Jam:Menit:Detik
```

### 2. **Data Pelanggan**
```
📋 DATA PELANGGAN
Nama: [Nama Pelanggan]
Alamat: [Alamat Lengkap]
WhatsApp: [No WA]
```

### 3. **Daftar Pesanan**
```
PRODUK                          HARGA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🍜 Mie Bacokan × 1 | Lalaper    Rp 15.000
🍱 Kimbap × 1 | BipBipBite      Rp 20.000
```

### 4. **Ringkasan Pembayaran**
```
Subtotal: Rp 35.000
Ongkos Kirim: Rp 5.000
━━━━━━━━━━━━━━━━━━━━━━
TOTAL PEMBAYARAN: Rp 40.000
```

### 5. **Info Rekening**
```
💳 PILIH REKENING UNTUK TRANSFER:
🏦 BRI: 1234 5678 9012 345
🏦 BCA: 0987 6543 2100
🏦 Mandiri: 123 00 4567890
a.n Lala-Bipbite
```

---

## 🎯 Fitur Receipt Page

### 1. **Cetak Struk (Print Button)**
```javascript
Fungsi: Membuka dialog print browser
Hasil: User bisa print ke printer fisik
Format: Terlihat seperti struk kasir
Shortcut: Ctrl+P
```

### 2. **Download Struk (Download Button)**
```javascript
Fungsi: Download struk sebagai .txt file
Nama file: Struk-Pesanan-LB-XXXXX-XXXXX.txt
Format: Text plain (bisa dibuka di Notepad)
Hasil: File tersimpan di Downloads folder
```

### 3. **Kirim ke WhatsApp (Share Button)**
```javascript
Fungsi: Buka WhatsApp dengan struk otomatis
Recipient: 085954093522 (Admin)
Isi: Struk pemesanan lengkap terformat
Link: wa.me/6285954093522?text=[STRUK]
Hasil: User bisa langsung chat admin
```

### 4. **Nomor Pesanan Unik**
```javascript
Format: LB-[TIMESTAMP]-[RANDOM]
Contoh: LB-1700451234567-8942
Unik: Tidak akan pernah duplikat
Disimpan: Di sessionStorage
Ditampilkan: Di halaman receipt
```

---

## 🔧 Technical Details

### Data Flow:

**1. Checkout Form Submit:**
```javascript
// Di checkout.js
orderData = {
    nama: "Budi Santoso",
    alamat: "Jl. Merdeka No. 123",
    wa: "081234567890"
};

cartItems = [
    { id: 1, nama: "Mie Bacokan", harga: 15000, umkm: "Lalaper", gambar: "🍜" },
    { id: 6, nama: "Kimbap", harga: 20000, umkm: "BipBipBite", gambar: "🍱" }
];

// Simpan ke sessionStorage
sessionStorage.setItem('orderData', JSON.stringify(orderData));
sessionStorage.setItem('cartItems', JSON.stringify(cartItems));

// Redirect ke receipt.html
window.location.href = 'receipt.html';
```

**2. Receipt Page Load:**
```javascript
// Di receipt.js - loadOrderData()
- Load orderData dari sessionStorage
- Load cartItems dari sessionStorage
- Generate order number unik
- Generate tanggal & waktu
- Hitung subtotal & total
- Render receipt HTML
```

**3. User Actions:**

**Print:**
```javascript
printReceipt() {
    window.print(); // Buka dialog print browser
}
```

**Download:**
```javascript
downloadReceipt() {
    // Generate text format
    // Create blob
    // Download sebagai file .txt
}
```

**Share WhatsApp:**
```javascript
shareViaWhatsApp() {
    // Format message dengan struk lengkap
    // Buka wa.me dengan encoded message
    // User bisa langsung send ke admin
}
```

---

## 📱 Responsive Design

### Desktop (1200px+)
- Receipt container: 500px centered
- Font normal
- All buttons visible
- Grid 2 buttons

### Tablet (768px - 1199px)
- Receipt container: 90% width
- Font medium
- All buttons visible

### Mobile (480px - 767px)
- Receipt container: 100% width dengan margin
- Font slightly smaller
- Grid buttons collapse to single column
- Readable di HP

### Phone (<480px)
- Receipt container: Full width
- Font kecil tapi readable
- Single column buttons
- Optimal untuk mobile

---

## 🖨️ Print Friendly

### Print Styles:
```css
@media print {
    /* Hide: Navbar, buttons, notes */
    /* Show: Receipt content only */
    /* Black & white friendly */
    /* Proper page breaks */
}
```

### Print Output:
- Struk format kasir
- Nomor pesanan jelas
- Semua info terbaca
- Siap print ke kertas thermal printer

---

## 📊 Session Storage

### Data Disimpan di SessionStorage:
```javascript
sessionStorage.setItem('orderData', {...})
sessionStorage.setItem('cartItems', [...])
sessionStorage.setItem('orderNumber', 'LB-...')
sessionStorage.setItem('orderDate', '...')
```

### Saat Hapus?
- Ketika user menutup browser tab
- Ketika user clear session
- Tidak otomatis dihapus

### Tips:
- Untuk production, gunakan database
- SessionStorage = sementara (best for MVP)

---

## 🔗 Navigation

### Dari Receipt Page ke:
- **Beranda** → Click logo / "Beranda" link
- **Toko** → Click "Toko" link
- **Cart** → Click keranjang icon (kosong)
- **WhatsApp** → Click "Kirim ke WhatsApp Admin"

### Dari Receipt:
Tidak ada otomatis redirect. User bisa:
1. Pilih action (Print/Download/Share)
2. Navigate manual ke halaman lain
3. Tutup tab & mulai belanja lagi

---

## 📝 Contoh Struk Output

### Tampilan di Receipt HTML:
```
╔═════════════════════════════╗
║   🍜 LALA-BIPBITE 🍱       ║
║     Struk Pemesanan        ║
╚═════════════════════════════╝

Nomor Pesanan: LB-1700451234567-8942

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 DATA PELANGGAN
Nama: Budi Santoso
Alamat: Jl. Merdeka No. 123
WhatsApp: 081234567890

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PRODUK                    HARGA
🍜 Mie Bacokan × 1       Rp 15.000
🍱 Kimbap × 1            Rp 20.000

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Subtotal: Rp 35.000
Ongkos Kirim: Rp 5.000
TOTAL: Rp 40.000

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💳 TRANSFER KE:
🏦 BRI: 1234 5678 9012 345
🏦 BCA: 0987 6543 2100
🏦 Mandiri: 123 00 4567890

Terima Kasih!
```

---

## 🎯 User Experience Flow

### Skenario Pelanggan:

1. **Checkout:**
   - Isi form (Nama/Alamat/WA)
   - Klik "Pesan Sekarang"

2. **Receipt Page:**
   - Lihat struk lengkap
   - Lihat nomor pesanan unik
   - Lihat total pembayaran
   - Lihat rekening pilihan

3. **Pilih Action:**
   
   **Opsi A - Cetak:**
   - Klik "Cetak Struk"
   - Dialog print muncul
   - Pilih printer atau "Print to PDF"
   - Dapatkan file PDF struk

   **Opsi B - Download:**
   - Klik "Download"
   - File txt otomatis download
   - Tersimpan di Downloads folder
   - Bisa dibuka di Notepad

   **Opsi C - Kirim WhatsApp:**
   - Klik "Kirim ke WhatsApp Admin"
   - WhatsApp terbuka
   - Chat dengan admin sudah terisi struk
   - User tinggal klik send
   - Admin menerima struk lengkap

4. **Lanjutan:**
   - Admin terima & proses pesanan
   - User konfirmasi transfer dengan bukti
   - Pesanan dikirim

---

## 🚀 Testing Receipt Feature

### Test Cases:

**1. Generate Receipt:**
- [ ] Checkout → Receipt page muncul
- [ ] Struk berisi data pelanggan benar
- [ ] Nomor pesanan tergenerate unik
- [ ] Daftar produk lengkap
- [ ] Total harga benar

**2. Print Receipt:**
- [ ] Klik "Cetak Struk"
- [ ] Dialog print terbuka
- [ ] Preview terlihat seperti struk
- [ ] Bisa print ke printer
- [ ] Bisa "Print to PDF"

**3. Download Receipt:**
- [ ] Klik "Download"
- [ ] File .txt terdownload
- [ ] Nama file benar (Struk-Pesanan-...)
- [ ] File bisa dibuka di Notepad
- [ ] Isi text format terlihat rapi

**4. Share WhatsApp:**
- [ ] Klik "Kirim ke WhatsApp Admin"
- [ ] WhatsApp terbuka / tab baru
- [ ] Chat text sudah terisi struk
- [ ] Format pesan terlihat rapi
- [ ] Bisa di-send ke admin

**5. Responsive:**
- [ ] Desktop: Struk 500px centered
- [ ] Tablet: Struk 90% width
- [ ] Mobile: Struk full width
- [ ] Buttons responsive
- [ ] Text readable di semua ukuran

---

## 💡 Tips & Tricks

### Print ke PDF (Best Practice):
1. Klik "Cetak Struk"
2. Pilih "Print to PDF" (Chrome/Firefox)
3. Simpan dengan nama pesanan
4. Kirim email ke pelanggan

### Share Optimal:
1. Cetak dulu jika butuh hardcopy
2. Download jika perlu backup
3. Share WhatsApp untuk komunikasi real-time
4. Semua 3 bisa dilakukan

### Customization:
- Ubah logo: Edit `<h1>🍜 LALA-BIPBITE 🍱</h1>`
- Ubah warna: Edit CSS di receipt.html
- Ubah format: Edit template di renderReceipt()

---

## ✅ Checklist Features

- [x] Receipt page created
- [x] Order number generator
- [x] Print functionality
- [x] Download functionality
- [x] WhatsApp share integration
- [x] Responsive design
- [x] Print-friendly CSS
- [x] Professional struk format
- [x] Automatic date/time
- [x] Data validation
- [x] SessionStorage integration
- [x] Cart clearing after checkout

---

**Receipt Feature Complete! 🎉**

Website sekarang memiliki sistem struk lengkap yang professional!
