export const USER_PROFILE = {
  name: 'Dimas Pratama',
  addressTitle: 'Kos Putra Melati — Kamar 12',
  addressDetail: 'Jl. Raya Tlogomas No. 48, Lowokwaru, Malang',
  shopeeCoins: 2500,
  paymentMethod: {
    id: 'shopeepay',
    name: 'ShopeePay',
    balance: 125000,
  },
};

export const PAYMENT_METHODS = [
  {
    id: 'shopeepay',
    name: 'ShopeePay',
    subtitle: 'Saldo tersedia Rp125.000',
    badge: 'Instan',
  },
  {
    id: 'cod',
    name: 'Tunai / COD',
    subtitle: 'Bayar langsung ke kurir saat pesanan tiba',
    badge: 'Bayar di Tempat',
  },
  {
    id: 'bank',
    name: 'Transfer Bank',
    subtitle: 'Virtual Account BCA / Mandiri / BRI',
    badge: 'Otomatis',
  },
];

export const RESTAURANTS = [
  {
    id: 'resto-geprek',
    name: 'Ayam Geprek Mas Bimo',
    category: 'Ayam & Nasi',
    rating: 4.9,
    reviews: '1,2rb+',
    distanceKm: 0.6,
    etaMinutes: '15–20 mnt',
    deliveryFee: 8000,
    serviceFee: 2000,
    promoLabel: 'Diskon 50% • Maks. Rp10.000',
    image:
      'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=320&q=75',
    theme: { bg: '#FFF5F2', accent: '#EE4D2D', emoji: '🍗' },
    menu: [
      {
        id: 'geprek-1',
        name: 'Paket Geprek Sambal Bawang + Nasi',
        description: 'Ayam crispy geprek pedas gurih dengan nasi hangat & lalapan.',
        price: 18000,
        popular: true,
        tag: 'Favorit Anak Kos',
        emoji: '🍗',
        image:
          'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'geprek-2',
        name: 'Paket Geprek Keju Mozzarella',
        description: 'Ayam geprek lelehan mozzarella bakar + nasi pulen.',
        price: 25000,
        popular: true,
        tag: 'Terlaris',
        emoji: '🧀',
        image:
          'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'geprek-3',
        name: 'Geprek Jumbo Sambal Matah',
        description: 'Porsi dada/paha jumbo dengan sambal matah segar khas Bali.',
        price: 22000,
        popular: false,
        emoji: '🌶️',
        image:
          'https://images.unsplash.com/photo-1606728035253-49e8a23146de?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'geprek-4',
        name: 'Tahu & Tempe Crispy',
        description: '4 potong tahu tempe goreng tepung renyah.',
        price: 7000,
        popular: false,
        emoji: '🍘',
        image:
          'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'geprek-5',
        name: 'Es Teh Manis Jumbo',
        description: 'Cup 22oz segar pendamping pedas.',
        price: 5000,
        popular: false,
        emoji: '🧋',
        image:
          'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=240&q=75',
      },
    ],
  },
  {
    id: 'resto-mie',
    name: 'Mie Pedas Merapi — Dinoyo',
    category: 'Mie & Dimsum',
    rating: 4.8,
    reviews: '2,4rb+',
    distanceKm: 1.1,
    etaMinutes: '20–25 mnt',
    deliveryFee: 10000,
    serviceFee: 2000,
    promoLabel: 'Diskon 35% • Maks. Rp14.000',
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=320&q=75',
    theme: { bg: '#FEF3C7', accent: '#D97706', emoji: '🍜' },
    menu: [
      {
        id: 'mie-1',
        name: 'Mie Merapi Pedas Level 3',
        description: 'Mie kenyal gurih pedas dengan taburan ayam cincang & pangsit.',
        price: 14000,
        popular: true,
        tag: 'Terlaris',
        emoji: '🍜',
        image:
          'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'mie-2',
        name: 'Mie Manis Gurih Ori (No Pedas)',
        description: 'Mie kecap manis gurih dengan 2 pangsit goreng renyah.',
        price: 13000,
        popular: false,
        emoji: '🥢',
        image:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'mie-3',
        name: 'Udang Keju Dimsum (3 pcs)',
        description: 'Dimsum goreng isi udang & keju lumer di dalam.',
        price: 12000,
        popular: true,
        tag: 'Wajib Coba',
        emoji: '🥟',
        image:
          'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'mie-4',
        name: 'Siomay Ayam Kukus (3 pcs)',
        description: 'Siomay ayam lembut dengan saus sambal kacang.',
        price: 10000,
        popular: false,
        emoji: '🍥',
        image:
          'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'mie-5',
        name: 'Es Lemon Tea Segar',
        description: 'Teh lemon dingin pas untuk meredakan pedas.',
        price: 8000,
        popular: false,
        emoji: '🍋',
        image:
          'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=240&q=75',
      },
    ],
  },
  {
    id: 'resto-lalapan',
    name: 'Warung Lalapan Cak Eko',
    category: 'Lalapan & Sambal',
    rating: 4.7,
    reviews: '860+',
    distanceKm: 0.9,
    etaMinutes: '18–25 mnt',
    deliveryFee: 7000,
    serviceFee: 2000,
    promoLabel: 'Diskon 50% • Maks. Rp10.000',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=320&q=75',
    theme: { bg: '#ECFDF5', accent: '#059669', emoji: '🐟' },
    menu: [
      {
        id: 'lalapan-1',
        name: 'Lalapan Lele Goreng + Nasi',
        description: '2 ekor lele goreng garing, sambal tomat terasi & timun kemangi.',
        price: 16000,
        popular: true,
        tag: 'Hemat Kenyang',
        emoji: '🐟',
        image:
          'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'lalapan-2',
        name: 'Lalapan Ayam Kampung + Nasi',
        description: 'Ayam kampung ungkep bumbu kuning goreng + sambal bajak.',
        price: 26000,
        popular: true,
        emoji: '🍗',
        image:
          'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'lalapan-3',
        name: 'Lalapan Bebek Goreng Rempah',
        description: 'Bebek empuk gurih lengkap dengan serundeng & sambal korek.',
        price: 32000,
        popular: false,
        emoji: '🦆',
        image:
          'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'lalapan-4',
        name: 'Terong & Kol Goreng',
        description: 'Lauk tambahan favorit warung lalapan.',
        price: 6000,
        popular: false,
        emoji: '🍆',
        image:
          'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'lalapan-5',
        name: 'Es Jeruk Peras Asli',
        description: 'Jeruk manis peras segar tanpa pemanis buatan.',
        price: 6000,
        popular: false,
        emoji: '🍊',
        image:
          'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=240&q=75',
      },
    ],
  },
  {
    id: 'resto-kopi',
    name: 'Kopi Senja & Toast Kos',
    category: 'Kopi & Camilan',
    rating: 4.9,
    reviews: '640+',
    distanceKm: 0.4,
    etaMinutes: '12–18 mnt',
    deliveryFee: 6000,
    serviceFee: 2000,
    promoLabel: 'Gratis Ongkir • Maks. Rp8.000',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=320&q=75',
    theme: { bg: '#F5F3FF', accent: '#7C3AED', emoji: '☕' },
    menu: [
      {
        id: 'kopi-1',
        name: 'Es Kopi Susu Gula Aren',
        description: 'Espresso arabika blend, susu segar, dan gula aren organik.',
        price: 18000,
        popular: true,
        tag: 'Best Seller',
        emoji: '☕',
        image:
          'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'kopi-2',
        name: 'Paket Nugas (Kopi Aren + Toast)',
        description: '1 Es Kopi Susu Gula Aren + 1 Roti Bakar Cokelat Keju.',
        price: 29000,
        popular: true,
        tag: 'Hemat Paket',
        emoji: '🥪',
        image:
          'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'kopi-3',
        name: 'Matcha Creamy Latte',
        description: 'Bubuk matcha Jepang premium dengan susu creamy.',
        price: 23000,
        popular: false,
        emoji: '🍵',
        image:
          'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'kopi-4',
        name: 'Roti Bakar Cokelat Keju',
        description: 'Roti tebal panggang butter isi meses melimpah & keju parut.',
        price: 15000,
        popular: false,
        emoji: '🍞',
        image:
          'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=240&q=75',
      },
    ],
  },
  {
    id: 'resto-nasgor',
    name: 'Nasi Goreng & Bakmi Pak Slamet',
    category: 'Nasi & Bakmi',
    rating: 4.8,
    reviews: '1,5rb+',
    distanceKm: 1.4,
    etaMinutes: '22–30 mnt',
    deliveryFee: 11000,
    serviceFee: 2000,
    promoLabel: 'Diskon 40% • Maks. Rp22.000',
    image:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=320&q=75',
    theme: { bg: '#FFF7ED', accent: '#EA580C', emoji: '🍛' },
    menu: [
      {
        id: 'nasgor-1',
        name: 'Nasi Goreng Jawa Telur Dadar',
        description: 'Nasi goreng bumbu rempah dimasak arang + acar & kerupuk.',
        price: 19000,
        popular: true,
        tag: 'Favorit Malam',
        emoji: '🍛',
        image:
          'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'nasgor-2',
        name: 'Magelangan Jumbo Anak Kos',
        description: 'Perpaduan nasi goreng dan mie goreng porsi ekstra kenyang.',
        price: 24000,
        popular: true,
        tag: 'Porsi Jumbo',
        emoji: '🍝',
        image:
          'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'nasgor-3',
        name: 'Bakmi Jawa Godog Hangat',
        description: 'Bakmi kuah kaldu ayam kampung dengan telur bebek kocok.',
        price: 21000,
        popular: false,
        emoji: '🍲',
        image:
          'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=240&q=75',
      },
      {
        id: 'nasgor-4',
        name: 'Nasi Goreng Spesial Ayam & Sosis',
        description: 'Topping melimpah suwiran ayam, sosis sapi, dan telur ceplok.',
        price: 27000,
        popular: false,
        emoji: '🍳',
        image:
          'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=240&q=75',
      },
    ],
  },
];

export const VOUCHERS = [
  // Food Vouchers
  {
    id: 'food-kilat-50',
    category: 'food',
    title: 'Diskon Kilat 50%',
    discountPercent: 50,
    maxDiscount: 10000,
    minSpend: 20000,
    stackable: true,
    shortCondition: 'Min. belanja Rp20.000 • Maks. Rp10.000',
  },
  {
    id: 'food-anakkos-35',
    category: 'food',
    title: 'Voucher Anak Kos 35%',
    discountPercent: 35,
    maxDiscount: 14000,
    minSpend: 35000,
    stackable: true,
    shortCondition: 'Min. belanja Rp35.000 • Maks. Rp14.000',
  },
  {
    id: 'food-flash-eksklusif',
    category: 'food',
    title: 'Flash Deal Eksklusif 50%',
    discountPercent: 50,
    maxDiscount: 16000,
    minSpend: 30000,
    stackable: false,
    shortCondition: 'Min. belanja Rp30.000 • Maks. Rp16.000',
    exclusiveNote: 'Tidak bisa digabung Gratis Ongkir & Koin Shopee',
  },
  {
    id: 'food-traktir-40',
    category: 'food',
    title: 'Traktir Gajian 40%',
    discountPercent: 40,
    maxDiscount: 22000,
    minSpend: 55000,
    stackable: true,
    shortCondition: 'Min. belanja Rp55.000 • Maks. Rp22.000',
  },

  // Shipping Vouchers
  {
    id: 'ship-kos-8k',
    category: 'shipping',
    title: 'Gratis Ongkir Anak Kos',
    discountPercent: 100,
    maxDiscount: 8000,
    minSpend: 15000,
    stackable: true,
    shortCondition: 'Min. belanja Rp15.000 • Maks. Rp8.000',
  },
  {
    id: 'ship-ekstra-12k',
    category: 'shipping',
    title: 'Gratis Ongkir Ekstra',
    discountPercent: 100,
    maxDiscount: 12000,
    minSpend: 40000,
    stackable: true,
    shortCondition: 'Min. belanja Rp40.000 • Maks. Rp12.000',
  },
];

export const BUDGET_PRESETS = [
  { id: 'all', label: 'Semua Harga', min: 0, max: 100000 },
  { id: 'under-15', label: '≤ Rp15.000', min: 0, max: 15000 },
  { id: 'under-20', label: '≤ Rp20.000', min: 0, max: 20000 },
  { id: 'under-25', label: '≤ Rp25.000', min: 0, max: 25000 },
  { id: 'under-35', label: '≤ Rp35.000', min: 0, max: 35000 },
];
