// Shop Page - Products & Filter
let currentFilter = 'semua';
let currentUMKM = 'semua';

function renderProducts(filter = 'semua', umkmFilter = 'semua') {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    let filtered = products;
    if (filter !== 'semua') {
        filtered = filtered.filter(p => p.kategori === filter);
    }
    if (umkmFilter !== 'semua') {
        filtered = filtered.filter(p => p.umkm === umkmFilter);
    }

    productsGrid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.gambar}" alt="${product.nama}">
            </div>
            <h3>${product.nama}</h3>
            <p class="product-category">${product.kategori}</p>
            <p class="product-price">${formatRupiah(product.harga)}</p>
            <p class="product-umkm">Dari: ${product.umkm}</p>
            <button class="view-details-btn" onclick="openProductDetail(${product.id})">Lihat Detail</button>
        </div>
    `).join('');
}

function filterProducts(category) {
    currentFilter = category;
    
    // Update button active state in kategori section
    const filterSection = event.target.closest('.filter-section');
    filterSection.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderProducts(category, currentUMKM);
}

function filterByUMKM(umkm) {
    currentUMKM = umkm;
    
    // Update button active state in UMKM section
    const filterSection = event.target.closest('.filter-section');
    filterSection.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderProducts(currentFilter, umkm);
}

function openProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">
                <img src="${product.gambar}" alt="${product.nama}">
            </div>
            <div class="product-detail-info">
                <h2>${product.nama}</h2>
                <p class="product-detail-price">${formatRupiah(product.harga)}</p>
                <p class="product-detail-desc">${product.deskripsi}</p>
                
                <div class="umkm-info">
                    <p><strong>ℹ️ Produk ini berasal dari UMKM ${product.umkm}</strong></p>
                    <p>Ikuti kami di Instagram: <a href="${product.link_instagram}" target="_blank">${product.instagram}</a></p>
                </div>
                
                <button class="add-to-cart-btn" onclick="addToCartAndClose(${product.id})">
                    Tambah ke Keranjang
                </button>
            </div>
        </div>
    `;

    modal.style.display = 'block';
}

function addToCartAndClose(productId) {
    addToCart(productId);
    closeModal();
}

function closeModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});
