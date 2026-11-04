/**
 * Tani Pupuk - Master Data aligned 100% with User's 15-Page Design Mockups
 */

const FERTILIZERS_DATA = [
  {
    id: 'urea',
    name: 'Urea',
    fullName: 'Pupuk Urea (Nitrogen 46%)',
    price: 90000,
    priceStr: 'Rp90.000 / sak',
    stock: 1000,
    weight: '50 Kg',
    image: 'assets/urea-bag.svg',
    category: 'Urea',
    composition: 'Nitrogen (N) 46%',
    benefits: 'Memacu pertumbuhan vegetatif daun dan anakan padi agar lebih hijau pekat dan subur.',
    dosage: '150 - 200 kg / Ha pada fase awal tanam'
  },
  {
    id: 'npk',
    name: 'NPK 15-15-15',
    fullName: 'Pupuk NPK Phonska 15-15-15',
    price: 100000,
    priceStr: 'Rp100.000 / sak',
    stock: 800,
    weight: '50 Kg',
    image: 'assets/npk-bag.svg',
    category: 'NPK',
    composition: 'N 15%, P 15%, K 15%',
    benefits: 'Formula lengkap seimbang untuk merangsang akar kokoh, pembungaan lebat, dan bulir padat.',
    dosage: '250 - 300 kg / Ha'
  },
  {
    id: 'za',
    name: 'ZA (Nitrogen)',
    fullName: 'Pupuk ZA Zwavelzure Ammoniak',
    price: 85000,
    priceStr: 'Rp85.000 / sak',
    stock: 500,
    weight: '50 Kg',
    image: 'assets/za-bag.svg',
    category: 'ZA',
    composition: 'Nitrogen 21%, Sulfur 24%',
    benefits: 'Kandungan belerang tinggi meningkatkan aroma, rasa gurih, dan daya simpan panen bawang dan cabai.',
    dosage: '100 - 150 kg / Ha'
  },
  {
    id: 'organik',
    name: 'Pupuk Organik',
    fullName: 'Pupuk Organik Granul Alami',
    price: 60000,
    priceStr: 'Rp60.000 / sak',
    stock: 500,
    weight: '40 Kg',
    image: 'assets/organik-bag.svg',
    category: 'Organik',
    composition: 'C-Organik > 15%',
    benefits: 'Menggemburkan struktur tanah yang padat, memelihara mikroba alami tanah yang menguntungkan.',
    dosage: '500 - 1000 kg / Ha'
  }
];

const FARMER_PROFILE_DATA = {
  name: 'Budi Santoso',
  role: 'Petani',
  nik: '7201010101010001',
  phone: '0812-3456-7890',
  address: 'Desa Sejahtera',
  gapoktan: 'Tani Makmur',
  status: 'Aktif',
  availableAllocationSacks: 4,
  activeOrdersCount: 1,
  totalTransactionsCount: 3
};

const FARMER_ORDERS_DATA = [
  {
    no: 1,
    id: 'ORD-2026-001',
    date: '02-11-2026',
    fertilizer: 'Urea',
    qty: 2,
    qtyStr: '2 Sak',
    total: 180000,
    status: 'Menunggu',
    statusClass: 'pill-status-warning',
    qrCode: 'assets/from_design/petugas_kios_qr_reference.png'
  },
  {
    no: 2,
    id: 'ORD-2026-002',
    date: '28-10-2026',
    fertilizer: 'NPK',
    qty: 1,
    qtyStr: '1 Sak',
    total: 100000,
    status: 'Berhasil',
    statusClass: 'pill-status-success',
    qrCode: 'assets/from_design/petugas_kios_qr_reference.png'
  },
  {
    no: 3,
    id: 'ORD-2026-003',
    date: '20-10-2026',
    fertilizer: 'ZA',
    qty: 2,
    qtyStr: '2 Sak',
    total: 170000,
    status: 'Berhasil',
    statusClass: 'pill-status-success',
    qrCode: 'assets/from_design/petugas_kios_qr_reference.png'
  }
];

const ADMIN_STATS_DATA = {
  registeredFarmers: 250,
  incomingOrders: 38,
  completedTransactions: 30,
  sacksDistributed: 68
};

const ADMIN_ORDERS_DATA = [
  {
    no: 1,
    farmerName: 'Budi Santoso',
    fertilizer: 'Urea',
    qty: '2 Sak',
    status: 'Berhasil',
    statusClass: 'pill-status-success',
    date: '02-11-2026'
  },
  {
    no: 2,
    farmerName: 'Made Putra',
    fertilizer: 'NPK',
    qty: '1 Sak',
    status: 'Diproses',
    statusClass: 'pill-status-warning',
    date: '02-11-2026'
  },
  {
    no: 3,
    farmerName: 'Wayan Adi',
    fertilizer: 'ZA',
    qty: '2 Sak',
    status: 'Berhasil',
    statusClass: 'pill-status-success',
    date: '01-11-2026'
  }
];

const ADMIN_FARMERS_DATA = [
  {
    no: 1,
    name: 'Budi Santoso',
    nik: '7201010101010001',
    group: 'Tani Makmur',
    status: 'Aktif'
  },
  {
    no: 2,
    name: 'Made Putra',
    nik: '7201010101010002',
    group: 'Tani Jaya',
    status: 'Aktif'
  },
  {
    no: 3,
    name: 'Wayan Adi',
    nik: '7201010101010003',
    group: 'Tani Sejahtera',
    status: 'Aktif'
  }
];

// Design Gallery Reference Metadata (15 Pages from User's ZIP)
const DESIGN_MOCKUPS = [
  { id: '01', title: '01. Pengunjung - Beranda', file: '01_Pengunjung_Beranda.png', section: 'Pengunjung' },
  { id: '02', title: '02. Pengunjung - Informasi Pupuk', file: '02_Pengunjung_Informasi_Pupuk.png', section: 'Pengunjung' },
  { id: '03', title: '03. Pengunjung - Login', file: '03_Pengunjung_Login.png', section: 'Pengunjung' },
  { id: '04', title: '04. Pengunjung - Registrasi', file: '04_Pengunjung_Registrasi.png', section: 'Pengunjung' },
  { id: '05', title: '05. Petani - Dashboard', file: '05_Petani_Dashboard.png', section: 'Petani' },
  { id: '06', title: '06. Petani - Profil', file: '06_Petani_Profil.png', section: 'Petani' },
  { id: '07', title: '07. Petani - Katalog Pupuk', file: '07_Petani_Katalog_Pupuk.png', section: 'Petani' },
  { id: '08', title: '08. Petani - Pesanan Saya', file: '08_Petani_Pesanan.png', section: 'Petani' },
  { id: '09', title: '09. Admin - Dashboard', file: '09_Admin_Dashboard.png', section: 'Admin' },
  { id: '10', title: '10. Admin - Data Petani', file: '10_Admin_Data_Petani.png', section: 'Admin' },
  { id: '11', title: '11. Admin - Data Pupuk', file: '11_Admin_Data_Pupuk.png', section: 'Admin' },
  { id: '12', title: '12. Admin - Laporan Penyaluran', file: '12_Admin_Laporan.png', section: 'Admin' },
  { id: '13', title: '13. Petugas Kios - Scan QR', file: '13_Petugas_Kios_Scan_QR.png', section: 'Petugas Kios' },
  { id: '14', title: '14. Petugas Kios - Validasi Transaksi', file: '14_Petugas_Kios_Validasi.png', section: 'Petugas Kios' },
  { id: '15', title: '15. Petugas Kios - Konfirmasi Pengambilan', file: '15_Petugas_Kios_Konfirmasi.png', section: 'Petugas Kios' }
];