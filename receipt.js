// Receipt Page Script
let orderData = {};

function generateOrderNumber() {
    const timestamp = new Date().getTime();
    const random = Math.floor(Math.random() * 10000);
    return `LB-${timestamp}-${random}`.slice(0, 20);
}

function formatReceiptDate() {
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    return new Date().toLocaleString('id-ID', options);
}

function loadOrderData() {
    const saved = sessionStorage.getItem('orderData');
    if (!saved) {
        window.location.href = 'checkout.html';
        return;
    }
    
    orderData = JSON.parse(saved);
    renderReceipt();
}

function renderReceipt() {
    const orderNumber = generateOrderNumber();
    const receiptDate = formatReceiptDate();
    const { subtotal, total } = calculateTotal();

    // Order Number
    document.getElementById('orderNumber').innerHTML = `
        Nomor Pesanan: <span style="font-size: 1.2em;">${orderNumber}</span>
    `;

    // Receipt Content
    const receiptHTML = `
        <div class="receipt-header">
            <h1>🍜 LALA-BIPBITE 🍱</h1>
            <p>Struk Pemesanan</p>
            <p>━━━━━━━━━━━━━━━━━━━━━━━━━</p>
            <p style="font-size: 0.85rem;">No. Pesanan: ${orderNumber}</p>
            <p style="font-size: 0.85rem;">${receiptDate}</p>
        </div>

        <div class="customer-info">
            <strong>📋 DATA PELANGGAN</strong>
            <div style="border-bottom: 1px dashed #333; padding-bottom: 0.5rem; margin-bottom: 0.5rem;">
                Nama: ${orderData.nama}<br>
                Alamat: ${orderData.alamat}<br>
                WhatsApp: ${orderData.wa}
            </div>
        </div>

        <div class="receipt-divider"></div>

        <div class="receipt-items">
            <div class="receipt-row header">
                <span>PRODUK</span>
                <span class="item-price">HARGA</span>
            </div>
            ${renderReceiptItems()}
        </div>

        <div class="receipt-divider"></div>

        <div class="receipt-row">
            <span>Subtotal</span>
            <span>${formatRupiah(subtotal)}</span>
        </div>
        <div class="receipt-row">
            <span>Ongkos Kirim</span>
            <span>Rp 5.000</span>
        </div>
        <div class="receipt-row total">
            <span>TOTAL PEMBAYARAN</span>
            <span>${formatRupiah(total)}</span>
        </div>

        <div class="receipt-divider"></div>

        <div class="receipt-footer">
            <p><strong>💳 PILIH REKENING UNTUK TRANSFER:</strong></p>
            <p>━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>
            <p><strong>🏦 BRI</strong><br>1234 5678 9012 345</p>
            <p><strong>🏦 BCA</strong><br>0987 6543 2100</p>
            <p><strong>🏦 Mandiri</strong><br>123 00 4567890</p>
            <p style="margin-top: 1rem;">a.n Lala-Bipbite</p>
            <p>━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>
            <p style="margin-top: 1rem; font-weight: bold;">⚠️ PENTING!</p>
            <p>Setelah transfer, konfirmasi ke:<br><strong>WhatsApp: 085954093522</strong><br>dengan screenshot bukti transfer</p>
            <p>━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>
            <p style="margin-top: 1rem;">Terima Kasih Telah Berbelanja!</p>
            <p>🙏 Lala-Bipbite</p>
        </div>
    `;

    document.getElementById('receiptContent').innerHTML = receiptHTML;
    
    // Save order number to session
    sessionStorage.setItem('orderNumber', orderNumber);
    sessionStorage.setItem('orderDate', receiptDate);
}

function renderReceiptItems() {
    const items = JSON.parse(sessionStorage.getItem('cartItems') || '[]');
    
    if (items.length === 0) {
        return '<div class="receipt-row"><span colspan="2">Tidak ada item</span></div>';
    }

    return items.map(item => `
        <div class="receipt-item">
            <div class="item-image">
                <img src="${item.gambar}" alt="${item.nama}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
            </div>
            <div class="item-details">
                <div class="item-name">${item.nama}</div>
                <div class="receipt-row" style="border: none; margin: 0;">
                    <span style="color: #666;">× 1 | ${item.umkm}</span>
                    <span class="item-price">${formatRupiah(item.harga)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function calculateTotal() {
    const items = JSON.parse(sessionStorage.getItem('cartItems') || '[]');
    const subtotal = items.reduce((sum, item) => sum + item.harga, 0);
    const shipping = 5000;
    const total = subtotal + shipping;
    return { subtotal, shipping, total };
}

function formatRupiah(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

function printReceipt() {
    window.print();
}

function downloadReceipt() {
    const orderNumber = sessionStorage.getItem('orderNumber');
    const element = document.getElementById('receiptContent');
    const opt = {
        margin: 10,
        filename: `Struk-Pesanan-${orderNumber}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };

    // Simple text download if html2pdf not available
    const receiptText = generateReceiptText();
    const blob = new Blob([receiptText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Struk-Pesanan-${orderNumber}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
}

function generateReceiptText() {
    const orderNumber = sessionStorage.getItem('orderNumber');
    const receiptDate = sessionStorage.getItem('orderDate');
    const items = JSON.parse(sessionStorage.getItem('cartItems') || '[]');
    const { subtotal, total } = calculateTotal();

    let text = `
╔════════════════════════════════════════╗
║         🍜 LALA-BIPBITE 🍱            ║
║            STRUK PEMESANAN             ║
╚════════════════════════════════════════╝

Nomor Pesanan: ${orderNumber}
Tanggal: ${receiptDate}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 DATA PELANGGAN
Nama: ${orderData.nama}
Alamat: ${orderData.alamat}
WhatsApp: ${orderData.wa}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📦 DAFTAR PESANAN:
`;

    items.forEach(item => {
        text += `\n• ${item.nama}
   UMKM: ${item.umkm}
   Harga: ${formatRupiah(item.harga)}
`;
    });

    text += `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Subtotal: ${formatRupiah(subtotal)}
Ongkos Kirim: Rp 5.000
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TOTAL: ${formatRupiah(total)}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💳 PILIH REKENING UNTUK TRANSFER:

🏦 BRI
   1234 5678 9012 345
   a.n Lala-Bipbite

🏦 BCA
   0987 6543 2100
   a.n Lala-Bipbite

🏦 Mandiri
   123 00 4567890
   a.n Lala-Bipbite

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚠️ PENTING!
Setelah transfer, konfirmasi ke:
WhatsApp: 085954093522
dengan screenshot bukti transfer

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Terima Kasih Telah Berbelanja!
🙏 Lala-Bipbite
`;

    return text;
}

function shareViaWhatsApp() {
    const orderNumber = sessionStorage.getItem('orderNumber');
    const items = JSON.parse(sessionStorage.getItem('cartItems') || '[]');
    const { subtotal, total } = calculateTotal();

    const itemsList = items.map(item => 
        `• ${item.nama} (${item.umkm}) - ${formatRupiah(item.harga)}`
    ).join('\n');

    const message = `
*🧾 STRUK PEMESANAN - LALA-BIPBITE*

*Nomor Pesanan:* ${orderNumber}

*👤 Data Pelanggan:*
Nama: ${orderData.nama}
Alamat: ${orderData.alamat}
WhatsApp: ${orderData.wa}

*📦 Pesanan Saya:*
${itemsList}

*💰 Ringkasan Pembayaran:*
Subtotal: ${formatRupiah(subtotal)}
Ongkos Kirim: Rp 5.000
*Total: ${formatRupiah(total)}*

*💳 Pilih Rekening Untuk Transfer:*

🏦 *BRI*
1234 5678 9012 345
a.n Lala-Bipbite

🏦 *BCA*
0987 6543 2100
a.n Lala-Bipbite

🏦 *Mandiri*
123 00 4567890
a.n Lala-Bipbite

*⚠️ Setelah transfer, saya akan mengirimkan screenshot bukti transfer untuk konfirmasi.*

Terima kasih! 🙏
`;

    const waNumber = '6285954093522';
    const encodedMessage = encodeURIComponent(message);
    const waLink = `https://wa.me/${waNumber}?text=${encodedMessage}`;

    window.open(waLink, '_blank');
}

// Load order data on page load
document.addEventListener('DOMContentLoaded', loadOrderData);
