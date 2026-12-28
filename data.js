/* ============================================================================
   KasirVIP (UMKMKit POS) — Konfigurasi Brand & Data Produk
   Edit bagian SITE_CONFIG di bawah ini untuk mengubah identitas brand Anda.
   ============================================================================ */

const SITE_CONFIG = {
  brandName: "Kasir",
  brandSuffix: "VIP",
  ownerName: "KasirVIP Studio",
  whatsappNumber: "6281234567890", // Format internasional tanpa + dan tanpa 0 di depan
  upworkUrl: "https://www.upwork.com/freelancers/~GANTI_ID_ANDA",
  tiktokHandle: "@kasirvip.id",
  email: "halo@kasirvip.id",
};

const I18N = {
  id: {
    ribbonText: "Demo Live Aplikasi Kasir UMKM Mewah — Coba Langsung di HP & Laptop",
    themeLabel: "Tema:",
    scarcityText: "Slot Pembuatan Kasir Custom Minggu Ini: Tersisa 3 Usaha",
    navPos: "Demo Kasir",
    navServices: "Paket Kasir",
    navProcess: "Cara Kerja",
    navFaq: "FAQ",
    navCta: "Pesan Kasir",
    heroEyebrow: "Point of Sale (POS) UMKM Modern",
    heroTitle: "Kasir Digital <em>Mewah</em> yang Bikin Pelanggan Betah &amp; Omzet Rapi.",
    heroSubtitle:
      "Bukan sekadar mesin kasir biasa. Hitung total belanja otomatis, hitung kembalian, cetak struk PDF/thermal, kirim nota ke WhatsApp pelanggan, dan pantau omzet harian dalam 1 layar cepat.",
    heroBtnDemo: "Coba Mesin Kasir Sekarang",
    heroBtnOrder: "Buat Kasir Brand Sendiri",
    vipBadge: "Undangan Rahasia Sosmed",
    vipDesc: "Klik tombol di kanan untuk membuka kode diskon rahasia + bonus setup menu.",
    vipBtn: "Buka Kode Rahasia",
    trust1: "Hitung kembalian & QRIS otomatis",
    trust2: "Cetak struk & kirim ke WhatsApp",
    trust3: "Gratis tanpa biaya langganan bulanan",
    posEyebrow: "Interactive Live POS",
    posTitle: "Coba Mesin Kasir Langsung di Sini",
    posDesc:
      "Pilih jenis usaha Anda, klik produk untuk masuk ke struk, pilih metode bayar, dan cetak nota secara instan.",
    servicesEyebrow: "Jasa Pembuatan Kasir Custom",
    servicesTitle: "Miliki Aplikasi Kasir Pakai Nama & Logo Usaha Anda",
    servicesDesc:
      "Sekali bayar, langsung online, bisa dipakai di HP, tablet kasir, maupun laptop tanpa biaya bulanan.",
    processEyebrow: "Alur Pembuatan",
    processTitle: "Dari Kirim Daftar Menu Hingga Kasir Siap Pakai",
    faqEyebrow: "Pertanyaan Umum",
    faqTitle: "Yang Sering Ditanyakan Pemilik Usaha",
    ctaTitle: "Siap Tinggalkan Catatan Kertas & Pakai Kasir Berkelas?",
    ctaDesc:
      "Konsultasikan kebutuhan kasir cafe, bakery, butik, atau laundry Anda via WhatsApp sekarang.",
    ctaBtnWa: "Konsultasi Gratis via WA",
    ctaBtnUpwork: "Lihat Profil Upwork",
    footerCopy: "Aplikasi kasir web modern untuk UMKM naik kelas.",
  },
  en: {
    ribbonText: "Luxury Web POS Demo for Small Businesses — Try Live on Mobile & Desktop",
    themeLabel: "Theme:",
    scarcityText: "Weekly Custom POS Slots: 3 Businesses Left",
    navPos: "Live POS",
    navServices: "POS Packages",
    navProcess: "How It Works",
    navFaq: "FAQ",
    navCta: "Get Your POS",
    heroEyebrow: "Luxury Small Business POS",
    heroTitle: "A <em>Luxury</em> Web Cashier That Impresses Customers &amp; Tracks Sales.",
    heroSubtitle:
      "More than a basic cash register. Tap items into the register, calculate change & QRIS/card payments, print clean receipts, send WhatsApp bills, and monitor daily revenue in one fast screen.",
    heroBtnDemo: "Try Live Cashier Now",
    heroBtnOrder: "Order Custom Branded POS",
    vipBadge: "Secret Social Invitation",
    vipDesc: "Click to unlock a secret promo code + complimentary menu setup.",
    vipBtn: "Unlock Secret Code",
    trust1: "Auto change & payment method tracking",
    trust2: "Instant receipt print & WhatsApp bill",
    trust3: "Zero monthly SaaS subscription fees",
    posEyebrow: "Interactive Live POS",
    posTitle: "Test the Live Cashier Register Below",
    posDesc:
      "Pick a business niche, tap products to ring up an order, choose payment, and print or send the receipt.",
    servicesEyebrow: "Custom POS Packages",
    servicesTitle: "Own a Branded Cashier App With Your Logo",
    servicesDesc:
      "One-time setup, works on any smartphone, tablet, or laptop with zero monthly fees.",
    processEyebrow: "Workflow",
    processTitle: "From Menu List to Live POS in Days",
    faqEyebrow: "FAQ",
    faqTitle: "Common Questions from Business Owners",
    ctaTitle: "Ready to Upgrade From Paper Notes to a Luxury POS?",
    ctaDesc:
      "Let's build a fast, custom-branded web cashier tailored to your cafe, bakery, boutique, or service.",
    ctaBtnWa: "Chat on WhatsApp",
    ctaBtnUpwork: "View Upwork Profile",
    footerCopy: "Modern web-based POS built for growing businesses.",
  },
};

const NICHES = {
  kopi: {
    id: "kopi",
    label: { id: "☕ Kopi & F&B", en: "☕ Cafe & F&B" },
    storeName: { id: "Kopi Senja Roastery", en: "Senja Coffee Roastery" },
    products: [
      { id: "kp-1", name: { id: "Es Kopi Susu Gula Aren", en: "Iced Palm Sugar Latte" }, category: { id: "Kopi", en: "Coffee" }, priceIdr: 22000, priceUsd: 3.5, emoji: "🧋", bg: "linear-gradient(135deg, #F3E5D8 0%, #E5CBB3 100%)" },
      { id: "kp-2", name: { id: "Matcha Oat Latte", en: "Ceremonial Matcha Oat" }, category: { id: "Non-Kopi", en: "Non-Coffee" }, priceIdr: 28000, priceUsd: 4.5, emoji: "🍵", bg: "linear-gradient(135deg, #E2EFE3 0%, #C3DFC6 100%)" },
      { id: "kp-3", name: { id: "Botolan 1L Kopi Susu", en: "1L Family Bottle Latte" }, category: { id: "Bundling", en: "Bundle" }, priceIdr: 85000, priceUsd: 12.0, emoji: "🍾", bg: "linear-gradient(135deg, #EFE7DA 0%, #DCCBB1 100%)" },
      { id: "kp-4", name: { id: "Croissant Butter Almond", en: "Almond Butter Croissant" }, category: { id: "Pastry", en: "Pastry" }, priceIdr: 26000, priceUsd: 4.0, emoji: "🥐", bg: "linear-gradient(135deg, #FBF0DF 0%, #F1D5AD 100%)" },
      { id: "kp-5", name: { id: "Americano Dingin", en: "Iced Americano" }, category: { id: "Kopi", en: "Coffee" }, priceIdr: 18000, priceUsd: 3.0, emoji: "☕", bg: "linear-gradient(135deg, #EAE2D9 0%, #D4C3B2 100%)" },
      { id: "kp-6", name: { id: "Kentang Goreng Truffle", en: "Truffle Fries" }, category: { id: "Snack", en: "Snack" }, priceIdr: 24000, priceUsd: 3.8, emoji: "🍟", bg: "linear-gradient(135deg, #FAF0D7 0%, #EED69B 100%)" },
    ],
  },
  bakery: {
    id: "bakery",
    label: { id: "🍰 Bakery & Kue", en: "🍰 Artisan Bakery" },
    storeName: { id: "Dapur Kue Rara", en: "Rara Artisan Bakery" },
    products: [
      { id: "bk-1", name: { id: "Fudgy Brownies 18x18", en: "Fudgy Brownies Box" }, category: { id: "Brownies", en: "Brownies" }, priceIdr: 95000, priceUsd: 14.0, emoji: "🍫", bg: "linear-gradient(135deg, #EFE2DB 0%, #D9BFB2 100%)" },
      { id: "bk-2", name: { id: "Burnt Basque Cheesecake", en: "Basque Cheesecake" }, category: { id: "Cake", en: "Cake" }, priceIdr: 145000, priceUsd: 22.0, emoji: "🍰", bg: "linear-gradient(135deg, #FBF2DE 0%, #EED8AA 100%)" },
      { id: "bk-3", name: { id: "Soft Cookies Box (4)", en: "Gooey Cookies (4 pcs)" }, category: { id: "Cookies", en: "Cookies" }, priceIdr: 68000, priceUsd: 10.0, emoji: "🍪", bg: "linear-gradient(135deg, #F5E8DC 0%, #E5C9B0 100%)" },
      { id: "bk-4", name: { id: "Roti Sobek Hokkaido", en: "Hokkaido Milk Bread" }, category: { id: "Roti", en: "Bread" }, priceIdr: 42000, priceUsd: 6.5, emoji: "🍞", bg: "linear-gradient(135deg, #FAF0E1 0%, #EAD3B2 100%)" },
    ],
  },
  fashion: {
    id: "fashion",
    label: { id: "👕 Butik & Fashion", en: "👕 Boutique" },
    storeName: { id: "Kain & Kala Studio", en: "Kain & Kala Studio" },
    products: [
      { id: "fs-1", name: { id: "Kemeja Linen Oversized", en: "Oversized Linen Shirt" }, category: { id: "Atasan", en: "Tops" }, priceIdr: 179000, priceUsd: 24.0, emoji: "👔", bg: "linear-gradient(135deg, #E8EEF5 0%, #CCD8E8 100%)" },
      { id: "fs-2", name: { id: "Tote Bag Kanvas Tebal", en: "Canvas Tote Bag" }, category: { id: "Tas", en: "Bags" }, priceIdr: 89000, priceUsd: 13.0, emoji: "👜", bg: "linear-gradient(135deg, #F3EDE3 0%, #DFD2BF 100%)" },
      { id: "fs-3", name: { id: "Kaos Heavyweight 24s", en: "24s Heavyweight Tee" }, category: { id: "Atasan", en: "Tops" }, priceIdr: 115000, priceUsd: 16.0, emoji: "👕", bg: "linear-gradient(135deg, #EFEAE6 0%, #D9CFC6 100%)" },
      { id: "fs-4", name: { id: "Outer Kimono Tenun", en: "Woven Kimono Outer" }, category: { id: "Outer", en: "Outer" }, priceIdr: 235000, priceUsd: 32.0, emoji: "👘", bg: "linear-gradient(135deg, #F5E6EC 0%, #E3C2CE 100%)" },
    ],
  },
  laundry: {
    id: "laundry",
    label: { id: "🧺 Laundry & Jasa", en: "🧺 Laundry POS" },
    storeName: { id: "KilatClean Laundry", en: "KilatClean Express" },
    products: [
      { id: "ld-1", name: { id: "Cuci Komplit (5 Kg)", en: "Wash & Fold (5 Kg)" }, category: { id: "Kiloan", en: "Weight" }, priceIdr: 35000, priceUsd: 8.0, emoji: "🧺", bg: "linear-gradient(135deg, #E2F1F5 0%, #BEE0EB 100%)" },
      { id: "ld-2", name: { id: "Express 6 Jam (3 Kg)", en: "6-Hour Express (3 Kg)" }, category: { id: "Express", en: "Express" }, priceIdr: 45000, priceUsd: 11.0, emoji: "⚡", bg: "linear-gradient(135deg, #FDF2DC 0%, #F5DCAC 100%)" },
      { id: "ld-3", name: { id: "Deep Clean Sepatu", en: "Sneaker Deep Clean" }, category: { id: "Satuan", en: "Special" }, priceIdr: 40000, priceUsd: 9.5, emoji: "👟", bg: "linear-gradient(135deg, #EAEAF5 0%, #CCCCE6 100%)" },
      { id: "ld-4", name: { id: "Cuci Bedcover King", en: "King Duvet Wash" }, category: { id: "Satuan", en: "Special" }, priceIdr: 55000, priceUsd: 14.0, emoji: "🛏️", bg: "linear-gradient(135deg, #E7F2EC 0%, #C4E0D1 100%)" },
    ],
  },
};

const SERVICES_DATA = [
  {
    id: "starter",
    featured: false,
    name: { id: "Kasir Starter", en: "Starter Web POS" },
    priceIdr: "Rp 450rb",
    priceUsd: "$49",
    eta: { id: "Selesai 2–3 hari", en: "Ready in 2–3 days" },
    desc: {
      id: "Cocok untuk kedai kopi, booth minuman, atau toko kecil yang butuh kasir cepat di HP/tablet.",
      en: "Ideal for coffee stands, kiosks, and solo shops needing a fast tablet/mobile POS.",
    },
    features: {
      id: [
        "Input hingga 30 Menu / Produk",
        "Hitung Total, Diskon & Kembalian Otomatis",
        "Cetak Struk PDF / Thermal + Kirim ke WA",
        "Desain Mewah Sesuai Warna Brand Anda",
        "Gratis Hosting Selamanya (Tanpa Biaya Bulanan)",
      ],
      en: [
        "Up to 30 Menu / Product Items",
        "Auto Total, Discounts & Change Calculator",
        "Print PDF/Thermal Receipt + WhatsApp Bill",
        "Luxury UI Matched to Your Brand Colors",
        "Free Lifetime Static Hosting",
      ],
    },
  },
  {
    id: "growth",
    featured: true,
    badge: { id: "Paling Laris", en: "Most Popular" },
    name: { id: "Kasir Pro + Laporan Omzet", en: "Pro POS + Sales Ledger" },
    priceIdr: "Rp 850rb",
    priceUsd: "$119",
    eta: { id: "Selesai 4–5 hari", en: "Ready in 4–5 days" },
    desc: {
      id: "Paket lengkap dengan riwayat transaksi harian, rekap omzet per metode bayar, dan kode promo.",
      en: "Complete POS with daily transaction history, payment method breakdown, and promo codes.",
    },
    features: {
      id: [
        "Semua fitur Kasir Starter (Menu Unlimited)",
        "Rekap Omzet Harian & Riwayat Struk",
        "Pilihan Bayar: Tunai, QRIS, Transfer",
        "Filter Kategori, Pencarian Cepat & Kode Promo",
        "Panduan Video Cara Tambah/Edit Menu Sendiri",
      ],
      en: [
        "Everything in Starter (Unlimited Items)",
        "Daily Revenue Summary & Receipt History",
        "Cash, QRIS / Card & Transfer Tracking",
        "Fast Search, Category Tabs & Promo Codes",
        "Video Walkthrough for Self-Updates",
      ],
    },
  },
  {
    id: "custom",
    featured: false,
    name: { id: "Kasir Custom + Google Sheets", en: "Custom POS + Sheets Sync" },
    priceIdr: "Rp 1.6jt+",
    priceUsd: "$249+",
    eta: { id: "Selesai 7–10 hari", en: "Ready in 7–10 days" },
    desc: {
      id: "Transaksi kasir otomatis tersimpan ke Google Sheets owner secara real-time + domain custom.",
      en: "Every POS transaction syncs live to the owner's Google Sheets + custom domain setup.",
    },
    features: {
      id: [
        "Integrasi Simpan Transaksi ke Google Sheets",
        "Mode Katalog Online + Kasir Offline/Toko",
        "Setup Domain Custom (.com / .id)",
        "Multi-Bahasa (ID/EN) & Multi-Cabang",
        "Garansi Support Teknis 30 Hari",
      ],
      en: [
        "Real-Time Google Sheets Transaction Sync",
        "Dual Mode: In-Store POS + Online Catalog",
        "Custom Domain & SSL Configuration",
        "Bilingual Toggle (ID/EN)",
        "30-Day Priority Support",
      ],
    },
  },
];

const PROCESS_STEPS = [
  { num: "01", title: { id: "Kirim Daftar Menu", en: "Send Your Menu" }, desc: { id: "Kirim daftar produk, harga, logo, dan warna brand yang Anda inginkan.", en: "Share your product list, prices, logo, and preferred brand palette." } },
  { num: "02", title: { id: "Rakit Kasir VIP", en: "Build Your POS" }, desc: { id: "Kami bangun aplikasi kasir berkelas yang ringan dan responsif di HP maupun tablet.", en: "We craft a fast, luxury web cashier tailored for phones, tablets, and laptops." } },
  { num: "03", title: { id: "Tes Transaksi Live", en: "Live Test Drive" }, desc: { id: "Anda coba langsung input order, hitung kembalian, dan cetak struk.", en: "Test ringing up orders, calculating change, and printing receipts live." } },
  { num: "04", title: { id: "Siap Pakai di Toko", en: "Launch In-Store" }, desc: { id: "Kasir langsung online dan siap dipakai melayani pelanggan setiap hari!", en: "Go live and start serving customers with zero monthly fees!" } },
];

const FAQ_DATA = [
  {
    q: { id: "Apakah kasir ini ada biaya langganan bulanan atau per transaksi?", en: "Are there any monthly or per-transaction fees?" },
    a: { id: "Tidak ada sama sekali! Anda cukup bayar sekali untuk pembuatan kasirnya. Tidak ada potongan komisi per transaksi maupun biaya server bulanan.", en: "Zero! You pay once for the custom build with no monthly SaaS fees or per-transaction commissions." },
  },
  {
    q: { id: "Bisa dipakai di HP Android, iPhone, Tablet, atau Laptop?", en: "Does it work on Android, iPhone, iPad, and laptops?" },
    a: { id: "Bisa semua! Karena berbasis web modern, Anda tinggal buka link kasir di browser perangkat apa saja — bahkan bisa dijadikan ikon aplikasi di layar utama HP/tablet.", en: "Yes! It runs smoothly in any modern browser and can be pinned to your home screen like a native app." },
  },
  {
    q: { id: "Bagaimana cara cetak struk ke printer kasir Bluetooth?", en: "Can I print receipts to a thermal or PDF printer?" },
    a: { id: "Klik tombol Bayar & Cetak Struk untuk langsung mencetak ke printer Bluetooth/USB yang terhubung ke HP/laptop Anda, atau simpan sebagai PDF dan kirim langsung ke WhatsApp pelanggan.", en: "Click Pay & Print to print directly via your connected thermal/system printer, save as PDF, or send the receipt straight to WhatsApp." },
  },
  {
    q: { id: "Apakah bisa ubah harga atau tambah menu baru nanti?", en: "Can I edit prices or add new menu items later?" },
    a: { id: "Sangat mudah. Semua daftar menu ada di 1 file konfigurasi rapi (data.js) dan kami sertakan panduan cara mengubahnya dalam 1 menit.", en: "Yes, all items live in one clean configuration file (data.js) with a quick guide included." },
  },
];
