// Home Page - Featured Products
function renderFeaturedProducts() {
    const featuredContainer = document.getElementById('featuredProducts');
    if (!featuredContainer) return;

    // Ambil 3 produk BipBipBite (ID 9-15) dan 3 produk Lalaper (ID 1-8)
    const bipbipbiteProducts = products.filter(p => p.umkm === 'BipBipBite').slice(0, 3);
    const lalaperProducts = products.filter(p => p.umkm === 'Lalaper').slice(0, 3);
    
    // Gabungkan: BipBipBite dulu, kemudian Lalaper
    const featured = [...bipbipbiteProducts, ...lalaperProducts];
    
    featuredContainer.innerHTML = featured.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.gambar}" alt="${product.nama}">
            </div>
            <h3>${product.nama}</h3>
            <p class="product-price">${formatRupiah(product.harga)}</p>
            <p class="product-umkm">Dari: ${product.umkm}</p>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Tambah ke Keranjang</button>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', renderFeaturedProducts);
