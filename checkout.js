// Checkout Page
function renderCheckoutOrder() {
    const checkoutOrderItems = document.getElementById('checkoutOrderItems');
    const checkoutSubtotal = document.getElementById('checkoutSubtotal');
    const checkoutTotal = document.getElementById('checkoutTotal');

    if (!checkoutOrderItems) return;

    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    checkoutOrderItems.innerHTML = cart.map(item => `
        <div class="order-item">
            <span>${item.gambar} ${item.nama}</span>
            <span>${formatRupiah(item.harga)}</span>
        </div>
    `).join('');

    const { subtotal, total } = calculateTotal();
    checkoutSubtotal.textContent = formatRupiah(subtotal);
    checkoutTotal.textContent = formatRupiah(total);
}

function handleCheckoutSubmit(event) {
    event.preventDefault();

    const nama = document.getElementById('namaCustomer').value.trim();
    const alamat = document.getElementById('alamatCustomer').value.trim();
    const wa = document.getElementById('waCustomer').value.trim();

    if (!nama || !alamat || !wa) {
        alert('Semua field harus diisi!');
        return;
    }

    // Save order data to session storage
    const orderData = {
        nama: nama,
        alamat: alamat,
        wa: wa
    };

    sessionStorage.setItem('orderData', JSON.stringify(orderData));
    sessionStorage.setItem('cartItems', JSON.stringify(cart));

    // Clear cart from localStorage
    localStorage.removeItem('cart');
    cart = [];
    
    // Redirect to receipt page
    window.location.href = 'receipt.html';
}

document.addEventListener('DOMContentLoaded', () => {
    renderCheckoutOrder();
    
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }
});
