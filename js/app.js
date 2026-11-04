/**
 * Tani Pupuk - Complete Application Engine
 * Implements 100% of User's 15-Page Design Mockups
 */

class TaniPupukApp {
  constructor() {
    this.currentPortal = 'pengunjung'; // 'pengunjung' | 'petani' | 'admin' | 'kios' | 'login' | 'register'
    this.petaniActiveMenu = 'dashboard'; // 'dashboard' | 'profil' | 'katalog' | 'pesanan'
    this.adminActiveMenu = 'dashboard';  // 'dashboard' | 'petani' | 'pupuk' | 'laporan'
    this.kiosActiveMenu = 'scan';        // 'scan' | 'validasi' | 'selesai'
    
    this.fertilizers = [...FERTILIZERS_DATA];
    this.farmerOrders = [...FARMER_ORDERS_DATA];
    this.adminOrders = [...ADMIN_ORDERS_DATA];
    this.adminFarmers = [...ADMIN_FARMERS_DATA];
    
    this.init();
  }

  init() {
    this.handleRouting();
    this.render();
  }

  handleRouting() {
    const hash = window.location.hash.replace('#', '');
    if (['pengunjung', 'petani', 'admin', 'kios', 'login', 'register'].includes(hash)) {
      this.currentPortal = hash;
    }

    window.addEventListener('hashchange', () => {
      const newHash = window.location.hash.replace('#', '');
      if (['pengunjung', 'petani', 'admin', 'kios', 'login', 'register'].includes(newHash)) {
        this.currentPortal = newHash;
        this.render();
      }
    });
  }

  setPortal(portal) {
    this.currentPortal = portal;
    window.location.hash = portal;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.render();
  }

  setPetaniMenu(menu) {
    this.petaniActiveMenu = menu;
    this.render();
  }

  setAdminMenu(menu) {
    this.adminActiveMenu = menu;
    this.render();
  }

  setKiosMenu(menu) {
    this.kiosActiveMenu = menu;
    this.render();
  }

  render() {
    const container = document.getElementById('app-container');
    const nav = document.getElementById('top-nav-bar');
    if (!container) return;

    // Render top switcher bar
    this.renderTopRoleBar(nav);

    // Route to appropriate view
    if (this.currentPortal === 'pengunjung') {
      container.innerHTML = this.renderPengunjungView();
    } else if (this.currentPortal === 'login') {
      container.innerHTML = this.renderLoginView();
    } else if (this.currentPortal === 'register') {
      container.innerHTML = this.renderRegisterView();
    } else if (this.currentPortal === 'petani') {
      container.innerHTML = this.renderPetaniView();
    } else if (this.currentPortal === 'admin') {
      container.innerHTML = this.renderAdminView();
    } else if (this.currentPortal === 'kios') {
      container.innerHTML = this.renderKiosView();
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Top Global Switcher Bar
  renderTopRoleBar(nav) {
    if (!nav) return;

    const portals = [
      { id: 'pengunjung', label: '1. Pengunjung', icon: 'globe' },
      { id: 'login', label: 'Login', icon: 'log-in' },
      { id: 'register', label: 'Daftar', icon: 'user-plus' },
      { id: 'petani', label: '2. Petani', icon: 'sprout' },
      { id: 'admin', label: '3. Admin', icon: 'shield-check' },
      { id: 'kios', label: '4. Petugas Kios', icon: 'qr-code' }
    ];

    nav.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-14">
          
          <div class="flex items-center space-x-2 cursor-pointer" onclick="app.setPortal('pengunjung')">
            <img src="assets/logo.svg" alt="TANI PUPUK" class="h-8 w-auto">
          </div>

          <!-- Quick 15-Screen Selector -->
          <div class="hidden md:flex items-center bg-slate-100 p-1 rounded-full border border-slate-200">
            ${portals.map(p => `
              <button onclick="app.setPortal('${p.id}')" 
                      class="px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 ${
                        this.currentPortal === p.id 
                          ? 'bg-[#0d4722] text-white shadow-sm' 
                          : 'text-slate-600 hover:text-[#0b6637]'
                      }">
                <i data-lucide="${p.icon}" class="w-3.5 h-3.5"></i>
                <span>${p.label}</span>
              </button>
            `).join('')}
          </div>

          <!-- Reference Gallery Button -->
          <div>
            <button onclick="app.openDesignGalleryModal()" class="px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-[#0b6637] border border-emerald-300 rounded-full text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-all">
              <i data-lucide="image" class="w-3.5 h-3.5"></i>
              <span>15 Desain Referensi</span>
            </button>
          </div>

        </div>
      </div>
    `;
  }

  // ==========================================
  // 1. HALAMAN PENGUNJUNG (01 & 02)
  // ==========================================
  renderPengunjungView() {
    return `
      <div>
        
        <!-- TOP NAVBAR (Matching 01_Pengunjung_Beranda.png) -->
        <div class="bg-white border-b border-slate-100 py-3.5 px-4 sm:px-8 flex items-center justify-between shadow-xs">
          <div class="flex items-center space-x-2">
            <img src="assets/logo.svg" alt="TANI PUPUK" class="h-9 w-auto">
          </div>
          <div class="flex items-center space-x-6 text-sm font-bold text-slate-700">
            <a href="javascript:void(0)" onclick="window.scrollTo({top: 0, behavior: 'smooth'})" class="text-[#0b6637]">Beranda</a>
            <a href="#informasi-pupuk-section" class="hover:text-[#0b6637] transition-colors">Informasi</a>
            <a href="javascript:void(0)" onclick="app.setPortal('login')" class="hover:text-[#0b6637] transition-colors">Login</a>
            <button onclick="app.setPortal('register')" class="px-4 py-1.5 bg-[#0b6637] hover:bg-[#08522b] text-white rounded-lg font-bold text-xs shadow-sm transition-all">
              Daftar
            </button>
          </div>
        </div>

        <!-- HERO SECTION (Matching 01_Pengunjung_Beranda.png) -->
        <section class="hero-paddy-bg min-h-[460px] flex items-center px-4 sm:px-12 lg:px-20 py-16 text-white relative">
          <div class="max-w-xl space-y-4">
            <h1 class="text-3xl sm:text-5xl font-black tracking-tight leading-tight drop-shadow-md">
              Mudah, Cepat dan<br>Transparan
            </h1>
            <p class="text-sm sm:text-base text-slate-100 font-medium leading-relaxed drop-shadow">
              Pemesanan dan penebusan pupuk pertanian kini bisa dilakukan secara online.
            </p>
            <div class="pt-2">
              <button onclick="app.setPortal('petani')" class="px-6 py-3 bg-[#22c55e] hover:bg-[#16a34a] text-white font-extrabold rounded-xl shadow-lg transition-all flex items-center space-x-2 text-sm">
                <span>Mulai Sekarang</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        </section>

        <!-- 4 FEATURE CARDS (Bottom of 01_Pengunjung_Beranda.png) -->
        <section class="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 relative z-10 mb-16">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            <div class="bg-white rounded-2xl p-5 text-center shadow-lg border border-slate-100 flex flex-col items-center space-y-2.5">
              <div class="w-12 h-12 rounded-full bg-emerald-50 text-[#0b6637] flex items-center justify-center">
                <i data-lucide="sprout" class="w-7 h-7"></i>
              </div>
              <h3 class="font-bold text-slate-800 text-xs sm:text-sm">Pemesanan Online</h3>
            </div>

            <div class="bg-white rounded-2xl p-5 text-center shadow-lg border border-slate-100 flex flex-col items-center space-y-2.5">
              <div class="w-12 h-12 rounded-full bg-emerald-50 text-[#0b6637] flex items-center justify-center">
                <i data-lucide="shield-check" class="w-7 h-7"></i>
              </div>
              <h3 class="font-bold text-slate-800 text-xs sm:text-sm">Verifikasi Data</h3>
            </div>

            <div class="bg-white rounded-2xl p-5 text-center shadow-lg border border-slate-100 flex flex-col items-center space-y-2.5">
              <div class="w-12 h-12 rounded-full bg-emerald-50 text-[#0b6637] flex items-center justify-center">
                <i data-lucide="credit-card" class="w-7 h-7"></i>
              </div>
              <h3 class="font-bold text-slate-800 text-xs sm:text-sm">Pembayaran Aman</h3>
            </div>

            <div class="bg-white rounded-2xl p-5 text-center shadow-lg border border-slate-100 flex flex-col items-center space-y-2.5">
              <div class="w-12 h-12 rounded-full bg-emerald-50 text-[#0b6637] flex items-center justify-center">
                <i data-lucide="truck" class="w-7 h-7"></i>
              </div>
              <h3 class="font-bold text-slate-800 text-xs sm:text-sm">Ambil di Lokasi</h3>
            </div>

          </div>
        </section>

        <!-- INFORMASI PUPUK (Matching 02_Pengunjung_Informasi_Pupuk.png) -->
        <section id="informasi-pupuk-section" class="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
          
          <div class="mb-8">
            <h2 class="text-2xl font-black text-slate-900">Informasi Pupuk</h2>
            <p class="text-xs sm:text-sm text-slate-500 mt-1">Kenali jenis pupuk dan manfaatnya untuk pertanian Anda.</p>
          </div>

          <!-- 4 CARDS: Urea, NPK, ZA, Organik -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            ${this.fertilizers.map(f => `
              <div class="mockup-card p-5 flex flex-col justify-between bg-white text-center">
                
                <div>
                  <!-- Bag Image -->
                  <div class="h-48 flex items-center justify-center p-3 bg-slate-50/70 rounded-xl mb-4 border border-slate-100">
                    <img src="${f.image}" alt="${f.name}" class="h-full object-contain filter drop-shadow-md">
                  </div>

                  <h3 class="font-extrabold text-slate-900 text-base mb-1">${f.name}</h3>
                  <p class="text-sm font-black text-[#0b6637]">${f.priceStr}</p>
                  <p class="text-xs text-slate-500 mt-0.5">Stok: ${f.stock.toLocaleString('id-ID')} sak</p>
                </div>

                <div class="mt-4 pt-3 border-t border-slate-100">
                  <button onclick="app.openDetailModal('${f.id}')" class="w-full py-2.5 bg-[#0b6637] hover:bg-[#08522b] text-white font-bold rounded-lg text-xs shadow-sm transition-all">
                    Lihat Detail
                  </button>
                </div>

              </div>
            `).join('')}
          </div>

        </section>

      </div>
    `;
  }

  // ==========================================
  // 2. HALAMAN LOGIN (Matching 03_Pengunjung_Login.png)
  // ==========================================
  renderLoginView() {
    return `
      <div class="auth-paddy-bg min-h-[calc(100vh-3.5rem)] flex items-center justify-center p-4">
        
        <div class="bg-white rounded-3xl p-8 sm:p-10 max-w-sm w-full shadow-2xl border border-slate-100 text-center space-y-6">
          
          <div class="flex flex-col items-center space-y-1">
            <img src="assets/logo.svg" alt="TANI PUPUK" class="h-10 w-auto mb-1">
            <h2 class="text-lg font-black text-slate-800">Masuk ke Akun Anda</h2>
          </div>

          <form onsubmit="event.preventDefault(); app.setPortal('petani');" class="space-y-3.5 text-xs text-left">
            
            <div class="relative">
              <i data-lucide="user" class="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400"></i>
              <input type="text" value="7201010101010001" placeholder="Username / NIK" required class="w-full pl-10 pr-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#0b6637]">
            </div>

            <div class="relative">
              <i data-lucide="lock" class="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400"></i>
              <input type="password" value="secret123" placeholder="Password" required class="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#0b6637]">
              <i data-lucide="eye" class="w-4 h-4 absolute right-3.5 top-3.5 text-slate-400 cursor-pointer"></i>
            </div>

            <button type="submit" class="w-full py-3 bg-[#0b6637] hover:bg-[#08522b] text-white font-extrabold rounded-xl text-xs shadow-md transition-all">
              Login
            </button>
          </form>

          <p class="text-xs text-slate-600">
            Belum punya akun? <a href="javascript:void(0)" onclick="app.setPortal('register')" class="text-[#0b6637] font-bold hover:underline">Daftar di sini</a>
          </p>

          <!-- Quick Demo Role Switches -->
          <div class="pt-3 border-t border-slate-100 flex justify-center space-x-2 text-[11px]">
            <button onclick="app.setPortal('petani')" class="px-2.5 py-1 bg-emerald-50 text-[#0b6637] rounded-md font-bold">Demo Petani</button>
            <button onclick="app.setPortal('admin')" class="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md font-bold">Demo Admin</button>
            <button onclick="app.setPortal('kios')" class="px-2.5 py-1 bg-amber-50 text-amber-800 rounded-md font-bold">Demo Kios</button>
          </div>

        </div>

      </div>
    `;
  }

  // ==========================================
  // 3. HALAMAN REGISTRASI (Matching 04_Pengunjung_Registrasi.png)
  // ==========================================
  renderRegisterView() {
    return `
      <div class="auth-paddy-bg min-h-[calc(100vh-3.5rem)] flex items-center justify-center p-4">
        
        <div class="bg-white rounded-3xl p-8 sm:p-10 max-w-sm w-full shadow-2xl border border-slate-100 text-center space-y-6">
          
          <div class="flex flex-col items-center space-y-1">
            <img src="assets/logo.svg" alt="TANI PUPUK" class="h-10 w-auto mb-1">
            <h2 class="text-lg font-black text-slate-800">Daftar Akun</h2>
          </div>

          <form onsubmit="event.preventDefault(); app.setPortal('petani');" class="space-y-3 text-xs text-left">
            
            <div class="relative">
              <i data-lucide="user" class="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400"></i>
              <input type="text" placeholder="Nama Lengkap" value="Budi Santoso" required class="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#0b6637]">
            </div>

            <div class="relative">
              <i data-lucide="credit-card" class="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400"></i>
              <input type="text" placeholder="NIK" value="7201010101010001" required class="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#0b6637]">
            </div>

            <div class="relative">
              <i data-lucide="phone" class="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400"></i>
              <input type="text" placeholder="Nomor HP" value="0812-3456-7890" required class="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#0b6637]">
            </div>

            <div class="relative">
              <i data-lucide="map-pin" class="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400"></i>
              <input type="text" placeholder="Alamat" value="Desa Sejahtera, Kec. Tani Makmur" required class="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#0b6637]">
            </div>

            <button type="submit" class="w-full mt-2 py-3 bg-[#0b6637] hover:bg-[#08522b] text-white font-extrabold rounded-xl text-xs shadow-md transition-all">
              Daftar
            </button>
          </form>

          <p class="text-xs text-slate-600">
            Sudah punya akun? <a href="javascript:void(0)" onclick="app.setPortal('login')" class="text-[#0b6637] font-bold hover:underline">Login</a>
          </p>

        </div>

      </div>
    `;
  }

  // ==========================================
  // 4. HALAMAN PETANI (05, 06, 07, 08)
  // ==========================================
  renderPetaniView() {
    const farmer = FARMER_PROFILE_DATA;

    return `
      <div class="min-h-[calc(100vh-3.5rem)] flex flex-col md:flex-row bg-[#f8fafc]">
        
        <!-- SIDEBAR PETANI (Matching 05_Petani_Dashboard.png) -->
        <aside class="sidebar-green-theme w-full md:w-60 p-5 shrink-0 flex flex-col justify-between text-white">
          <div class="space-y-6">
            
            <!-- Logo -->
            <div class="px-2 py-1">
              <img src="assets/logo-white.svg" alt="TANI PUPUK" class="h-9 w-auto">
            </div>

            <!-- Nav Pills -->
            <nav class="space-y-1.5 text-xs">
              <button onclick="app.setPetaniMenu('dashboard')" class="sidebar-nav-pill ${this.petaniActiveMenu === 'dashboard' ? 'active' : ''}">
                <i data-lucide="layout-dashboard" class="w-4 h-4"></i>
                <span>Dashboard</span>
              </button>

              <button onclick="app.setPetaniMenu('profil')" class="sidebar-nav-pill ${this.petaniActiveMenu === 'profil' ? 'active' : ''}">
                <i data-lucide="user" class="w-4 h-4"></i>
                <span>Profil</span>
              </button>

              <button onclick="alert('Status Verifikasi: Data Anda telah terverifikasi resmi oleh penyuluh tani setempat.')" class="sidebar-nav-pill">
                <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                <span>Verifikasi</span>
              </button>

              <button onclick="app.setPetaniMenu('katalog')" class="sidebar-nav-pill ${this.petaniActiveMenu === 'katalog' ? 'active' : ''}">
                <i data-lucide="book-open" class="w-4 h-4"></i>
                <span>Katalog Pupuk</span>
              </button>

              <button onclick="app.setPetaniMenu('pesanan')" class="sidebar-nav-pill ${this.petaniActiveMenu === 'pesanan' ? 'active' : ''}">
                <i data-lucide="package" class="w-4 h-4"></i>
                <span>Pesanan</span>
              </button>

              <button onclick="alert('Menu Pembayaran: Anda dapat membayar lewat transfer bank atau langsung tunai saat ambil di Kios.')" class="sidebar-nav-pill">
                <i data-lucide="credit-card" class="w-4 h-4"></i>
                <span>Pembayaran</span>
              </button>

              <button onclick="app.setPetaniMenu('pesanan')" class="sidebar-nav-pill">
                <i data-lucide="history" class="w-4 h-4"></i>
                <span>Riwayat Transaksi</span>
              </button>

              <button onclick="app.setPortal('pengunjung')" class="sidebar-nav-pill text-rose-300 hover:text-white">
                <i data-lucide="log-out" class="w-4 h-4"></i>
                <span>Logout</span>
              </button>
            </nav>

          </div>
        </aside>

        <!-- MAIN PETANI CONTENT -->
        <main class="flex-1 p-5 sm:p-8 space-y-6">
          
          <!-- Top Right Farmer Profile Header (From 05 Mockup) -->
          <div class="flex items-center justify-between">
            <h1 class="text-xl font-black text-slate-900 capitalize">
              ${this.petaniActiveMenu === 'dashboard' ? 'Portal Petani' :
                this.petaniActiveMenu === 'profil' ? 'Profil Petani' :
                this.petaniActiveMenu === 'katalog' ? 'Katalog Pupuk' : 'Pesanan Saya'}
            </h1>
            
            <div class="flex items-center space-x-2.5 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-xs">
              <img src="assets/farmer-avatar.svg" class="w-7 h-7 rounded-full">
              <div class="text-left">
                <p class="text-xs font-bold text-slate-900 leading-tight">${farmer.name}</p>
                <p class="text-[10px] text-slate-500">${farmer.role}</p>
              </div>
              <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-slate-400"></i>
            </div>
          </div>

          <!-- Dynamic Petani Screens -->
          ${this.petaniActiveMenu === 'dashboard' ? this.renderPetaniDashboardSubscreen() :
            this.petaniActiveMenu === 'profil' ? this.renderPetaniProfilSubscreen() :
            this.petaniActiveMenu === 'katalog' ? this.renderPetaniKatalogSubscreen() :
            this.renderPetaniPesananSubscreen()}

        </main>

      </div>
    `;
  }

  // 05. Petani Dashboard Subscreen
  renderPetaniDashboardSubscreen() {
    const farmer = FARMER_PROFILE_DATA;

    return `
      <div class="space-y-6">
        
        <!-- DASHBOARD BANNER (Matching 05_Petani_Dashboard.png) -->
        <div class="petani-banner-bg rounded-2xl p-6 sm:p-8 text-white relative shadow-md flex items-center justify-between">
          <div class="relative z-10 max-w-md space-y-2">
            <h2 class="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              Selamat Datang,<br>${farmer.name}!
            </h2>
            <p class="text-xs sm:text-sm text-emerald-100 font-semibold flex items-center space-x-1">
              <span>Data Anda sudah terverifikasi</span>
              <span class="text-emerald-300 font-bold">✓</span>
            </p>
          </div>

          <!-- Farmer photo on right (from mockup) -->
          <div class="hidden sm:block absolute right-4 bottom-0 h-44 w-auto">
            <img src="assets/from_design/hero_beranda_reference.png" class="h-full object-cover rounded-xl opacity-90">
          </div>
        </div>

        <!-- 3 STATS CARDS (Matching 05_Petani_Dashboard.png) -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          <div class="mockup-card p-4 flex items-center space-x-4 bg-white">
            <div class="w-11 h-11 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <i data-lucide="check-circle" class="w-6 h-6"></i>
            </div>
            <div>
              <p class="text-[11px] font-bold text-slate-500">Alokasi Tersedia</p>
              <p class="text-lg font-black text-slate-900">${farmer.availableAllocationSacks} Sak</p>
            </div>
          </div>

          <div class="mockup-card p-4 flex items-center space-x-4 bg-white">
            <div class="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <i data-lucide="shopping-bag" class="w-6 h-6"></i>
            </div>
            <div>
              <p class="text-[11px] font-bold text-slate-500">Pesanan Aktif</p>
              <p class="text-lg font-black text-slate-900">${farmer.activeOrdersCount} Pesanan</p>
            </div>
          </div>

          <div class="mockup-card p-4 flex items-center space-x-4 bg-white">
            <div class="w-11 h-11 rounded-xl bg-emerald-50 text-[#0b6637] flex items-center justify-center">
              <i data-lucide="repeat" class="w-6 h-6"></i>
            </div>
            <div>
              <p class="text-[11px] font-bold text-slate-500">Transaksi</p>
              <p class="text-lg font-black text-slate-900">${farmer.totalTransactionsCount} Kali</p>
            </div>
          </div>

        </div>

        <!-- PUPUK TERSEDIA SECTION (Matching 05_Petani_Dashboard.png) -->
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-extrabold text-slate-900">Pupuk Tersedia</h3>
            <button onclick="app.setPetaniMenu('katalog')" class="text-xs font-bold text-[#0b6637] hover:underline flex items-center space-x-1">
              <span>Lihat Semua</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>

          <!-- 4 Cards -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            ${this.fertilizers.map(f => `
              <div class="mockup-card p-4 bg-white text-center flex flex-col justify-between">
                <div>
                  <div class="h-32 flex items-center justify-center p-2 bg-slate-50 rounded-lg mb-2">
                    <img src="${f.image}" class="h-full object-contain">
                  </div>
                  <h4 class="font-bold text-slate-900 text-xs sm:text-sm">${f.name}</h4>
                  <p class="text-xs font-extrabold text-[#0b6637] mt-0.5">${f.priceStr}</p>
                </div>
                <button onclick="app.handleOrderNow('${f.id}')" class="mt-3 w-full py-2 bg-[#0b6637] hover:bg-[#08522b] text-white font-bold rounded-lg text-xs transition-all">
                  Pesan
                </button>
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    `;
  }

  // 06. Petani Profil Subscreen
  renderPetaniProfilSubscreen() {
    const farmer = FARMER_PROFILE_DATA;

    return `
      <div class="mockup-card p-6 sm:p-8 bg-white max-w-2xl space-y-6">
        <h2 class="text-lg font-black text-slate-900">Profil Petani</h2>

        <div class="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-8">
          
          <div class="w-28 h-28 rounded-full bg-sky-100 flex items-center justify-center overflow-hidden border-2 border-emerald-300 shrink-0">
            <img src="assets/farmer-avatar.svg" class="w-24 h-24 object-contain">
          </div>

          <div class="flex-1 space-y-3 text-xs w-full">
            <div class="grid grid-cols-3 gap-2">
              <span class="text-slate-500 font-semibold">Nama Lengkap</span>
              <span class="col-span-2 font-bold text-slate-900">: ${farmer.name}</span>
            </div>

            <div class="grid grid-cols-3 gap-2">
              <span class="text-slate-500 font-semibold">NIK</span>
              <span class="col-span-2 font-bold text-slate-900">: ${farmer.nik}</span>
            </div>

            <div class="grid grid-cols-3 gap-2">
              <span class="text-slate-500 font-semibold">Alamat</span>
              <span class="col-span-2 font-bold text-slate-900">: ${farmer.address}</span>
            </div>

            <div class="grid grid-cols-3 gap-2">
              <span class="text-slate-500 font-semibold">Kelompok Tani</span>
              <span class="col-span-2 font-bold text-slate-900">: ${farmer.gapoktan}</span>
            </div>

            <div class="grid grid-cols-3 gap-2 items-center">
              <span class="text-slate-500 font-semibold">Status</span>
              <div class="col-span-2">
                <span class="pill-status-success">Aktif</span>
              </div>
            </div>

            <div class="pt-4 flex justify-end">
              <button onclick="alert('Fitur Ubah Profil: Anda dapat mengubah nomor telepon atau alamat pengantaran.')" class="px-5 py-2 border border-[#0b6637] text-[#0b6637] hover:bg-emerald-50 font-bold rounded-lg text-xs transition-all">
                Ubah Profil
              </button>
            </div>
          </div>

        </div>
      </div>
    `;
  }

  // 07. Petani Katalog Subscreen
  renderPetaniKatalogSubscreen() {
    return `
      <div class="space-y-6">
        <div>
          <h2 class="text-xl font-black text-slate-900">Katalog Pupuk</h2>
          <p class="text-xs text-slate-500">Pilih pupuk sesuai kebutuhan pertanian Anda.</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          ${this.fertilizers.map(f => `
            <div class="mockup-card p-4 bg-white text-center flex flex-col justify-between">
              <div>
                <div class="h-36 flex items-center justify-center p-2 bg-slate-50 rounded-xl mb-3">
                  <img src="${f.image}" class="h-full object-contain">
                </div>
                <h4 class="font-bold text-slate-900 text-sm">${f.name}</h4>
                <p class="text-xs font-black text-[#0b6637] mt-0.5">${f.priceStr}</p>
                <p class="text-[11px] text-slate-400">Stok: ${f.stock}</p>
              </div>
              <button onclick="app.handleOrderNow('${f.id}')" class="mt-3 w-full py-2 bg-[#0b6637] hover:bg-[#08522b] text-white font-bold rounded-lg text-xs transition-all">
                Pesan
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // 08. Petani Pesanan Saya Subscreen
  renderPetaniPesananSubscreen() {
    return `
      <div class="mockup-card p-6 bg-white space-y-4">
        <h2 class="text-lg font-black text-slate-900">Pesanan Saya</h2>

        <div class="overflow-x-auto">
          <table class="w-full text-left mockup-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Tanggal</th>
                <th>Pupuk</th>
                <th>Jumlah</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${this.farmerOrders.map(o => `
                <tr>
                  <td class="font-bold text-slate-500">${o.no}</td>
                  <td>${o.date}</td>
                  <td class="font-bold text-slate-900">${o.fertilizer}</td>
                  <td>${o.qtyStr}</td>
                  <td>
                    <span class="${o.statusClass}">${o.status}</span>
                  </td>
                  <td>
                    <button onclick="app.openOrderDetailModal('${o.id}')" class="font-bold text-[#0b6637] hover:underline text-xs">
                      Detail
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ==========================================
  // 5. HALAMAN ADMIN (09, 10, 11, 12)
  // ==========================================
  renderAdminView() {
    const stats = ADMIN_STATS_DATA;

    return `
      <div class="min-h-[calc(100vh-3.5rem)] flex flex-col md:flex-row bg-[#f8fafc]">
        
        <!-- SIDEBAR ADMIN (Matching 09_Admin_Dashboard.png) -->
        <aside class="sidebar-green-theme w-full md:w-60 p-5 shrink-0 flex flex-col justify-between text-white">
          <div class="space-y-6">
            
            <div class="px-2 py-1">
              <img src="assets/logo-white.svg" alt="TANI PUPUK" class="h-9 w-auto">
            </div>

            <nav class="space-y-1.5 text-xs">
              <button onclick="app.setAdminMenu('dashboard')" class="sidebar-nav-pill ${this.adminActiveMenu === 'dashboard' ? 'active' : ''}">
                <i data-lucide="layout-dashboard" class="w-4 h-4"></i>
                <span>Dashboard</span>
              </button>

              <button onclick="app.setAdminMenu('petani')" class="sidebar-nav-pill ${this.adminActiveMenu === 'petani' ? 'active' : ''}">
                <i data-lucide="users" class="w-4 h-4"></i>
                <span>Data Petani</span>
              </button>

              <button onclick="app.setAdminMenu('pupuk')" class="sidebar-nav-pill ${this.adminActiveMenu === 'pupuk' ? 'active' : ''}">
                <i data-lucide="package" class="w-4 h-4"></i>
                <span>Data Pupuk</span>
              </button>

              <button onclick="app.setAdminMenu('pupuk')" class="sidebar-nav-pill">
                <i data-lucide="layers" class="w-4 h-4"></i>
                <span>Stok</span>
              </button>

              <button onclick="app.setAdminMenu('dashboard')" class="sidebar-nav-pill">
                <i data-lucide="receipt" class="w-4 h-4"></i>
                <span>Transaksi</span>
              </button>

              <button onclick="app.setAdminMenu('laporan')" class="sidebar-nav-pill ${this.adminActiveMenu === 'laporan' ? 'active' : ''}">
                <i data-lucide="bar-chart-2" class="w-4 h-4"></i>
                <span>Laporan</span>
              </button>

              <button onclick="alert('Pengaturan Sistem Distribusi & Hak Akses')" class="sidebar-nav-pill">
                <i data-lucide="settings" class="w-4 h-4"></i>
                <span>Pengaturan</span>
              </button>

              <button onclick="app.setPortal('pengunjung')" class="sidebar-nav-pill text-rose-300 hover:text-white">
                <i data-lucide="log-out" class="w-4 h-4"></i>
                <span>Logout</span>
              </button>
            </nav>

          </div>
        </aside>

        <!-- MAIN ADMIN CONTENT -->
        <main class="flex-1 p-5 sm:p-8 space-y-6">
          
          <!-- Top Right Admin Profile Header (From 09 Mockup) -->
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-xl font-black text-slate-900 capitalize">
                ${this.adminActiveMenu === 'dashboard' ? 'Dashboard Admin' :
                  this.adminActiveMenu === 'petani' ? 'Data Petani' :
                  this.adminActiveMenu === 'pupuk' ? 'Data Pupuk' : 'Laporan Penyaluran Pupuk'}
              </h1>
              <p class="text-xs text-slate-500">Kelola data dan pantau transaksi pupuk.</p>
            </div>
            
            <div class="flex items-center space-x-2.5 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-xs">
              <img src="assets/admin-avatar.svg" class="w-7 h-7 rounded-full">
              <div class="text-left">
                <p class="text-xs font-bold text-slate-900 leading-tight">Admin</p>
                <p class="text-[10px] text-slate-500">Administrator</p>
              </div>
              <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-slate-400"></i>
            </div>
          </div>

          <!-- Dynamic Admin Screens -->
          ${this.adminActiveMenu === 'dashboard' ? this.renderAdminDashboardSubscreen() :
            this.adminActiveMenu === 'petani' ? this.renderAdminPetaniSubscreen() :
            this.adminActiveMenu === 'pupuk' ? this.renderAdminPupukSubscreen() :
            this.renderAdminLaporanSubscreen()}

        </main>

      </div>
    `;
  }

  // 09. Admin Dashboard Subscreen
  renderAdminDashboardSubscreen() {
    const stats = ADMIN_STATS_DATA;

    return `
      <div class="space-y-6">
        
        <!-- 4 STATS CARDS WITH ICONS (Matching 09_Admin_Dashboard.png) -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          <!-- 1. Petani Terdaftar -->
          <div class="mockup-card p-4 bg-white flex items-center space-x-3">
            <div class="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <i data-lucide="users" class="w-5 h-5"></i>
            </div>
            <div>
              <p class="text-xl font-black text-slate-900">${stats.registeredFarmers}</p>
              <p class="text-[11px] font-semibold text-slate-500">Petani Terdaftar</p>
            </div>
          </div>

          <!-- 2. Pesanan Masuk -->
          <div class="mockup-card p-4 bg-white flex items-center space-x-3">
            <div class="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <i data-lucide="shopping-cart" class="w-5 h-5"></i>
            </div>
            <div>
              <p class="text-xl font-black text-slate-900">${stats.incomingOrders}</p>
              <p class="text-[11px] font-semibold text-slate-500">Pesanan Masuk</p>
            </div>
          </div>

          <!-- 3. Transaksi Selesai -->
          <div class="mockup-card p-4 bg-white flex items-center space-x-3">
            <div class="w-10 h-10 rounded-xl bg-emerald-50 text-[#0b6637] flex items-center justify-center">
              <i data-lucide="check-circle" class="w-5 h-5"></i>
            </div>
            <div>
              <p class="text-xl font-black text-slate-900">${stats.completedTransactions}</p>
              <p class="text-[11px] font-semibold text-slate-500">Transaksi Selesai</p>
            </div>
          </div>

          <!-- 4. Sak Disalurkan -->
          <div class="mockup-card p-4 bg-white flex items-center space-x-3">
            <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <i data-lucide="package" class="w-5 h-5"></i>
            </div>
            <div>
              <p class="text-xl font-black text-slate-900">${stats.sacksDistributed}</p>
              <p class="text-[11px] font-semibold text-slate-500">Sak Disalurkan</p>
            </div>
          </div>

        </div>

        <!-- TABEL PESANAN TERBARU (Matching 09_Admin_Dashboard.png) -->
        <div class="mockup-card p-6 bg-white space-y-4">
          <h2 class="text-base font-black text-slate-900">Pesanan Terbaru</h2>

          <div class="overflow-x-auto">
            <table class="w-full text-left mockup-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama Petani</th>
                  <th>Pupuk</th>
                  <th>Jumlah</th>
                  <th>Status</th>
                  <th>Tanggal</th>
                </tr>
              </thead>
              <tbody>
                ${this.adminOrders.map(o => `
                  <tr>
                    <td class="font-bold text-slate-500">${o.no}</td>
                    <td class="font-bold text-slate-900">${o.farmerName}</td>
                    <td>${o.fertilizer}</td>
                    <td>${o.qty}</td>
                    <td>
                      <span class="${o.statusClass}">${o.status}</span>
                    </td>
                    <td class="text-slate-500">${o.date}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  }

  // 10. Admin Data Petani Subscreen
  renderAdminPetaniSubscreen() {
    return `
      <div class="mockup-card p-6 bg-white space-y-4">
        
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="relative flex-1 max-w-sm">
            <i data-lucide="search" class="w-4 h-4 absolute left-3.5 top-3 text-slate-400"></i>
            <input type="text" placeholder="Cari nama atau NIK..." class="w-full pl-10 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b6637]">
          </div>

          <button onclick="alert('Form Tambah Petani')" class="px-4 py-2 bg-[#0b6637] hover:bg-[#08522b] text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-sm">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i>
            <span>Tambah Data</span>
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left mockup-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama</th>
                <th>NIK</th>
                <th>Kelompok</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${this.adminFarmers.map(p => `
                <tr>
                  <td class="font-bold text-slate-500">${p.no}</td>
                  <td class="font-bold text-slate-900">${p.name}</td>
                  <td class="font-mono text-slate-600">${p.nik}</td>
                  <td>${p.group}</td>
                  <td>
                    <span class="pill-status-success">${p.status}</span>
                  </td>
                  <td>
                    <div class="flex items-center space-x-2">
                      <button class="p-1 text-sky-600 hover:bg-sky-50 rounded">
                        <i data-lucide="edit-3" class="w-4 h-4"></i>
                      </button>
                      <button class="p-1 text-rose-600 hover:bg-rose-50 rounded">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <!-- Pagination (From Mockup 10) -->
        <div class="flex justify-center items-center space-x-1.5 pt-2 text-xs">
          <button class="px-2.5 py-1 text-slate-400 hover:text-slate-600">&lt;</button>
          <button class="px-2.5 py-1 bg-[#0b6637] text-white font-bold rounded-md">1</button>
          <button class="px-2.5 py-1 text-slate-600 hover:bg-slate-100 rounded-md">2</button>
          <button class="px-2.5 py-1 text-slate-600 hover:text-slate-800">&gt;</button>
        </div>

      </div>
    `;
  }

  // 11. Admin Data Pupuk Subscreen
  renderAdminPupukSubscreen() {
    return `
      <div class="mockup-card p-6 bg-white space-y-4">
        
        <div class="flex justify-between items-center">
          <h2 class="text-base font-black text-slate-900">Data Pupuk</h2>
          <button onclick="alert('Form Tambah Pupuk')" class="px-4 py-2 bg-[#0b6637] hover:bg-[#08522b] text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-sm">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i>
            <span>Tambah Pupuk</span>
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left mockup-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Jenis Pupuk</th>
                <th>Harga</th>
                <th>Stok</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${this.fertilizers.map((f, i) => `
                <tr>
                  <td class="font-bold text-slate-500">${i + 1}</td>
                  <td class="font-bold text-slate-900">${f.name}</td>
                  <td class="font-semibold text-[#0b6637]">${f.priceStr}</td>
                  <td>${f.stock.toLocaleString('id-ID')}</td>
                  <td>
                    <div class="flex items-center space-x-2">
                      <button class="p-1 text-sky-600 hover:bg-sky-50 rounded">
                        <i data-lucide="edit-3" class="w-4 h-4"></i>
                      </button>
                      <button class="p-1 text-rose-600 hover:bg-rose-50 rounded">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

      </div>
    `;
  }

  // 12. Admin Laporan Subscreen
  renderAdminLaporanSubscreen() {
    return `
      <div class="space-y-6">
        
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center space-x-2">
            <span class="text-xs font-bold text-slate-600">Periode:</span>
            <select class="text-xs font-bold bg-white border border-slate-200 rounded-xl px-3 py-1.5 focus:outline-none">
              <option>Oktober 2026</option>
              <option>November 2026</option>
            </select>
          </div>

          <button onclick="window.print()" class="px-4 py-2 bg-[#0b6637] hover:bg-[#08522b] text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-sm">
            <i data-lucide="printer" class="w-3.5 h-3.5"></i>
            <span>Cetak Laporan</span>
          </button>
        </div>

        <!-- 2 Metric Cards (From Mockup 12) -->
        <div class="grid grid-cols-2 gap-4">
          <div class="mockup-card p-4 bg-white flex items-center space-x-3">
            <div class="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <i data-lucide="trending-up" class="w-5 h-5"></i>
            </div>
            <div>
              <p class="text-[11px] font-bold text-slate-500">Total Transaksi</p>
              <p class="text-xl font-black text-slate-900">38</p>
            </div>
          </div>

          <div class="mockup-card p-4 bg-white flex items-center space-x-3">
            <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <i data-lucide="package" class="w-5 h-5"></i>
            </div>
            <div>
              <p class="text-[11px] font-bold text-slate-500">Total Sak</p>
              <p class="text-xl font-black text-slate-900">68</p>
            </div>
          </div>
        </div>

        <!-- Bar Chart Visual (Matching Mockup 12) -->
        <div class="mockup-card p-6 bg-white space-y-4">
          <h3 class="text-sm font-black text-slate-900">Grafik Penyaluran Pupuk</h3>

          <!-- Legend -->
          <div class="flex items-center space-x-4 text-xs font-bold">
            <div class="flex items-center space-x-1.5"><span class="w-3 h-3 bg-sky-500 rounded-xs"></span><span>Urea</span></div>
            <div class="flex items-center space-x-1.5"><span class="w-3 h-3 bg-emerald-500 rounded-xs"></span><span>NPK</span></div>
            <div class="flex items-center space-x-1.5"><span class="w-3 h-3 bg-teal-500 rounded-xs"></span><span>ZA</span></div>
            <div class="flex items-center space-x-1.5"><span class="w-3 h-3 bg-amber-500 rounded-xs"></span><span>Organik</span></div>
          </div>

          <!-- Bar Visual -->
          <div class="h-44 pt-6 flex items-end justify-between px-6 border-b border-slate-200">
            <!-- Week 1 -->
            <div class="flex items-end space-x-1.5">
              <div class="w-7 bg-sky-500 rounded-t-sm" style="height: 60px;"></div>
              <div class="w-7 bg-sky-600 rounded-t-sm" style="height: 120px;"></div>
            </div>
            <!-- Week 2 -->
            <div class="flex items-end space-x-1.5">
              <div class="w-7 bg-amber-500 rounded-t-sm" style="height: 95px;"></div>
              <div class="w-7 bg-amber-400 rounded-t-sm" style="height: 80px;"></div>
            </div>
            <!-- Week 3 -->
            <div class="flex items-end space-x-1.5">
              <div class="w-7 bg-indigo-500 rounded-t-sm" style="height: 50px;"></div>
              <div class="w-7 bg-emerald-500 rounded-t-sm" style="height: 70px;"></div>
            </div>
            <!-- Week 4 -->
            <div class="flex items-end space-x-1.5">
              <div class="w-7 bg-pink-500 rounded-t-sm" style="height: 65px;"></div>
              <div class="w-7 bg-teal-500 rounded-t-sm" style="height: 85px;"></div>
            </div>
            <!-- Week 5 -->
            <div class="flex items-end space-x-1.5">
              <div class="w-7 bg-emerald-400 rounded-t-sm" style="height: 75px;"></div>
              <div class="w-7 bg-amber-500 rounded-t-sm" style="height: 110px;"></div>
            </div>
          </div>
        </div>

      </div>
    `;
  }

  // ==========================================
  // 6. HALAMAN PETUGAS KIOS (13, 14, 15)
  // ==========================================
  renderKiosView() {
    return `
      <div class="min-h-[calc(100vh-3.5rem)] flex flex-col md:flex-row bg-[#f8fafc]">
        
        <!-- SIDEBAR KIOS (Matching 13, 14 Mockups) -->
        <aside class="sidebar-green-theme w-full md:w-60 p-5 shrink-0 flex flex-col justify-between text-white">
          <div class="space-y-6">
            
            <div class="px-2 py-1">
              <img src="assets/logo-kios.svg" alt="Petugas Kios" class="h-9 w-auto">
            </div>

            <nav class="space-y-1.5 text-xs">
              <button onclick="app.setKiosMenu('scan')" class="sidebar-nav-pill ${this.kiosActiveMenu === 'scan' ? 'active' : ''}">
                <i data-lucide="camera" class="w-4 h-4"></i>
                <span>Scan QR</span>
              </button>

              <button onclick="app.setKiosMenu('validasi')" class="sidebar-nav-pill ${this.kiosActiveMenu === 'validasi' ? 'active' : ''}">
                <i data-lucide="check-square" class="w-4 h-4"></i>
                <span>Validasi</span>
              </button>

              <button onclick="app.setPortal('pengunjung')" class="sidebar-nav-pill text-rose-300 hover:text-white">
                <i data-lucide="log-out" class="w-4 h-4"></i>
                <span>Logout</span>
              </button>
            </nav>

          </div>
        </aside>

        <!-- MAIN KIOS CONTENT -->
        <main class="flex-1 p-5 sm:p-8">
          ${this.kiosActiveMenu === 'scan' ? this.renderKiosScanSubscreen() :
            this.kiosActiveMenu === 'validasi' ? this.renderKiosValidasiSubscreen() :
            this.renderKiosSuccessSubscreen()}
        </main>

      </div>
    `;
  }

  // 13. Petugas Kios - Scan QR
  renderKiosScanSubscreen() {
    return `
      <div class="space-y-6">
        <div>
          <h2 class="text-xl font-black text-slate-900">Scan QR Transaksi</h2>
          <p class="text-xs text-slate-500">Arahkan kamera ke kode QR pada bukti pembelian petani.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-3xl">
          
          <!-- Viewfinder Camera Frame (From Mockup 13) -->
          <div class="mockup-card p-12 bg-white flex flex-col items-center justify-center space-y-4 border-2 border-dashed border-slate-300 cursor-pointer hover:border-[#0b6637] transition-colors"
               onclick="app.setKiosMenu('validasi')">
            <div class="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-700">
              <i data-lucide="camera" class="w-10 h-10"></i>
            </div>
            <p class="text-xs font-bold text-[#0b6637]">Klik untuk Simulasi Scan QR</p>
          </div>

          <!-- QR Voucher Slip (From Mockup 13) -->
          <div class="mockup-card p-6 bg-white text-center space-y-4 shadow-md border border-slate-200">
            <div class="flex items-center justify-center space-x-1.5">
              <img src="assets/logo.svg" class="h-6 w-auto">
            </div>
            
            <div class="p-4 bg-slate-50 rounded-xl inline-block border border-slate-200">
              <img src="assets/from_design/petugas_kios_qr_reference.png" class="w-36 h-36 object-contain mx-auto">
            </div>

            <p class="text-[11px] text-slate-500">Voucher Pengambilan Pupuk #ORD-2026-001</p>
          </div>

        </div>
      </div>
    `;
  }

  // 14. Petugas Kios - Validasi Transaksi
  renderKiosValidasiSubscreen() {
    return `
      <div class="mockup-card p-8 bg-white max-w-lg space-y-6 text-center">
        <h2 class="text-lg font-black text-slate-900 text-left">Hasil Validasi</h2>

        <!-- Green Checkmark Circle -->
        <div class="flex flex-col items-center space-y-2">
          <div class="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg">
            <i data-lucide="check" class="w-8 h-8"></i>
          </div>
          <h3 class="text-base font-extrabold text-slate-900">Transaksi Dinyatakan Valid</h3>
        </div>

        <!-- Detail Table (From Mockup 14) -->
        <div class="space-y-2.5 text-xs text-left bg-slate-50 p-5 rounded-2xl border border-slate-100">
          <div class="grid grid-cols-3">
            <span class="text-slate-500 font-semibold">Nama Petani</span>
            <span class="col-span-2 font-bold text-slate-900">: Budi Santoso</span>
          </div>
          <div class="grid grid-cols-3">
            <span class="text-slate-500 font-semibold">Pupuk</span>
            <span class="col-span-2 font-bold text-slate-900">: Urea</span>
          </div>
          <div class="grid grid-cols-3">
            <span class="text-slate-500 font-semibold">Jumlah</span>
            <span class="col-span-2 font-bold text-slate-900">: 2 Sak</span>
          </div>
          <div class="grid grid-cols-3">
            <span class="text-slate-500 font-semibold">Total</span>
            <span class="col-span-2 font-bold text-[#0b6637] text-sm">: Rp180.000</span>
          </div>
        </div>

        <button onclick="app.setKiosMenu('selesai')" class="w-full py-3 bg-[#0b6637] hover:bg-[#08522b] text-white font-extrabold rounded-xl text-xs shadow-md transition-all">
          Konfirmasi Pengambilan
        </button>
      </div>
    `;
  }

  // 15. Petugas Kios - Konfirmasi Pengambilan
  renderKiosSuccessSubscreen() {
    return `
      <div class="mockup-card p-8 bg-white max-w-xl space-y-6 text-center shadow-lg">
        
        <div class="flex flex-col items-center space-y-3">
          <div class="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg">
            <i data-lucide="check" class="w-9 h-9"></i>
          </div>

          <h2 class="text-xl font-black text-slate-900">Pengambilan Pupuk Berhasil</h2>
          <p class="text-xs text-slate-500">Terima kasih telah menggunakan layanan TANI PUPUK</p>
        </div>

        <!-- Sack visual on right -->
        <div class="flex items-center justify-center space-x-4 py-2">
          <img src="assets/urea-bag.svg" class="h-28 object-contain">
          <img src="assets/npk-bag.svg" class="h-28 object-contain">
        </div>

        <button onclick="app.setPortal('petani')" class="px-8 py-3 bg-[#0b6637] hover:bg-[#08522b] text-white font-extrabold rounded-xl text-xs shadow-md transition-all">
          Kembali ke Dashboard
        </button>

      </div>
    `;
  }

  // ==========================================
  // MODALS: DETAIL, PESAN CEPAT, & 15 DESAIN REFERENSI GALLERY
  // ==========================================
  openDetailModal(fertilizerId) {
    const f = this.fertilizers.find(item => item.id === fertilizerId);
    if (!f) return;

    const modal = document.getElementById('global-modal');
    const content = document.getElementById('global-modal-content');
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="p-6 space-y-5 max-w-lg w-full text-left">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 class="text-base font-black text-slate-900">${f.fullName}</h3>
          <button onclick="app.closeModal()" class="text-slate-400 hover:text-slate-600 p-1">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <div class="flex items-center space-x-4">
          <div class="w-32 h-36 bg-slate-50 rounded-xl p-2 flex items-center justify-center border border-slate-100 shrink-0">
            <img src="${f.image}" class="h-full object-contain">
          </div>
          <div class="space-y-1.5 text-xs">
            <p><span class="text-slate-500 font-semibold">Harga:</span> <strong class="text-[#0b6637] text-sm">${f.priceStr}</strong></p>
            <p><span class="text-slate-500 font-semibold">Stok:</span> <strong>${f.stock} sak</strong></p>
            <p><span class="text-slate-500 font-semibold">Kemasan:</span> <strong>${f.weight}</strong></p>
            <p><span class="text-slate-500 font-semibold">Kandungan:</span> <strong>${f.composition}</strong></p>
          </div>
        </div>

        <div class="bg-slate-50 p-4 rounded-xl text-xs space-y-2 border border-slate-100">
          <p class="font-bold text-slate-900">Manfaat Utama:</p>
          <p class="text-slate-600 leading-relaxed">${f.benefits}</p>
          <p class="font-bold text-slate-900 pt-1">Anjuran Dosis:</p>
          <p class="text-slate-600 leading-relaxed">${f.dosage}</p>
        </div>

        <div class="flex justify-end space-x-2 pt-2">
          <button onclick="app.closeModal()" class="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Tutup</button>
          <button onclick="app.closeModal(); app.handleOrderNow('${f.id}')" class="px-5 py-2 bg-[#0b6637] hover:bg-[#08522b] text-white text-xs font-bold rounded-lg shadow-sm">Pesan Sekarang</button>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  handleOrderNow(fertilizerId) {
    const f = this.fertilizers.find(item => item.id === fertilizerId);
    if (!f) return;

    if (confirm(`Pesan 1 karung ${f.name} seharga ${f.priceStr}?`)) {
      const newOrder = {
        no: this.farmerOrders.length + 1,
        id: `ORD-2026-${Math.floor(100 + Math.random() * 900)}`,
        date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '-'),
        fertilizer: f.name,
        qty: 1,
        qtyStr: '1 Sak',
        total: f.price,
        status: 'Menunggu',
        statusClass: 'pill-status-warning'
      };

      this.farmerOrders.unshift(newOrder);
      alert(`Pesanan ${f.name} berhasil dibuat! Silakan cek di tab Pesanan.`);
      this.setPortal('petani');
      this.setPetaniMenu('pesanan');
    }
  }

  openOrderDetailModal(orderId) {
    const o = this.farmerOrders.find(item => item.id === orderId);
    if (!o) return;

    const modal = document.getElementById('global-modal');
    const content = document.getElementById('global-modal-content');
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="p-6 space-y-5 max-w-sm w-full text-center">
        <div class="flex justify-between items-center border-b border-slate-100 pb-3">
          <h3 class="text-base font-black text-slate-900">Bukti Transaksi #${o.id}</h3>
          <button onclick="app.closeModal()" class="text-slate-400 hover:text-slate-600"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>

        <div class="p-3 bg-slate-50 rounded-xl inline-block border border-slate-200">
          <img src="assets/from_design/petugas_kios_qr_reference.png" class="w-40 h-40 object-contain mx-auto">
        </div>

        <div class="text-xs text-left bg-slate-50 p-4 rounded-xl space-y-1.5 border border-slate-100">
          <div class="flex justify-between"><span class="text-slate-500">Petani:</span><strong>Budi Santoso</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Pupuk:</span><strong>${o.fertilizer} (${o.qtyStr})</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Total:</span><strong class="text-[#0b6637]">Rp ${o.total.toLocaleString('id-ID')}</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Status:</span><span class="${o.statusClass}">${o.status}</span></div>
        </div>

        <p class="text-[11px] text-slate-500">Tunjukkan kode QR ini ke Petugas Kios saat pengambilan pupuk.</p>

        <button onclick="app.closeModal(); app.setPortal('kios'); app.setKiosMenu('validasi');" class="w-full py-2.5 bg-[#0b6637] hover:bg-[#08522b] text-white text-xs font-bold rounded-xl">
          Simulasikan Tebus di Petugas Kios
        </button>
      </div>
    `;

    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  // 15-Page Reference Gallery Modal
  openDesignGalleryModal() {
    const modal = document.getElementById('global-modal');
    const content = document.getElementById('global-modal-content');
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="p-6 space-y-6 max-w-4xl w-full max-h-[85vh] overflow-y-auto">
        
        <div class="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h2 class="text-lg font-black text-slate-900">15 Desain Referensi dari Pengguna</h2>
            <p class="text-xs text-slate-500">Berikut adalah 15 halaman desain yang diekstrak langsung dari berkas ZIP Anda.</p>
          </div>
          <button onclick="app.closeModal()" class="text-slate-400 hover:text-slate-600 p-1">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          ${DESIGN_MOCKUPS.map(d => `
            <div class="border border-slate-200 rounded-xl p-2 bg-slate-50 hover:bg-white transition-all text-center group cursor-pointer"
                 onclick="window.open('design_reference/${d.file}', '_blank')">
              <div class="h-28 overflow-hidden rounded-lg bg-slate-200 flex items-center justify-center mb-2">
                <img src="design_reference/${d.file}" alt="${d.title}" class="h-full w-full object-cover group-hover:scale-105 transition-transform">
              </div>
              <p class="text-[10px] font-bold text-slate-800 line-clamp-1">${d.title}</p>
              <span class="text-[9px] text-[#0b6637] font-semibold">${d.section}</span>
            </div>
          `).join('')}
        </div>

        <div class="pt-3 border-t border-slate-200 text-center">
          <p class="text-xs text-slate-500">Seluruh 15 halaman telah diterapkan ke dalam aplikasi live ini.</p>
        </div>

      </div>
    `;

    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  closeModal() {
    const modal = document.getElementById('global-modal');
    if (modal) modal.classList.add('hidden');
  }
}

// Start App
window.addEventListener('DOMContentLoaded', () => {
  window.app = new TaniPupukApp();
});