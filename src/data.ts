import { CulinaryItem, Review } from './types';

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    foodId: 'lempah-kuning',
    name: 'Andi Pratama',
    rating: 5,
    comment: 'Lempah kuning khas Bangka di warung ini luar biasa! Rasa terasi (belacan) dan asam kandisnya pas sekali, ikannya sangat segar dan lembut. Wajib dicoba kalau ke Pangkalpinang!',
    enComment: 'Bangkacentric Lempah Kuning at this stall is extraordinary! The shrimp paste (belacan) and candis acid are well balanced, and the fish is so fresh and tender. A must-try in Pangkalpinang!',
    date: '30 Mei 2026'
  },
  {
    id: 'rev-2',
    foodId: 'lempah-kuning',
    name: 'Siti Rahma',
    rating: 4,
    comment: 'Sangat suka dengan kuah kuningnya yang segar. Apalagi dimakan siang-siang ditambah nasi hangat dan lalapan. Sedikit terlalu pedas buat saya tapi tetap nagih!',
    enComment: 'Absolutely love the fresh yellow fish broth. Especially enjoyed in the afternoon served with warm rice. A bit too spicy for me but addictive!',
    date: '28 Mei 2026'
  },
  {
    id: 'rev-3',
    foodId: 'mie-koba',
    name: 'Hendra Wijaya',
    rating: 5,
    comment: 'Kuah ikan sangat gurih dan harum jeruk kunci. Mie Koba ini selalu menjadi destinasi sarapan pertama saya setiap kali pulang kampung.',
    enComment: 'The fish broth is incredibly savory and has a lovely key lime aroma. This Koba Noodle stall is always my first breakfast spot whenever I return to my hometown.',
    date: '29 Mei 2026'
  },
  {
    id: 'rev-4',
    foodId: 'otak-otak',
    name: 'Dewi Lestari',
    rating: 5,
    comment: 'Suka banget dengan bumbu tauconya! Otak-otaknya masih hangat karena baru dibakar di atas arang. Teksturnya kenyal dan ikannya berasa banget.',
    enComment: 'Love their tauco sauce so much! The fish cakes are served warm, freshly grilled over charcoal. The texture is chewy and the fish flavor is rich.',
    date: '25 Mei 2026'
  },
  {
    id: 'rev-5',
    foodId: 'martabak-bangka',
    name: 'Budi Santoso',
    rating: 5,
    comment: 'Martabak Bangka asli (Hok Lop Pan) memang tidak ada tandingannya. Sangat tebal, bersarang sempurna, menteganya melimpah dan adonannya sangat wangi pandan asli.',
    enComment: 'Genuine Bangka sweet pancake (Hok Lop Pan) has no rival. Very thick, perfectly honeycomb-structured, generous premium butter, and the batter smells beautifully of sweet pandan.',
    date: '27 Mei 2026'
  },
  {
    id: 'rev-6',
    foodId: 'pantiaw',
    name: 'Rian Saputra',
    rating: 4,
    comment: 'Tekstur pantiawnya kenyal lezat dengan kuah ikan yang gurih manis. Porsinya pas untuk makan sore santai.',
    enComment: 'The texture of the pantiaw is chewy and delicious with a sweet and savory fish broth. Perfect portion size for a casual afternoon snack.',
    date: '24 Mei 2026'
  }
];

export const CULINARY_ITEMS: CulinaryItem[] = [
  {
    id: 'lempah-kuning',
    name: 'Lempah Kuning',
    localName: 'Lempah Kuning Nanas',
    category: 'Makanan Berat',
    description: 'Sup ikan khas Bangka yang dimasak dengan kuah kuning bercita rasa pedas, asam, gurih, dan segar. Warna kuning didapatkan dari kunyit segar. Biasanya dipadukan dengan irisan nanas untuk menambah kesegaran alami serta aroma buah yang wangi.',
    flavorProfile: ['Pedas', 'Asam', 'Gurih'],
    ingredients: ['Ikan Tenggiri / Kerisi Segar', 'Kunyit', 'Lengkuas', 'Cabai Merah', 'Cabai Rawit', 'Terasi Bangka (Belacan)', 'Air Asam Jawa', 'Irisan Nanas Madu'],
    history: 'Lempah Kuning adalah jiwa dari kuliner Bangka. Dahulu, makanan ini merupakan wujud akulturasi budaya laut kepulauan Bangka Belitung dengan rempah tropis. Hidangan ini melambangkan rasa syukur nelayan atas hasil tangkapan laut yang melimpah.',
    image: 'https://i.pinimg.com/1200x/1e/ec/71/1eec71da69c45f6c8132fce708b8b2b3.jpg', // Beautiful professional fish soup mockup placeholder
    halal: true,
    priceRange: 'Premium',
    estimatedPrice: 'Rp 25.000 - Rp 50.000 /porsi',
    rating: 4.8,
    locations: [
      {
        name: 'Lempah Kuning Muara',
        address: 'Pelabuhan Acun, Ketapang, Pangkal Balam, Pangkal Pinang',
        district: 'Pangkal Balam',
        mapX: 62,
        mapY: 32,
        hours: 'Jam Buka Tidak Menentu',
        phone: '0831-6497-2776'
      },
      {
        name: 'Lempah Mambo',
        address: 'Jl. M.H.Muhidin, Masjid Jamik, Rangkui, Pangkal Pinang',
        district: 'Rangkui',
        mapX: 85,
        mapY: 74,
        hours: '09:00 - 21:30 WIB',
        phone: 'tdk ditemukan'
      }
    ],
    en: {
      name: 'Lempah Kuning',
      localName: 'Pineapple Lempah Kuning',
      category: 'Makanan Berat',
      description: 'A traditional Bangka fish soup cooked in a spicy, sour, savory, and refreshing yellow broth. This yellow color is derived from fresh turmeric. It is usually combined with sweet pineapple slices to add natural fruitiness and a fragrant aroma.',
      flavorProfile: ['Spicy', 'Sour', 'Savory'],
      ingredients: ['Fresh Mackerel or Threadfin Bream', 'Turmeric', 'Galangal', 'Red Chilies', 'Bird\'s Eye Chilies', 'Bangka Shrimp Paste (Belacan)', 'Tamarind Water', 'Honey Pineapple Slices'],
      history: 'Lempah Kuning is the soul of Bangka culinary heritage. Originally, it represented the culinary integration of maritime life in the Bangka Belitung archipelago with tropical spices, signifying the fishermen\'s deep gratitude for a generous ocean harvest.',
      priceRange: 'Premium',
      estimatedPrice: 'Rp 25,000 - Rp 50,000 /portion'
    }
  },
  {
    id: 'mie-koba',
    name: 'Bakmie',
    localName: 'Mie Koba',
    category: 'Makanan Berat',
    description: 'Hidangan mie khas Kepulauan Bangka dengan siraman kuah kaldu ikan yang sangat gurih, beraroma harum cengkeh dan kayumanis. Disajikan hangat lengkap dengan telur rebus, taoge, taburan seledri, bawang goreng, serta perasan jeruk kunci khas Bangka.',
    flavorProfile: ['Gurih', 'Manis', 'Asam'],
    ingredients: ['Mie Kuning Basah', 'Ikan Giling', 'Cengkeh', 'Kayu Manis', 'Ketumbar', 'Bawang Merah & Putih', 'Jeruk Kunci (Calamansi)', 'Telur Rebus'],
    history: 'Mie Koba berasal dari daerah Koba, Bangka Tengah, namun sangat legendaris di Pangkalpinang. Kuliner ini memadukan pengaruh hidangan Tionghoa Bangka (mie gandum) dengan rempah lokal aromatik Nusantara.',
    image: 'https://i.pinimg.com/1200x/3b/0d/e5/3b0de576a20ebf6581ed45fb0b90a340.jpg', // Noodle soup representation
    halal: true,
    priceRange: 'Murah',
    estimatedPrice: 'Rp 1.000 - Rp 25.000 /orang',
    rating: 4.5,
    locations: [
      {
        name: 'Mie Koba Iskandar',
        address: 'Jl. K.H. Hassan Basri No.83, RT.02/RW.01, Batin Tikal, Taman Sari, Pangkal Pinang,',
        district: 'Taman Sari',
        mapX: 52,
        mapY: 44,
        hours: '07:00 - 21:00 WIB',
        phone: '0822-6926-2320'
      }
    ],
    en: {
      name: 'Bakmie',
      localName: 'Koba Noodles',
      category: 'Makanan Berat',
      description: 'A signature Bangka noodle dish drenched in a robust, deeply savory mackerel fish broth, fragrant with cloves and cinnamon. Served hot, complete with hard-boiled egg, bean sprouts, celery, fried shallots, and local calamansi key lime juice.',
      flavorProfile: ['Savory', 'Sweet', 'Sour'],
      ingredients: ['Fresh Yellow Wheat Noodles', 'Ground Fish', 'Cloves', 'Cinnamon', 'Coriander', 'Shallots & Garlic', 'Key Lime (Calamansi)', 'Hard-boiled Egg'],
      history: 'Mie Koba originates from the Koba region in Central Bangka, and is highly legendary in Pangkalpinang. It bridges local Indonesian aromatic spices with traditional Chinese wheat noodle culture.',
      priceRange: 'Murah',
      estimatedPrice: 'Rp 1,000 - Rp 25,000 /person'
    }
  },
  {
    id: 'otak-otak',
    name: 'Otak-Otak Bangka',
    localName: 'Otak-Otak Daun',
    category: 'Makanan Ringan',
    description: 'Camilan panggang berbahan dasar daging ikan tenggiri segar yang dicampur dengan santan dan tepung sagu. Dibungkus dengan daun pisang dan dibakar di atas bara arang. Disajikan bersama saus khas pilihan: saus tauco (fermentasi kedelai), saus balacan (terasi cabai), atau cuka merah pedas.',
    flavorProfile: ['Gurih', 'Pedas', 'Manis'],
    ingredients: ['Daging Ikan Tenggiri', 'Santan Kental', 'Tepung Sagu Tani', 'Putih Telur', 'Bawang Merah', 'Saus Tauco Khas', 'Gula Merah', 'Cabai Rawit'],
    history: 'Otak-otak Bangka sangat dipengaruhi oleh tradisi pesisir laut dan budaya kuliner Melayu-Tionghoa Bangka. Dibakar mendadak menjadikannya wangi daun pisang yang harum semerbak.',
    image: 'https://i.pinimg.com/1200x/69/3d/98/693d98a4e6000599ea4534ed1d2c8905.jpg', // Asian grilled snack concept
    halal: true,
    priceRange: 'Murah',
    estimatedPrice: 'Rp 2.500 - Rp 3.000 /pcs',
    rating: 4.4,
    locations: [
      {
        name: 'Otak-Otak Ase',
        address: 'Jl. Toniwen No.89, Masjid Jamik, Rangkui, Pangkal Pinang',
        district: 'Rangkui',
        mapX: 85,
        mapY: 74,
        hours: '07:00 - 22:00 WIB',
        phone: '0811-7117-789'
      },
      {
        name: 'Otak-Otak Merie',
        address: 'Jl. Kayu Manis No.8, Bintang, Rangkui, Pangkal Pinang',
        district: 'Rangkui',
        mapX: 86,
        mapY: 75,
        hours: 'Jam Buka Tidak Menentu',
        phone: '0812-7397-234'
      }
    ],
    en: {
      name: 'Otak-Otak Bangka',
      localName: 'Otak-Otak Daun',
      category: 'Makanan Ringan',
      description: 'A grilled savory snack made from fresh mackerel fish paste blended with coconut milk and sago flour. Wrapped in banana leaves and slow-cooked over charcoal embers. Served with choice signature dipping sauces: fermented bean sauce (tauco), chili shrimp paste sauce (balacan), or hot red vinegar dip.',
      flavorProfile: ['Savory', 'Spicy', 'Sweet'],
      ingredients: ['Spanish Mackerel Meat', 'Thick Coconut Milk', 'Premium Sago Flour', 'Egg White', 'Shallots', 'Signature Tauco Sauce', 'Palm Sugar', 'Bird\'s Eye Chilies'],
      history: 'Otak-otak Bangka is strongly influenced by coastal traditions and a blend of Malay and Chinese Bangka recipes. Freshly grilled on the spot, it unleashes a wonderful woodsy aroma from the banana leaves.',
      priceRange: 'Murah',
      estimatedPrice: 'Rp 2,500 - Rp 3,000 /pcs'
    }
  },
  {
    id: 'martabak-bangka',
    name: 'Martabak Bangka',
    localName: 'Hok Lop Pan (Kue Martabak)',
    category: 'Makanan Ringan',
    description: 'Adonan tebal manis penutup mulut yang dibuat dari campuran tepung terigu, telur, dan ragi berkulit renyah keemasan, dilelehkan mentega premium serta ditumpuk dengan berbagai macam bahan lezat seperti cokelat meses, keju parut gurih, wijen sangrai, kacang tanah tumbuk, dan susu kental manis melimpah.',
    flavorProfile: ['Manis', 'Gurih'],
    ingredients: ['Tepung Terigu Protein Sedang', 'Telur Ayam', 'Mentega Wijsman / BlueBand', 'Cokelat Meses Ceres', 'Keju Cheddar Parut', 'Kacang Tanah Kupas Sangrai', 'Susu Kental Manis'],
    history: 'Bernama asli Hok Lop Pan yang berarti "Kue Orang Suku Hoklo". Awalnya diciptakan oleh warga Tionghoa bersuku Hakka (Hoklo) di Pulau Bangka, hidangan penutup yang kaya rasa ini sekarang telah menyebar secara legendaris ke seluruh penjuru Nusantara Indonesia sebagai Martabak Manis.',
    image: 'https://i.pinimg.com/736x/68/d5/ad/68d5ad563812963a873b4e26d7e3745a.jpg', // Sweet pancake/dessert
    halal: true,
    priceRange: 'Premium',
    estimatedPrice: 'Rp 25.000 - Rp 50.000 /porsi',
    rating: 4.6,
    locations: [
      {
        name: 'Martabak Bangka Ahui',
        address: 'Jl. A. Yani No.54a, Rw. Bangun, Taman Sari, Pangkal Pinang',
        district: 'Taman Sari',
        mapX: 49,
        mapY: 30,
        hours: '15:00 - 22:00 WIB',
        phone: '0821-8511-7575'
      }
    ],
    en: {
      name: 'Martabak Bangka',
      localName: 'Hok Lop Pan (Sweet Pancake)',
      category: 'Makanan Ringan',
      description: 'A thick, sweet pancake made from flour, eggs, and yeast with a crispy golden skin, generously drizzled with premium butter and topped with delicious sweets like chocolate sprinkles, grated cheddar cheese, roasted sesame seeds, crushed peanuts, and condensed milk.',
      flavorProfile: ['Sweet', 'Savory'],
      ingredients: ['Medium-protein Wheat Flour', 'Chicken Eggs', 'Wijsman or BlueBand Butter', 'Ceres Chocolate Sprinkles', 'Grated Cheddar Cheese', 'Roasted Crushed Peanuts', 'Sweetened Condensed Milk'],
      history: 'Known originally as Hok Lop Pan (meaning "Hoklo Tribe Cake"), it was initially made by Hakka (Hoklo) immigrants in Bangka. This rich dessert has since spread nationwide across Indonesia as the highly popular Martabak Manis.',
      priceRange: 'Premium',
      estimatedPrice: 'Rp 25,000 - Rp 50,000 /portion'
    }
  },
  {
    id: 'pantiaw',
    name: 'Pantiaw',
    localName: 'Pantiaw Kuah Ikan',
    category: 'Makanan Berat',
    description: 'Mie pipih putih kenyal bertekstur mirip kwetiau yang terbuat dari campuran tepung beras dan sagu tani. Menu sarapan pagi andalan ini disajikan dingin atau hangat, lalu disiram dengan kuah kental gurih berempah yang terbuat dari tumbukan halus daging ikan tenggiri bakar, bawang, merica, dan ketumbar, kemudian diberi taburan daun bawang serta seledri.',
    flavorProfile: ['Gurih', 'Sedikit Pedas', 'Manis'],
    ingredients: ['Tepung Beras', 'Tepung Sagu', 'Daging Ikan Tenggiri', 'Lada Putih Bangka', 'Bawang Merah & Putih', 'Kecambah Kedelai', 'Bumbu Rempah Sup'],
    history: 'Pantiaw lahir dari harmoni kuliner Tionghoa (metode pembuatan mie beras kukus) dengan kekayaan ikan segar kepulauan Bangka. Menjadi sarapan khas favorit masyarakat lokal lintas etnis di pagi hari.',
    image: 'https://i.pinimg.com/736x/e1/dc/7c/e1dc7c82541544aea31c70c383f26e00.jpg', // Rice noodles
    halal: true,
    priceRange: 'Murah',
    estimatedPrice: 'Rp 1.000 - Rp 25.000 /orang',
    rating: 4.6,
    locations: [
      {
        name: 'Pantiaw Tutut',
        address: 'Jl. Depati Hamzah, Semabung Lama, Bukit Intan, Pangkal Pinang,',
        district: 'Bukit Intan',
        mapX: 38,
        mapY: 48,
        hours: '07:30 - 12:00 WIB',
        phone: '0819-4958-6306'
      }
    ],
    en: {
      name: 'Pantiaw',
      localName: 'Pantiaw Kuah Ikan',
      category: 'Makanan Berat',
      description: 'Flattish chewy rice-flour noodles, served warm or cold, topped with a thick, aromatic, savory gravy of minced grilled mackerel, garlic, pepper, and coriander, garnished with fresh scallions and bean sprouts.',
      flavorProfile: ['Savory', 'Mildly Spicy', 'Sweet'],
      ingredients: ['Rice Flour', 'Sago Flour', 'Spanish Mackerel Meat', 'Bangka White Pepper', 'Shallots & Garlic', 'Soybean Sprouts', 'Spiced Soup Seasoning'],
      history: 'Pantiaw represents the harmony between Chinese steamed rice noodle cooking methods and Bangka island\'s seafood abundance. It is a favorite morning breakfast across all ethnic groups in Bangka.',
      priceRange: 'Murah',
      estimatedPrice: 'Rp 1,000 - Rp 25,000 /person'
    }
  },
  {
    id: 'Saucu',
    name: 'Sau Cunyuk',
    localName: 'Babi Panggang Bangka',
    category: 'Makanan Berat',
    description: 'Babi Panggang Bangka (sering disebut Saucu atau Sau Cunyuk) adalah hidangan khas Pulau Bangka yang terkenal dengan kulitnya yang sangat garing (kriuk) dan lapisan daging yang empuk serta kaya rempah.',
    flavorProfile: ['Gurih', 'Berempah', 'Asin'],
    ingredients: ['Daging (Babi)', 'rempah ngohiong (five-spice powder)', 'arak masak'],
    history: 'Hidangan ini bermula dari akulturasi budaya, di mana teknik memasak daging babi khas Tiongkok dibawa dan disesuaikan dengan rempah-rempah lokal.',
    image: 'https://i.pinimg.com/1200x/9e/a6/7d/9ea67d563aebb3e86bf13b431ae717b7.jpg', // Pork belly/pork broth illustration mock
    halal: 'Non-Halal',
    priceRange: 'Premium',
    estimatedPrice: 'Rp 250.000',
    rating: 4.7,
    locations: [
      {
        name: 'Toni Saucu Babi Panggang Bangka Belitung, Pangkalpinang',
        address: 'Jl. Kayu Manis, Bintang, Rangkui, Pangkal Pinang',
        district: 'Rangkui',
        mapX: 87,
        mapY: 76,
        hours: '06:00 - 11:00 WIB',
        phone: '0813-6703-9838'
      }
    ],
    en: {
      name: 'Sau Cunyuk',
      localName: 'Roast Pork Bangka',
      category: 'Makanan Berat',
      description: 'Bangka-style Roast Pork (locally known as Saucu or Sau Cunyuk) is a famed Bangka culinary delight known for its extremely crispy, crackling skin and tender, spice-marinated pork belly layers.',
      flavorProfile: ['Savory', 'Spiced', 'Salty'],
      ingredients: ['Pork Belly', 'Five-Spice Powder (Ngohiong)', 'Chinese Cooking Wine'],
      history: 'This dish stems from deep Chinese culinary heritage brought by Hakka immigrants, perfectly adapted with local seasoning traditions.',
      priceRange: 'Premium',
      estimatedPrice: 'Rp 250,000 /kg'
    }
  }
];

export const DISTRICTS_COORDINATES = [
  { name: 'Taman Sari', label: 'Taman Sari (Pusat Kota)', x: 45, y: 41, color: 'text-indigo-400' },
  { name: 'Rangkui', label: 'Rangkui (Kampung Bintang/Pasar)', x: 53, y: 50, color: 'text-emerald-400' },
  { name: 'Gabek', label: 'Gabek (Arah Utara)', x: 49, y: 28, color: 'text-sky-400' },
  { name: 'Pangkal Balam', label: 'Pangkal Balam (Pelabuhan)', x: 62, y: 30, color: 'text-amber-400' },
  { name: 'Bukit Intan', label: 'Bukit Intan (Bandara/Pantai Selatan)', x: 70, y: 65, color: 'text-pink-400' },
  { name: 'Gerunggang', label: 'Gerunggang (Kantor Gubernur/Barat)', x: 35, y: 47, color: 'text-orange-400' }
];
