# 🌾 Tani Pupuk - Platform Distribusi & Informasi Pupuk Pertanian

Aplikasi web modern **"Tani Pupuk"** yang dirancang untuk mendukung petani Indonesia, kelompok tani (Gapoktan), dan pengelola gudang distribusi pupuk bersubsidi maupun non-subsidi.

---

## 🚀 Fitur Utama yang Diterapkan

Sesuai dengan kebutuhan yang diminta:

### 1. 🧑‍🌾 Halaman Pengunjung (Public Visitor)
* **Gambar Pertanian pada Beranda**: Hero section dengan fotografi persawahan subur, tagline ketahanan pangan nasional, serta metrik keunggulan distribusi pupuk resmi SNI.
* **4 Kartu Informasi Pupuk Utama dengan Gambar Karung**:
  * **Pupuk Urea**: Gambar karung Urea 50kg (Nitrogen 46% Prill), formula vegetatif, harga subsidi (HET) & non-subsidi.
  * **Pupuk NPK (Phonska Plus)**: Gambar karung NPK 15-15-15 + 9S (50kg), nutrisi seimbang akar, bunga, dan buah.
  * **Pupuk ZA**: Gambar karung ZA (21% Nitrogen, 24% Belerang/Sulfur), peningkat aroma, rasa, dan bobot bawang/sayuran.
  * **Pupuk Organik (Petroganik)**: Gambar karung Organik Granul 40kg (C-Organik > 15%), pembenah kesuburan dan kegemburan tanah.
  * Tombol **"Info Dosis"** pada setiap kartu membuka modal rekomendasi pemupukan Kementan RI.
* **Latar Belakang Halaman Login & Registrasi**: Halaman masuk dan pendaftaran dilengkapi latar visual lanskap pertanian yang elegan dengan efek *glassmorphism*.

---

### 2. 👨‍🌾 Halaman Petani (Farmer Portal)
* **Dashboard dengan Banner Gambar Pertanian**: Sambutan personal kepada petani (*"Selamat Datang Kembali, Pak Budi Santoso"*), ringkasan komoditas lahan garapan (2.5 Ha Padi Inpari), serta prakiraan cuaca pertanian dan anjuran agronomi fase tanaman.
* **Ringkasan Pesanan (Order Summary)**:
  * Metrik total pesanan, armada dalam pengiriman, pesanan menunggu verifikasi, dan sisa alokasi kuota RDKK bersubsidi.
  * Banner pelacakan armada truk pengiriman langsung ke posko kelompok tani.
  * Tabel riwayat pesanan lengkap dengan nomor resi dan rincian pupuk.
* **Kartu Pupuk Bergambar**: Menampilkan gambar karung asli, status stok karung gudang, dan tombol pemesanan cepat.
* **Katalog Pupuk Bergambar**:
  * Filter kategori praktis: *Semua Pupuk, Urea, NPK, ZA, Organik, Fosfat, Kalium*.
  * Keranjang belanja interaktif (*Cart drawer/modal*) dengan pengatur jumlah karung.
  * Formulir checkout lengkap dengan pilihan metode pembayaran (BRI Virtual Account, Mandiri, Tunai di Titik Bagi Poktan, QRIS).

---

### 3. 👨‍💼 Halaman Admin (Gudang & Distribusi)
* **Sidebar Hijau Mengikuti Referensi**:
  * Nuansa hijau daun & hutan pertanian (*Deep Emerald Green* `#0e3b22`) dengan aksen emerald cerah.
  * Identitas admin (*Ahmad Fauzi, S.P. - Supervisor Gudang*), navigasi menu lengkap: *Dashboard Utama, Daftar Pemesanan, Manajemen Stok Karung, Data Kelompok Tani, Laporan Distribusi*.
  * Tombol kembali/beralih mode dengan satu klik.
* **Dashboard Kartu Statistik & Ikon**:
  * **Total Penjualan**: Menampilkan total omzet dengan ikon dompet (*Wallet*) dan indikator persentase kenaikan.
  * **Pesanan Masuk**: Menampilkan jumlah pesanan baru yang butuh verifikasi dengan ikon paket (*Package*).
  * **Stok Karung Gudang**: Menampilkan total ketersediaan karung di gudang penyangga lini III dengan ikon tumpukan (*Layers*).
  * **Armada Logistik**: Menampilkan jumlah truk pengiriman yang sedang berjalan dengan ikon truk (*Truck*).
* **Tabel Pemesanan Terbaru**:
  * Kolom data: *No. Pesanan, Nama Petani & Poktan, Rincian Pupuk & Karung, Total Biaya, Status Saat Ini, Ubah Status Cepat, dan Aksi Cetak*.
  * Filter pencarian (ID/Nama Petani) dan filter status (*Menunggu Konfirmasi, Diproses, Dalam Pengiriman, Selesai*).
  * Pembaruan status instan langsung dari dropdown tabel.
  * **Cetak Surat Jalan & Nota Resmi**: Modal siap cetak (*Print Friendly*) lengkap dengan tanda tangan petugas gudang dan penerima kelompok tani.
* **Monitoring & Tambah Stok Karung**: Tombol penambahan stok instan (+50 karung, +100 karung) untuk setiap varian pupuk.

---

## 🛠️ Cara Menjalankan Aplikasi

Aplikasi dibuat mandiri tanpa ketergantungan build tool yang rumit, sehingga dapat dijalankan dengan 3 cara mudah:

### Cara 1: Langsung Buka di Browser (Paling Praktis)
Cukup klik dua kali atau buka berkas `index.html` pada browser favorit Anda (Google Chrome, Edge, Firefox, dll).

### Cara 2: Menjalankan Server Python
Buka terminal / PowerShell di direktori `c:\gavity` dan jalankan:
```bash
python server.py
```
Akses di browser: `http://localhost:3000`

### Cara 3: Menjalankan Server Node.js
Buka terminal / PowerShell di direktori `c:\gavity` dan jalankan:
```bash
node server.js
```
Akses di browser: `http://localhost:3000`

---

## 🔑 Akun Uji Coba (Demo Credentials)

Di halaman web terdapat bilah *Role Switcher* di navigasi atas dan tombol login 1-klik:
* **Mode Pengunjung**: Klik tombol **1. Pengunjung** di navbar atas.
* **Mode Petani**: Klik tombol **2. Petani** di navbar atas (Nama: Pak Budi Santoso, Gapoktan Subur Makmur).
* **Mode Admin**: Klik tombol **3. Admin Gudang** di navbar atas (Nama: Ahmad Fauzi, S.P.).

---

## 📁 Struktur Berkas

```
c:\gavity\
├── index.html           # Beranda utama & aplikasi terpadu (SPA responsif)
├── login.html           # Halaman login dengan latar visual pertanian
├── register.html        # Halaman registrasi petani baru dengan latar pertanian
├── petani.html          # Jalan pintas portal petani
├── admin.html           # Jalan pintas panel admin gudang
├── server.py            # Server lokal Python (opsional)
├── server.js            # Server lokal Node.js (opsional)
├── css/
│   └── style.css        # Gaya tema pertanian, sidebar hijau, kartu karung, modal
├── js/
│   ├── data.js          # Master data pupuk (Urea, NPK, ZA, Organik), pesanan & profil
│   └── app.js           # Logika aplikasi, keranjang, checkout, dan manajemen admin
└── assets/
    ├── logo.svg         # Logo resmi Tani Pupuk
    ├── logo-white.svg   # Logo putih untuk sidebar hijau admin
    ├── urea-bag.svg     # Ilustrasi karung Pupuk Urea 50kg
    ├── npk-bag.svg      # Ilustrasi karung Pupuk NPK Phonska Plus 50kg
    ├── za-bag.svg       # Ilustrasi karung Pupuk ZA Petro 50kg
    ├── organik-bag.svg  # Ilustrasi karung Pupuk Petroganik Alami 40kg
    ├── sp36-bag.svg     # Ilustrasi karung Pupuk SP-36 Fosfat
    ├── kcl-bag.svg      # Ilustrasi karung Pupuk KCL Kalium
    ├── farmer-avatar.svg# Avatar profil petani (caping)
    └── admin-avatar.svg # Avatar profil pengelola gudang
```
