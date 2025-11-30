// Data Produk
const products = [
    // BIPBIPBITE - Makanan Korea
    {
        id: 1,
        nama: "Bip Bap Lava",
        kategori: "makanan",
        harga: 18000,
        deskripsi: "Kimbap isi nasi, rumput laut, sayuran, telur, dan crispy chicken bites. Disajikan dengan saus hot lava dan saus keju yang gurih pedas.",
        gambar: "images/Bip Bap Lava.jpg",
        umkm: "BipBipBite",
        instagram: "@bipbipbite",
        link_instagram: "https://instagram.com/bipbipbite"
    },
    {
        id: 2,
        nama: "Bip Bap Cheese Mayo",
        kategori: "makanan",
        harga: 18000,
        deskripsi: "Kimbap dengan kombinasi nasi, rumput laut, sayuran, telur, crispy chicken bites, saus keju, dan mayonnaise. Rasanya creamy dan gurih.",
        gambar: "images/Bip Bap Cheese Mayo.jpg",
        umkm: "BipBipBite",
        instagram: "@bipbipbite",
        link_instagram: "https://instagram.com/bipbipbite"
    },
    {
        id: 3,
        nama: "Bip Bap Basic",
        kategori: "makanan",
        harga: 18000,
        deskripsi: "Kimbap dengan nasi, rumput laut, sayuran, telur, crispy chicken bites, serta perpaduan saus cabai & tomat dengan tambahan mayonnaise.",
        gambar: "images/Bip Bap Basic.jpg",
        umkm: "BipBipBite",
        instagram: "@bipbipbite",
        link_instagram: "https://instagram.com/bipbipbite"
    },
    {
        id: 4,
        nama: "Lil Bip Bap",
        kategori: "makanan",
        harga: 11000,
        deskripsi: "Ukuran lebih kecil dari Bip Bap, berisi nasi, rumput laut, sayuran, telur, dan pilihan saus tambahan: hot lava / keju / mayo / saus cabai.",
        gambar: "images/Lil Bip Bap.jpg",
        umkm: "BipBipBite",
        instagram: "@bipbipbite",
        link_instagram: "https://instagram.com/bipbipbite"
    },
    {
        id: 5,
        nama: "Fried Dim Bite",
        kategori: "makanan",
        harga: 5000,
        deskripsi: "Dimsum goreng dengan isian keju melted. Cocok sebagai snack gurih yang renyah di luar, lembut di dalam. (Rp5.000/pcs atau Bundle 3 pcs + saus lava = Rp15.000)",
        gambar: "images/Fried Dim Bite.jpg",
        umkm: "BipBipBite",
        instagram: "@bipbipbite",
        link_instagram: "https://instagram.com/bipbipbite"
    },
    {
        id: 6,
        nama: "Mac We Bite",
        kategori: "makanan",
        harga: 10000,
        deskripsi: "Porsi macaroni lembut dengan bumbu chili seasoning (bisa request rasa jagung manis), bawang, dan rempah gurih. Disajikan dalam cup 500ml.",
        gambar: "images/Mac We Bite.jpg",
        umkm: "BipBipBite",
        instagram: "@bipbipbite",
        link_instagram: "https://instagram.com/bipbipbite"
    },
    {
        id: 7,
        nama: "Mac De Bite",
        kategori: "makanan",
        harga: 10000,
        deskripsi: "Macaroni renyah yang digoreng kering dengan chili seasoning (bisa request rasa jagung manis), bawang, dan rempah gurih. Cocok sebagai camilan pedas renyah.",
        gambar: "images/Mac De Bite.jpg",
        umkm: "BipBipBite",
        instagram: "@bipbipbite",
        link_instagram: "https://instagram.com/bipbipbite"
    },
    // LALAPER - Makanan
    {
        id: 8,
        nama: "Donat",
        kategori: "makanan",
        harga: 5000,
        deskripsi: "Donat lembut dengan topping rasa strawberry, matcha, oreo dan coklat. (2 pcs)",
        gambar: "images/Donat.png",
        umkm: "Lalaper",
        instagram: "@lalaperr.id",
        link_instagram: "https://instagram.com/lalaperr.id"
    },
    {
        id: 9,
        nama: "Sandwich",
        kategori: "makanan",
        harga: 6000,
        deskripsi: "Roti lapis premium dengan perpaduan daging dan sayur segar dengan keju. (Size S: Rp6.000 / Size L: Rp10.000)",
        gambar: "images/Sandwich.png",
        umkm: "Lalaper",
        instagram: "@lalaperr.id",
        link_instagram: "https://instagram.com/lalaperr.id"
    },
    {
        id: 10,
        nama: "Mie Bacokan",
        kategori: "makanan",
        harga: 15000,
        deskripsi: "Mie pedas dengan 3 level pedas beserta topping ayam, pangsit dan daun bawang yang menambah estetika dan menggugah selera.",
        gambar: "images/Mie Bacokan.png",
        umkm: "Lalaper",
        instagram: "@lalaperr.id",
        link_instagram: "https://instagram.com/lalaperr.id"
    },
    {
        id: 11,
        nama: "Odeng",
        kategori: "makanan",
        harga: 15000,
        deskripsi: "Makanan odeng khas Korea Selatan dengan cita rasa yang khas.",
        gambar: "images/Odeng.png",
        umkm: "Lalaper",
        instagram: "@lalaperr.id",
        link_instagram: "https://instagram.com/lalaperr.id"
    },
    {
        id: 12,
        nama: "Pie Buah",
        kategori: "makanan",
        harga: 5000,
        deskripsi: "Pie dengan topping berbagai buah dan fla yang lezat dan bikin ketagihan.",
        gambar: "images/Pie Buah.png",
        umkm: "Lalaper",
        instagram: "@lalaperr.id",
        link_instagram: "https://instagram.com/lalaperr.id"
    },
    {
        id: 13,
        nama: "Chicaca",
        kategori: "makanan",
        harga: 15000,
        deskripsi: "Chips campur-campur dengan aneka topping yang lezat, menarik dan kekinian.",
        gambar: "images/Chicaca.png",
        umkm: "Lalaper",
        instagram: "@lalaperr.id",
        link_instagram: "https://instagram.com/lalaperr.id"
    },
    // LALAPER - Minuman
    {
        id: 14,
        nama: "Thai Tea",
        kategori: "minuman",
        harga: 8000,
        deskripsi: "Minuman teh khas Thailand yang otentik.",
        gambar: "images/Thai Tea.png",
        umkm: "Lalaper",
        instagram: "@lalaperr.id",
        link_instagram: "https://instagram.com/lalaperr.id"
    },
    {
        id: 15,
        nama: "Green Tea",
        kategori: "minuman",
        harga: 8000,
        deskripsi: "Teh hijau dengan rasa manis yang menyegarkan.",
        gambar: "images/Green Tea.png",
        umkm: "Lalaper",
        instagram: "@lalaperr.id",
        link_instagram: "https://instagram.com/lalaperr.id"
    }
];

// Data UMKM
const umkms = {
    "Lalaper": {
        instagram: "@lalaperr.id",
        link: "https://instagram.com/lalaperr.id"
    },
    "BipBipBite": {
        instagram: "@bipbipbite",
        link: "https://instagram.com/bipbipbite"
    }
};

// Dummy Rekening
const rekening = [
    {
        bank: "BRI",
        nomor: "1234 5678 9012 345",
        atas_nama: "Bite'ry"
    },
    {
        bank: "BCA",
        nomor: "0987 6543 2100",
        atas_nama: "Bite'ry"
    },
    {
        bank: "Mandiri",
        nomor: "123 00 4567890",
        atas_nama: "Bite'ry"
    }
];

// Kontak Admin
const adminContact = {
    wa: "085954093522"
};
