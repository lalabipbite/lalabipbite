// Cart Page
function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const subtotalEl = document.getElementById('subtotal');
    const totalEl = document.getElementById('total');

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <p>Keranjang Anda kosong</p>
                <a href="shop.html" class="continue-shopping">Lanjut Belanja</a>
            </div>
        `;
        subtotalEl.textContent = 'Rp 0';
        totalEl.textContent = 'Rp 0';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.gambar}" alt="${item.nama}">
            </div>
            <div class="cart-item-details">
                <h4>${item.nama}</h4>
                <p class="cart-item-umkm">Dari: ${item.umkm}</p>
                <p class="cart-item-price">${formatRupiah(item.harga)}</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.cartItemId})">Hapus</button>
        </div>
    `).join('');

    // Update summary
    const { subtotal, total } = calculateTotal();
    subtotalEl.textContent = formatRupiah(subtotal);
    totalEl.textContent = formatRupiah(total);
}

document.addEventListener('DOMContentLoaded', renderCartItems);
