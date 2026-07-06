/* ==========================================================================
   MENU DATA SYSTEM
   ========================================================================== */
const MENU_DATA = [
    // --- MASAKAN IKAN ---
    // Mujair/Nila
{ id: 'nila-asem-manis', name: 'Mujair/Nila Asem Manis', price: 11000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Nila & Mujair', badges: ['Favorit'], image: 'assets/masakan-ikan/nila-asem-manis.jpg' },
{ id: 'nila-bakar', name: 'Mujair/Nila Bakar', price: 11000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Nila & Mujair', badges: [], image: 'assets/masakan-ikan/nila-bakar.jpg' },
{ id: 'nila-bakar-madu', name: 'Mujair/Nila Bakar Madu', price: 11000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Nila & Mujair', badges: ['Rekomendasi'], image: 'assets/masakan-ikan/nila-bakar-madu.jpg' },
{ id: 'nila-bumbu-rujak', name: 'Mujair/Nila Bumbu Rujak', price: 11000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Nila & Mujair', badges: ['Pedas'], image: 'assets/masakan-ikan/nila-bumbu-rujak.jpg' },
{ id: 'nila-cabe-ijo', name: 'Mujair/Nila Cabe Ijo', price: 11000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Nila & Mujair', badges: ['Pedas'], image: 'assets/masakan-ikan/nila-cabe-ijo.jpg' },
{ id: 'nila-goreng', name: 'Mujair/Nila Goreng', price: 11000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Nila & Mujair', badges: [], image: 'assets/masakan-ikan/nila-goreng.jpg' },
{ id: 'nila-pecak', name: 'Mujair/Nila Pecak', price: 11000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Nila & Mujair', badges: [], image: 'assets/masakan-ikan/nila-pecak.jpg' },
{ id: 'nila-pesmol', name: 'Mujair/Nila Pesmol', price: 11000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Nila & Mujair', badges: [], image: 'assets/masakan-ikan/nila-pesmol.jpg' },
{ id: 'nila-saus-tiram', name: 'Mujair/Nila Saus Tiram', price: 11000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Nila & Mujair', badges: [], image: 'assets/masakan-ikan/nila-saus-tiram.jpg' },
{ id: 'nila-tauco', name: 'Mujair/Nila Tauco', price: 11000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Nila & Mujair', badges: [], image: 'assets/masakan-ikan/nila-tauco.jpg' },

    // Ikan Mas
{ id: 'mas-asem-manis', name: 'Ikan Mas Asem Manis', price: 10000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Mas', badges: [], image: 'assets/masakan-ikan/mas-asem-manis.jpg' },
{ id: 'mas-bakar', name: 'Ikan Mas Bakar', price: 10000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Mas', badges: [], image: 'assets/masakan-ikan/mas-bakar.jpg' },
{ id: 'mas-bakar-madu', name: 'Ikan Mas Bakar Madu', price: 10000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Mas', badges: [], image: 'assets/masakan-ikan/mas-bakar-madu.jpg' },
{ id: 'mas-bumbu-rujak', name: 'Ikan Mas Bumbu Rujak', price: 10000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Mas', badges: [], image: 'assets/masakan-ikan/mas-bumbu-rujak.jpg' },
{ id: 'mas-goreng', name: 'Ikan Mas Goreng', price: 10000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Mas', badges: [], image: 'assets/masakan-ikan/mas-goreng.jpg' },
{ id: 'mas-pecak', name: 'Ikan Mas Pecak', price: 10000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Mas', badges: [], image: 'assets/masakan-ikan/mas-pecak.jpg' },
{ id: 'mas-pesmol', name: 'Ikan Mas Pesmol', price: 10000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Mas', badges: [], image: 'assets/masakan-ikan/mas-pesmol.jpg' },
{ id: 'mas-tauco', name: 'Ikan Mas Tauco', price: 10000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Mas', badges: [], image: 'assets/masakan-ikan/mas-tauco.jpg' },

    // Ikan Patin
{ id: 'patin-bakar-madu', name: 'Ikan Patin Bakar Madu', price: 50000, unit: 'ekor', category: 'masakan-ikan', subcategory: 'Ikan Patin', badges: ['Rekomendasi'], image: 'assets/masakan-ikan/patin-bakar-madu.jpg' },
{ id: 'patin-goreng', name: 'Ikan Patin Goreng', price: 50000, unit: 'ekor', category: 'masakan-ikan', subcategory: 'Ikan Patin', badges: [], image: 'assets/masakan-ikan/patin-goreng.jpg' },
{ id: 'patin-pesmol', name: 'Ikan Patin Pesmol', price: 50000, unit: 'ekor', category: 'masakan-ikan', subcategory: 'Ikan Patin', badges: [], image: 'assets/masakan-ikan/patin-pesmol.jpg' },
{ id: 'patin-pindang', name: 'Ikan Patin Pindang', price: 50000, unit: 'ekor', category: 'masakan-ikan', subcategory: 'Ikan Patin', badges: [], image: 'assets/masakan-ikan/patin-pindang.jpg' },
{ id: 'patin-sop', name: 'Ikan Patin Sop', price: 50000, unit: 'ekor', category: 'masakan-ikan', subcategory: 'Ikan Patin', badges: [], image: 'assets/masakan-ikan/patin-sop.jpg' },

    // Pepes & Lainnya
{ id: 'pepes-mas', name: 'Pepes Ikan Mas', price: 60000, unit: 'ekor', category: 'masakan-ikan', subcategory: 'Pepes & Lainnya', badges: ['Favorit'], image: 'assets/masakan-ikan/pepes-mas.jpg' },
{ id: 'pepes-isi-perut', name: 'Pepes Isi Perut Ikan', price: 15000, unit: 'bks', category: 'masakan-ikan', subcategory: 'Pepes & Lainnya', badges: [], image: 'assets/masakan-ikan/pepes-isi-perut.jpg' },
{ id: 'pepes-peda', name: 'Pepes Ikan Peda', price: 15000, unit: 'bks', category: 'masakan-ikan', subcategory: 'Pepes & Lainnya', badges: [], image: 'assets/masakan-ikan/pepes-peda.jpg' },
{ id: 'pepes-jambal', name: 'Pepes Jambal', price: 15000, unit: 'bks', category: 'masakan-ikan', subcategory: 'Pepes & Lainnya', badges: [], image: 'assets/masakan-ikan/pepes-jambal.jpg' },
{ id: 'gabus-asin', name: 'Gabus Asin', price: 15000, unit: 'porsi', category: 'masakan-ikan', subcategory: 'Pepes & Lainnya', badges: [], image: 'assets/masakan-ikan/gabus-asin.jpg' },
{ id: 'teri-goreng', name: 'Ikan Teri Goreng', price: 10000, unit: 'porsi', category: 'masakan-ikan', subcategory: 'Pepes & Lainnya', badges: [], image: 'assets/masakan-ikan/teri-goreng.jpg' },

    // Ikan Gurame
{ id: 'gurame-asem-manis', name: 'Ikan Gurame Asam Manis', price: 12000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Gurame', badges: [], image: 'assets/masakan-ikan/gurame-asem-manis.jpg' },
{ id: 'gurame-bakar', name: 'Ikan Gurame Bakar', price: 12000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Gurame', badges: [], image: 'assets/masakan-ikan/gurame-bakar.jpg' },
{ id: 'gurame-bakar-madu', name: 'Ikan Gurame Bakar Madu', price: 12000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Gurame', badges: ['Favorit'], image: 'assets/masakan-ikan/gurame-bakar-madu.jpg' },
{ id: 'gurame-bumbu-rujak', name: 'Ikan Gurame Bumbu Rujak', price: 12000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Gurame', badges: [], image: 'assets/masakan-ikan/gurame-bumbu-rujak.jpg' },
{ id: 'gurame-cabe-ijo', name: 'Ikan Gurame Cabe Ijo', price: 12000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Gurame', badges: ['Pedas'], image: 'assets/masakan-ikan/gurame-cabe-ijo.jpg' },
{ id: 'gurame-goreng', name: 'Ikan Gurame Goreng', price: 12000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Gurame', badges: [], image: 'assets/masakan-ikan/gurame-goreng.jpg' },
{ id: 'gurame-pecak', name: 'Ikan Gurame Pecak', price: 12000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Gurame', badges: [], image: 'assets/masakan-ikan/gurame-pecak.jpg' },
{ id: 'gurame-pesmol', name: 'Ikan Gurame Pesmol', price: 12000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Gurame', badges: [], image: 'assets/masakan-ikan/gurame-pesmol.jpg' },
{ id: 'gurame-saus-tiram', name: 'Ikan Gurame Saus Tiram', price: 12000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Gurame', badges: [], image: 'assets/masakan-ikan/gurame-saus-tiram.jpg' },
{ id: 'gurame-sop', name: 'Ikan Gurame Sop', price: 12000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Gurame', badges: [], image: 'assets/masakan-ikan/gurame-sop.jpg' },
{ id: 'gurame-tauco', name: 'Ikan Gurame Tauco', price: 12000, unit: 'ons', category: 'masakan-ikan', subcategory: 'Ikan Gurame', badges: [], image: 'assets/masakan-ikan/gurame-tauco.jpg' },


    // --- MASAKAN AYAM & BEBEK ---
    // Ayam Biasa
{ id: 'ayam-asem-manis', name: 'Ayam Asem Manis', price: 15000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam', badges: [], image: 'assets/masakan-ayam/ayam-asem-manis.jpg' },
{ id: 'ayam-bakar', name: 'Ayam Bakar', price: 15000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam', badges: [], image: 'assets/masakan-ayam/ayam-bakar.jpg' },
{ id: 'ayam-bakar-madu', name: 'Ayam Bakar Madu', price: 15000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam', badges: ['Favorit'], image: 'assets/masakan-ayam/ayam-bakar-madu.jpg' },
{ id: 'ayam-bakar-petis', name: 'Ayam Bakar Petis', price: 15000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam', badges: [], image: 'assets/masakan-ayam/ayam-bakar-petis.jpg' },
{ id: 'ayam-cabe-ijo', name: 'Ayam Cabe Ijo', price: 15000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam', badges: ['Pedas'], image: 'assets/masakan-ayam/ayam-cabe-ijo.jpg' },
{ id: 'ayam-geprek', name: 'Ayam Geprek', price: 15000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam', badges: ['Pedas'], image: 'assets/masakan-ayam/ayam-geprek.jpg' },
{ id: 'ayam-goreng-kriuk', name: 'Ayam Goreng Kriuk', price: 15000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam', badges: [], image: 'assets/masakan-ayam/ayam-goreng-kriuk.jpg' },
{ id: 'ayam-pecak', name: 'Ayam Pecak', price: 15000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam', badges: [], image: 'assets/masakan-ayam/ayam-pecak.jpg' },
{ id: 'ayam-saus-tiram', name: 'Ayam Saus Tiram', price: 15000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam', badges: [], image: 'assets/masakan-ayam/ayam-saus-tiram.jpg' },

    // Ayam Kampung
{ id: 'ayam-k-bakar-madu', name: 'Ayam Kampung Bakar Madu', price: 20000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam Kampung', badges: ['Rekomendasi'], image: 'assets/masakan-ayam/ayam-k-bakar-madu.jpg' },
{ id: 'ayam-k-geprek', name: 'Ayam Kampung Geprek', price: 20000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam Kampung', badges: ['Pedas'], image: 'assets/masakan-ayam/ayam-k-geprek.jpg' },
{ id: 'ayam-k-goreng', name: 'Ayam Kampung Goreng', price: 20000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam Kampung', badges: [], image: 'assets/masakan-ayam/ayam-k-goreng.jpg' },

    // Bebek
{ id: 'bebek-goreng', name: 'Bebek Goreng', price: 25000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Bebek', badges: [], image: 'assets/masakan-ayam/bebek-goreng.jpg' },
{ id: 'bebek-geprek', name: 'Bebek Geprek', price: 25000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Bebek', badges: ['Pedas'], image: 'assets/masakan-ayam/bebek-geprek.jpg' },
{ id: 'bebek-cabe-ijo', name: 'Bebek Cabe Ijo', price: 25000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Bebek', badges: ['Pedas'], image: 'assets/masakan-ayam/bebek-cabe-ijo.jpg' },
{ id: 'bebek-bakar', name: 'Bebek Bakar', price: 25000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Bebek', badges: [], image: 'assets/masakan-ayam/bebek-bakar.jpg' },

    // Ayam Taliwang
{ id: 'taliwang-ekor', name: 'Ayam Taliwang Khas Lombok (1 Ekor)', price: 65000, unit: 'ekor', category: 'masakan-ayam', subcategory: 'Ayam Taliwang', badges: ['Favorit'], image: 'assets/masakan-ayam/taliwang-ekor.jpg' },
{ id: 'taliwang-setengah', name: 'Ayam Taliwang Khas Lombok (1/2 Ekor)', price: 35000, unit: 'porsi', category: 'masakan-ayam', subcategory: 'Ayam Taliwang', badges: [], image: 'assets/masakan-ayam/taliwang-setengah.jpg' },


    // --- ANEKA MASAKAN ---
    // Nasi
    { id: 'nasi-putih', name: 'Nasi Putih', price: 6000, unit: 'porsi', category: 'aneka-masakan', subcategory: 'Nasi & Olahan', badges: [], image: 'assets/aneka-masakan/nasi-putih.jpg', description: 'Nasi putih hangat berkualitas tinggi yang pulen dan harum.' },
    { id: 'nasi-timbel', name: 'Nasi Timbel', price: 6000, unit: 'porsi', category: 'aneka-masakan', subcategory: 'Nasi & Olahan', badges: ['Rekomendasi'], image: 'assets/aneka-masakan/nasi-timbel.jpg', description: 'Nasi timbel khas Sunda dibungkus daun pisang yang harum, disajikan lengkap dengan tempe, tahu, ikan asin, lalapan, sambal, dan sayur asem segar.' },
{ id: 'nasi-bakul', name: 'Nasi Bakul (untuk 5 porsi)', price: 25000, unit: 'bakul', category: 'aneka-masakan', subcategory: 'Nasi & Olahan', badges: ['Favorit'], image: 'assets/aneka-masakan/nasi-bakul.jpg' },
{ id: 'nasgor-spesial', name: 'Nasi Goreng Spesial', price: 20000, unit: 'porsi', category: 'aneka-masakan', subcategory: 'Nasi & Olahan', badges: [], image: 'assets/aneka-masakan/nasgor-spesial.jpg' },

    // Pendamping
{ id: 'kerupuk', name: 'Kerupuk', price: 2000, unit: 'pcs', category: 'aneka-masakan', subcategory: 'Gorengan & Lauk', badges: [], image: 'assets/aneka-masakan/kerupuk.jpg' },
{ id: 'bakwan-jagung', name: 'Bakwan Jagung Manis', price: 15000, unit: 'porsi', category: 'aneka-masakan', subcategory: 'Gorengan & Lauk', badges: [], image: 'assets/aneka-masakan/bakwan-jagung.jpg' },
{ id: 'tahu-goreng', name: 'Tahu Goreng', price: 2500, unit: 'pcs', category: 'aneka-masakan', subcategory: 'Gorengan & Lauk', badges: [], image: 'assets/aneka-masakan/tahu-goreng.jpg' },
{ id: 'tempe-goreng', name: 'Tempe Goreng', price: 2500, unit: 'pcs', category: 'aneka-masakan', subcategory: 'Gorengan & Lauk', badges: [], image: 'assets/aneka-masakan/tempe-goreng.jpg' },
{ id: 'tahu-tepung', name: 'Tahu Tepung', price: 3000, unit: 'pcs', category: 'aneka-masakan', subcategory: 'Gorengan & Lauk', badges: [], image: 'assets/aneka-masakan/tahu-tepung.jpg' },
{ id: 'tempe-tepung', name: 'Tempe Tepung', price: 3000, unit: 'pcs', category: 'aneka-masakan', subcategory: 'Gorengan & Lauk', badges: [], image: 'assets/aneka-masakan/tempe-tepung.jpg' },
{ id: 'telur-mata-sapi-dadar', name: 'Telur Mata Sapi/Dadar', price: 7000, unit: 'pcs', category: 'aneka-masakan', subcategory: 'Gorengan & Lauk', badges: [], image: 'assets/aneka-masakan/telur-mata-sapi-dadar.jpg' },

    // Kulit Ayam Crispy
{ id: 'kulit-crispy-original', name: 'Kulit Ayam Crispy Original', price: 12000, unit: 'porsi', category: 'aneka-masakan', subcategory: 'Kulit Crispy', badges: [], image: 'assets/aneka-masakan/kulit-crispy-original.jpg' },
{ id: 'kulit-crispy-ijo', name: 'Kulit Ayam Crispy Cabe Ijo', price: 15000, unit: 'porsi', category: 'aneka-masakan', subcategory: 'Kulit Crispy', badges: ['Pedas'], image: 'assets/aneka-masakan/kulit-crispy-ijo.jpg' },
{ id: 'kulit-crispy-geprek', name: 'Kulit Ayam Crispy Geprek', price: 15000, unit: 'porsi', category: 'aneka-masakan', subcategory: 'Kulit Crispy', badges: ['Pedas'], image: 'assets/aneka-masakan/kulit-crispy-geprek.jpg' },


    // --- PAKET HEMAT ---
    { 
        id: 'paket-4-orang', 
        name: 'Paket 4 Orang', 
        price: 175000, 
        unit: 'paket', 
        category: 'paket', 
        subcategory: 'Paket Lesehan', 
        badges: ['Hemat', 'Favorit'],
        description: 'Menu: 4 Nasi Putih, 2 potong Ayam, 1 ekor Ikan Mas, 1 Sayur Asem, 1 Cah Kangkung, 1 Karedok, 1 Ikan Asin, 2 Empal, 2 Tahu & 2 Tempe, 4 Es Teh Manis',
        image: 'assets/paket/paket-4-orang.jpg',
    },
    { 
        id: 'paket-6-orang', 
        name: 'Paket 6 Orang', 
        price: 275000, 
        unit: 'paket', 
        category: 'paket', 
        subcategory: 'Paket Lesehan', 
        badges: ['Hemat', 'Rekomendasi'],
        description: 'Menu: 6 Nasi Putih, 2 potong Ayam, 1 ekor Ikan Nila, 1 ekor Ikan Mas, 2 Sayur Asem, 2 Cah Kangkung, 1 Karedok, 2 Empal, 3 Tahu & 3 Tempe, 1 Jengkol Balado, 6 Es Teh Manis',
        image: 'assets/paket/paket-6-orang.jpg',
    },


    // --- MINUMAN & SNACK ---
    // Minuman Panas
{ id: 'kopi-panas', name: 'Kopi Panas', price: 7000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Minuman Panas', badges: [], image: 'assets/minuman-snack/kopi-panas.jpg' },
{ id: 'teh-tarik-panas', name: 'Teh Tarik Panas', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Minuman Panas', badges: [], image: 'assets/minuman-snack/teh-tarik-panas.jpg' },
{ id: 'jeruk-panas', name: 'Jeruk Panas', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Minuman Panas', badges: [], image: 'assets/minuman-snack/jeruk-panas.jpg' },
{ id: 'skm-panas', name: 'Susu Kental Manis Panas', price: 7000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Minuman Panas', badges: [], image: 'assets/minuman-snack/skm-panas.jpg' },
{ id: 'teh-manis-panas', name: 'Teh Manis Panas', price: 5000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Minuman Panas', badges: [], image: 'assets/minuman-snack/teh-manis-panas.jpg' },

    // Aneka Juice
{ id: 'juice-alpukat', name: 'Juice Alpukat', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Aneka Juice', badges: ['Favorit'], image: 'assets/minuman-snack/juice-alpukat.jpg' },
{ id: 'juice-jambu', name: 'Juice Jambu', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Aneka Juice', badges: [], image: 'assets/minuman-snack/juice-jambu.jpg' },
{ id: 'juice-jeruk', name: 'Juice Jeruk', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Aneka Juice', badges: [], image: 'assets/minuman-snack/juice-jeruk.jpg' },
{ id: 'juice-mangga', name: 'Juice Mangga (musiman)', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Aneka Juice', badges: [], image: 'assets/minuman-snack/juice-mangga.jpg' },
{ id: 'juice-melon', name: 'Juice Melon', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Aneka Juice', badges: [], image: 'assets/minuman-snack/juice-melon.jpg' },
{ id: 'juice-naga', name: 'Juice Naga', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Aneka Juice', badges: [], image: 'assets/minuman-snack/juice-naga.jpg' },
{ id: 'juice-sirsak', name: 'Juice Sirsak', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Aneka Juice', badges: [], image: 'assets/minuman-snack/juice-sirsak.jpg' },
{ id: 'juice-strawberry', name: 'Juice Strawberry', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Aneka Juice', badges: [], image: 'assets/minuman-snack/juice-strawberry.jpg' },
{ id: 'juice-tomat', name: 'Juice Tomat', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Aneka Juice', badges: [], image: 'assets/minuman-snack/juice-tomat.jpg' },

    // Milkshake
{ id: 'milkshake-coklat', name: 'Milkshake Coklat', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Milkshake & Float', badges: [], image: 'assets/minuman-snack/milkshake-coklat.jpg' },
{ id: 'milkshake-bubble-gum', name: 'Milkshake Bubble Gum', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Milkshake & Float', badges: [], image: 'assets/minuman-snack/milkshake-bubble-gum.jpg' },
{ id: 'milkshake-strawberry', name: 'Milkshake Strawberry', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Milkshake & Float', badges: [], image: 'assets/minuman-snack/milkshake-strawberry.jpg' },
{ id: 'milkshake-vanilla', name: 'Milkshake Vanilla', price: 10000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Milkshake & Float', badges: [], image: 'assets/minuman-snack/milkshake-vanilla.jpg' },
{ id: 'cola-float', name: 'Cola Float', price: 15000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Milkshake & Float', badges: [], image: 'assets/minuman-snack/cola-float.jpg' },
{ id: 'fanta-float', name: 'Fanta Float', price: 15000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Milkshake & Float', badges: [], image: 'assets/minuman-snack/fanta-float.jpg' },

    // Durian
{ id: 'durian-alpukat', name: 'Durian Alpukat', price: 20000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Olahan Durian', badges: [], image: 'assets/minuman-snack/durian-alpukat.jpg' },
{ id: 'durian-kelapa', name: 'Durian Kelapa', price: 20000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Olahan Durian', badges: [], image: 'assets/minuman-snack/durian-kelapa.jpg' },
{ id: 'durian-original', name: 'Durian Original', price: 20000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Olahan Durian', badges: ['Favorit'], image: 'assets/minuman-snack/durian-original.jpg' },
{ id: 'durian-strawberry', name: 'Durian Strawberry', price: 20000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Olahan Durian', badges: [], image: 'assets/minuman-snack/durian-strawberry.jpg' },
{ id: 'durian-teler', name: 'Durian Teler', price: 23000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Olahan Durian', badges: ['Rekomendasi'], image: 'assets/minuman-snack/durian-teler.jpg' },

    // Ice Cream
{ id: 'es-cream-coklat', name: 'Es Cream Coklat', price: 8000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Ice Cream', badges: [], image: 'assets/minuman-snack/es-cream-coklat.jpg' },
{ id: 'es-cream-strawberry', name: 'Es Cream Strawberry', price: 8000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Ice Cream', badges: [], image: 'assets/minuman-snack/es-cream-strawberry.jpg' },
{ id: 'es-cream-vanilla', name: 'Es Cream Vanilla', price: 8000, unit: 'gelas', category: 'minuman-snack', subcategory: 'Ice Cream', badges: [], image: 'assets/minuman-snack/es-cream-vanilla.jpg' },
{ id: 'rujak-es-cream', name: 'Rujak Es Cream', price: 10000, unit: 'porsi', category: 'minuman-snack', subcategory: 'Ice Cream', badges: ['Favorit'], image: 'assets/minuman-snack/rujak-es-cream.jpg' },

    // Snack
{ id: 'ceker-gledek', name: 'Ceker Gledek', price: 10000, unit: 'porsi', category: 'minuman-snack', subcategory: 'Snack Ringan', badges: ['Pedas'], image: 'assets/minuman-snack/ceker-gledek.jpg' },
{ id: 'kembang-goyang', name: 'Kembang Goyang', price: 20000, unit: 'porsi', category: 'minuman-snack', subcategory: 'Snack Ringan', badges: [], image: 'assets/minuman-snack/kembang-goyang.jpg' },
{ id: 'kentang-goreng', name: 'Kentang Goreng', price: 15000, unit: 'porsi', category: 'minuman-snack', subcategory: 'Snack Ringan', badges: [], image: 'assets/minuman-snack/kentang-goreng.jpg' },
{ id: 'nugget', name: 'Nugget', price: 10000, unit: 'porsi', category: 'minuman-snack', subcategory: 'Snack Ringan', badges: [], image: 'assets/minuman-snack/nugget.jpg' },
{ id: 'otak-otak', name: 'Otak-Otak', price: 3000, unit: 'pcs', category: 'minuman-snack', subcategory: 'Snack Ringan', badges: [], image: 'assets/minuman-snack/otak-otak.jpg' },
{ id: 'roti-bakar', name: 'Roti Bakar', price: 15000, unit: 'porsi', category: 'minuman-snack', subcategory: 'Snack Ringan', badges: [], image: 'assets/minuman-snack/roti-bakar.jpg' },
    { id: 'sosis-goreng', name: 'Sosis Goreng', price: 10000, unit: 'porsi', category: 'minuman-snack', subcategory: 'Snack Ringan', badges: [] }
];

/* ==========================================================================
   APP STATE
   ========================================================================== */
let cart = [];
let currentCategory = 'all';
let currentSubcategory = 'all';
let searchQuery = '';

// Default WhatsApp Number (kasir restoran)
const RESTAURANT_WA_NUMBER = '6281234567890';

/* ==========================================================================
   DOM ELEMENTS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const menuGrid = document.getElementById('menu-grid');
    const menuEmpty = document.getElementById('menu-empty');
    const searchInput = document.getElementById('menu-search');
    const categoryTabs = document.getElementById('category-tabs');
    const subcategoriesList = document.getElementById('subcategories-list');
    const menuSidebar = document.getElementById('menu-sidebar');
    
    // Cart elements
    const cartToggle = document.getElementById('cart-toggle');
    const cartClose = document.getElementById('cart-close');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartBadgeCount = document.getElementById('cart-badge-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartEmptyMsg = document.getElementById('cart-empty-msg');
    const cartSummary = document.getElementById('cart-summary');
    const cartSubtotalEl = document.getElementById('cart-subtotal');
    const cartTotalEl = document.getElementById('cart-total');
    const orderForm = document.getElementById('order-form');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    // Form elements
    const serviceTypeRadios = document.querySelectorAll('input[name="service-type"]');
    const groupTableNum = document.getElementById('group-table-num');
    const groupDeliveryAddress = document.getElementById('group-delivery-address');
    const tableNumberInput = document.getElementById('table-number');
    const deliveryAddressInput = document.getElementById('delivery-address');

    /* ==========================================================================
       UI INTERACTIONS & HEADER SCROLL
       ========================================================================== */
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       CART PANEL CONTROLS
       ========================================================================== */
    const openCart = () => {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // prevent scroll
    };

    const closeCart = () => {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // allow scroll
    };

    cartToggle.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    /* ==========================================================================
       SERVICE TYPE DINE-IN VS DELIVERY TOGGLE
       ========================================================================== */
    serviceTypeRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            // Update visual active state class on labels
            document.querySelectorAll('.toggle-option').forEach(label => {
                label.classList.remove('active');
            });
            e.target.closest('.toggle-option').classList.add('active');

            if (e.target.value === 'dine-in') {
                groupTableNum.style.display = 'flex';
                tableNumberInput.setAttribute('required', 'required');
                groupDeliveryAddress.style.display = 'none';
                deliveryAddressInput.removeAttribute('required');
            } else {
                groupTableNum.style.display = 'none';
                tableNumberInput.removeAttribute('required');
                groupDeliveryAddress.style.display = 'flex';
                deliveryAddressInput.setAttribute('required', 'required');
            }
        });
    });

    // Initialize form validation states
    tableNumberInput.setAttribute('required', 'required');

    /* ==========================================================================
       TOAST NOTIFICATION
       ========================================================================== */
    const showToast = (message) => {
        toastMessage.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    };

    /* ==========================================================================
       CART DATA OPERATIONS
       ========================================================================== */
    const updateCartUI = () => {
        const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
        cartBadgeCount.textContent = totalItemsCount;
        
        // Show/hide cart elements based on whether it is empty
        if (cart.length === 0) {
            cartEmptyMsg.style.display = 'block';
            cartSummary.style.display = 'none';
            cartItemsList.innerHTML = '';
        } else {
            cartEmptyMsg.style.display = 'none';
            cartSummary.style.display = 'block';
            
            // Build cart items HTML
            cartItemsList.innerHTML = cart.map(item => {
                const initialLetter = item.name.charAt(0).toUpperCase();
                return `
                    <div class="cart-item" data-id="${item.id}">
                        <div class="cart-item-img-placeholder">${initialLetter}</div>
                        <div class="cart-item-details">
                            <div class="cart-item-name" title="${item.name}">${item.name}</div>
                            <div class="cart-item-desc">${item.quantity} x Rp ${item.price.toLocaleString('id-ID')} / ${item.unit}</div>
                            <div class="cart-item-footer">
                                <span class="cart-item-price">Rp ${(item.price * item.quantity).toLocaleString('id-ID')}</span>
                                <div class="quantity-control">
                                    <button class="qty-btn dec-qty" aria-label="Kurangi kuantitas"><i class="fa-solid fa-minus"></i></button>
                                    <span class="qty-val">${item.quantity}</span>
                                    <button class="qty-btn inc-qty" aria-label="Tambah kuantitas"><i class="fa-solid fa-plus"></i></button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
            
            // Add listeners to quantity adjustment buttons
            document.querySelectorAll('.dec-qty').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const itemId = e.target.closest('.cart-item').dataset.id;
                    changeQuantity(itemId, -1);
                });
            });

            document.querySelectorAll('.inc-qty').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const itemId = e.target.closest('.cart-item').dataset.id;
                    changeQuantity(itemId, 1);
                });
            });

            // Calculate totals
            const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
            cartSubtotalEl.textContent = `Rp ${subtotal.toLocaleString('id-ID')}`;
            cartTotalEl.textContent = `Rp ${subtotal.toLocaleString('id-ID')}`;
        }
    };

    const changeQuantity = (itemId, change) => {
        const itemIdx = cart.findIndex(item => item.id === itemId);
        if (itemIdx > -1) {
            cart[itemIdx].quantity += change;
            if (cart[itemIdx].quantity <= 0) {
                cart.splice(itemIdx, 1); // remove item if qty <= 0
                showToast("Item dihapus dari keranjang.");
            }
            updateCartUI();
        }
    };

    const addToCart = (menuItem) => {
        const existingItem = cart.find(item => item.id === menuItem.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: menuItem.id,
                name: menuItem.name,
                price: menuItem.price,
                unit: menuItem.unit,
                quantity: 1
            });
        }
        updateCartUI();
        showToast(`${menuItem.name} ditambahkan ke keranjang!`);
    };

    /* ==========================================================================
       MENU RENDERER (CARD CREATION)
       ========================================================================== */
    const renderMenus = () => {
        // Filter menu list
        const filteredList = MENU_DATA.filter(item => {
            const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
            
            // Subcategory check. Note that subcategories are child items under a specific main category.
            const matchesSubcategory = currentSubcategory === 'all' || 
                (item.subcategory.toLowerCase().replace(/[^a-z0-9]/g, '-') === currentSubcategory);
            
            const matchesSearch = item.name.toLowerCase().includes(searchQuery) ||
                item.subcategory.toLowerCase().includes(searchQuery) ||
                item.category.toLowerCase().includes(searchQuery);

            return matchesCategory && matchesSubcategory && matchesSearch;
        });

        // Hide/Show Empty State
        if (filteredList.length === 0) {
            menuGrid.innerHTML = '';
            menuEmpty.style.display = 'block';
        } else {
            menuEmpty.style.display = 'none';
            menuGrid.innerHTML = filteredList.map(item => {
                const initialLetter = item.name.charAt(0).toUpperCase();
                
                // Construct badge elements
                const badgeHTML = item.badges.map(badge => {
                    const badgeClass = badge === 'Pedas' ? 'card-badge-gold' : 
                                       badge === 'Hemat' ? 'card-badge-green' : '';
                    return `<span class="card-badge ${badgeClass}">${badge}</span>`;
                }).join('');
                
                // Standard visual representation
                return `
                    <div class="menu-card" data-category="${item.category}" data-id="${item.id}">
                        <div class="menu-card-img-wrapper">
                            <img src="${item.image || ''}" alt="${item.name}" class="menu-card-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                            <div class="menu-card-img-placeholder" style="display: none;">${initialLetter}</div>
                            <div class="card-badges">${badgeHTML}</div>
                        </div>
                        <div class="menu-card-body">
                            <span class="menu-card-category">${item.subcategory}</span>
                            <h3 class="menu-card-title">${item.name}</h3>
                            <p class="menu-card-desc">${item.description || 'Menu pilihan lezat diolah khusus dengan bumbu rahasia Lesehan Nambah Donk.'}</p>
                            <div class="menu-card-footer">
                                <span class="menu-card-price">Rp ${item.price.toLocaleString('id-ID')}<span>/${item.unit}</span></span>
                                <button class="add-to-cart-btn add-btn" aria-label="Tambah ke keranjang">
                                    <i class="fa-solid fa-plus"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            // Bind click events to the newly created "Add To Cart" buttons
            document.querySelectorAll('.add-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const card = e.target.closest('.menu-card');
                    const itemId = card.dataset.id;
                    const menuItem = MENU_DATA.find(item => item.id === itemId);
                    if (menuItem) {
                        addToCart(menuItem);
                    }
                });
            });
        }
    };

    /* ==========================================================================
       SIDEBAR & SUBCATEGORY POPULATION
       ========================================================================== */
    const populateSubcategories = () => {
        // Collect subcategories matching currentCategory
        const subcategories = new Set();
        
        MENU_DATA.forEach(item => {
            if (currentCategory === 'all' || item.category === currentCategory) {
                subcategories.add(item.subcategory);
            }
        });

        // Hide sidebar widget if there are no subcategories or we are not filtering
        if (subcategories.size <= 1) {
            menuSidebar.style.display = 'none';
            document.querySelector('.menu-display').style.gridTemplateColumns = '1fr';
        } else {
            // Restore sidebar
            menuSidebar.style.display = 'block';
            if (window.innerWidth > 1024) {
                document.querySelector('.menu-display').style.gridTemplateColumns = '240px 1fr';
            } else {
                document.querySelector('.menu-display').style.gridTemplateColumns = '1fr';
            }
            
            // Build subcategories list HTML
            let listHTML = `<li><a href="#" class="subcat-link ${currentSubcategory === 'all' ? 'active' : ''}" data-subcategory="all">Semua Sub-Kategori</a></li>`;
            
            subcategories.forEach(sub => {
                const slug = sub.toLowerCase().replace(/[^a-z0-9]/g, '-');
                listHTML += `<li><a href="#" class="subcat-link ${currentSubcategory === slug ? 'active' : ''}" data-subcategory="${slug}">${sub}</a></li>`;
            });
            
            subcategoriesList.innerHTML = listHTML;

            // Helper to scroll to menu section top safely with sticky header offset
            const scrollToMenuSection = () => {
                const targetEl = document.getElementById('menu-section');
                if (targetEl) {
                    const headerHeight = document.querySelector('.header').offsetHeight || 80;
                    const offsetPosition = window.pageYOffset + targetEl.getBoundingClientRect().top - headerHeight;
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            };

            // Bind click events to subcategory links
            document.querySelectorAll('.subcat-link').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    document.querySelectorAll('.subcat-link').forEach(l => l.classList.remove('active'));
                    e.target.closest('.subcat-link').classList.add('active');
                    currentSubcategory = e.target.closest('.subcat-link').dataset.subcategory;
                    renderMenus();
                    scrollToMenuSection();
                });
            });
        }
    };

    /* ==========================================================================
       CATEGORY FILTER BUTTONS CONTROLS
       ========================================================================== */
    categoryTabs.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const clickedBtn = e.target.closest('.tab-btn');
            
            // Toggle active states
            categoryTabs.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            clickedBtn.classList.add('active');
            
            currentCategory = clickedBtn.dataset.category;
            currentSubcategory = 'all'; // reset subcategory on category change
            
            populateSubcategories();
            renderMenus();

            // Smooth scroll to menu section
            const targetEl = document.getElementById('menu-section');
            if (targetEl) {
                const headerHeight = document.querySelector('.header').offsetHeight || 80;
                const offsetPosition = window.pageYOffset + targetEl.getBoundingClientRect().top - headerHeight;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ==========================================================================
       REAL-TIME SEARCH FILTER
       ========================================================================== */
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderMenus();
    });

    /* ==========================================================================
       WHATSAPP CHECKOUT LOGIC
       ========================================================================== */
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const customerName = document.getElementById('customer-name').value.trim();
        const serviceType = document.querySelector('input[name="service-type"]:checked').value;
        const notes = document.getElementById('order-notes').value.trim();
        
        let targetDetail = '';
        if (serviceType === 'dine-in') {
            const tableNum = tableNumberInput.value;
            targetDetail = `Meja Nomor: *${tableNum}*`;
        } else {
            const address = deliveryAddressInput.value.trim();
            targetDetail = `Alamat Kirim: *${address}*`;
        }

        // Format order items list
        let orderListText = '';
        cart.forEach((item, idx) => {
            orderListText += `${idx + 1}. ${item.name} (${item.quantity}x) = Rp ${(item.price * item.quantity).toLocaleString('id-ID')}\n`;
        });

        // Compute final total
        const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

        // Construct message string
        const messageHeader = `*PESANAN BARU - LESEHAN NAMBAH DONK*\n\n`;
        const customerDetail = `Detail Pemesan:\n- Nama: *${customerName}*\n- Layanan: *${serviceType === 'dine-in' ? 'Makan di Tempat (Dine-In)' : 'Pesan Antar (Delivery)'}*\n- ${targetDetail}\n\n`;
        const itemsDetail = `Daftar Hidangan:\n${orderListText}\n`;
        const notesDetail = notes ? `Catatan Tambahan:\n"${notes}"\n\n` : '';
        const totalDetail = `*TOTAL PEMBAYARAN: Rp ${subtotal.toLocaleString('id-ID')}*`;

        const fullMessage = messageHeader + customerDetail + itemsDetail + notesDetail + totalDetail;

        // Encode message for URI
        const encodedText = encodeURIComponent(fullMessage);
        
        // Build WhatsApp Link
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${RESTAURANT_WA_NUMBER}&text=${encodedText}`;

        // Open WhatsApp web or App
        window.open(whatsappUrl, '_blank');
        
        // Clear Cart & reset state
        cart = [];
        updateCartUI();
        closeCart();
        orderForm.reset();
        
        // Restore default service form state
        document.querySelectorAll('.toggle-option').forEach(label => {
            label.classList.remove('active');
            if (label.querySelector('input').value === 'dine-in') {
                label.classList.add('active');
                label.querySelector('input').checked = true;
            }
        });
        groupTableNum.style.display = 'flex';
        tableNumberInput.setAttribute('required', 'required');
        groupDeliveryAddress.style.display = 'none';
        deliveryAddressInput.removeAttribute('required');

        showToast("Pesanan dikirim! Mengarahkan ke WhatsApp...");
    });

    /* ==========================================================================
       INITIAL RUN SETUP
       ========================================================================== */
    populateSubcategories();
    renderMenus();
});
