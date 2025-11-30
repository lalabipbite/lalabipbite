// Fungsi Keranjang
let cart = [];

// Load cart dari localStorage
function loadCart() {
    const saved = localStorage.getItem('cart');
    cart = saved ? JSON.parse(saved) : [];
    updateCartCount();
}

// Save cart ke localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart count di navbar
function updateCartCount() {
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(el => {
        el.textContent = cart.length;
    });
}

// Tambah ke keranjang
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push({
            ...product,
            cartItemId: Date.now() // Unique ID untuk setiap item di keranjang
        });
        saveCart();
        showNotification(`${product.nama} ditambahkan ke keranjang!`);
    }
}

// Hapus dari keranjang
function removeFromCart(cartItemId) {
    cart = cart.filter(item => item.cartItemId !== cartItemId);
    saveCart();
    if (typeof renderCartItems === 'function') {
        renderCartItems();
    }
}

// Hitung total
function calculateTotal() {
    const subtotal = cart.reduce((sum, item) => sum + item.harga, 0);
    const shipping = 5000;
    const total = subtotal + shipping;
    return { subtotal, shipping, total };
}

// Format Rupiah
function formatRupiah(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Notifikasi
function showNotification(message) {
    // Simple alert, bisa diganti dengan toast notification lebih fancy
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Go to cart
function goToCart(event) {
    if (event) event.preventDefault();
    window.location.href = 'cart.html';
}

// Go to checkout
function goToCheckout() {
    if (cart.length === 0) {
        alert('Keranjang kosong! Silakan tambahkan produk terlebih dahulu.');
        return;
    }
    window.location.href = 'checkout.html';
}

// Load cart on page load
document.addEventListener('DOMContentLoaded', loadCart);
