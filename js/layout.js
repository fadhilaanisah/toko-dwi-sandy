document.body.insertAdjacentHTML("afterbegin", `
<div id="sidebar" class="sidebar customer-chrome">
  <div class="sidebar-header">
    <span>🛍️ Toko Dwi Sandy</span>
    <button type="button" onclick="closeSidebar()" aria-label="Tutup menu">✕</button>
  </div>
  <div class="sidebar-menu">
    <a href="index.html">🏠 Beranda</a>
    <a href="products.html#categories">📦 Kategori Produk</a>
    <button type="button" onclick="document.getElementById('searchInput').focus();closeSidebar()">🔍 Pencarian</button>
    <a href="cart.html">🛒 Keranjang</a>
    <a href="orders.html">🚚 Pesanan</a>
    <button type="button" onclick="toggleDarkMode();closeSidebar()">🌙 Tema</button>
    <button id="sidebarLoginBtn" type="button" onclick="openLogin();closeSidebar()">👤 Login</button>
  </div>
</div>
<div id="overlay" class="overlay customer-chrome" onclick="closeSidebar()"></div>
<nav>
  <div class="nav-left">
    <button type="button" class="logo-badge customer-chrome" onclick="openSidebar()" aria-label="Buka menu">☰</button>
    <a href="index.html">Toko Dwi Sandy</a>
  </div>
  <form id="searchForm" class="nav-search customer-chrome">
    <input id="searchInput" type="search" placeholder="Cari beras, gula, minyak, snack..." aria-label="Cari produk">
    <button type="submit" class="search-icon" aria-label="Cari">🔍</button>
  </form>
  <div class="nav-right">
    <a class="nav-btn customer-chrome" href="index.html">Beranda</a>
    <a class="nav-btn customer-chrome" href="products.html#categories">Produk</a>
    <a class="nav-btn customer-chrome" href="orders.html">Pesanan</a>
    <a class="nav-btn customer-chrome" href="cart.html">🛒 <span id="cartCount" class="cart-badge">0</span></a>
    <button id="loginBtn" class="nav-btn customer-chrome" type="button" onclick="openLogin()">Login</button>
    <button id="adminOrdersButton" class="theme-btn admin-chrome admin-notifications" type="button" onclick="switchAdminTab('orders')" title="Pesanan baru" aria-label="Buka pesanan admin" hidden>
      🔔<span id="adminOrderBadge" class="notification-badge hidden">0</span>
    </button>
    <div id="userMenuBtn" class="user-menu customer-chrome hidden">
      <button type="button" class="user-avatar" onclick="toggleUserDropdown()" id="userAvatar" aria-label="Profil customer">U</button>
      <div class="user-dropdown" id="userDropdown">
        <div class="user-dropdown-header">
          <p id="dropdownUsername">User</p>
          <span id="dropdownEmail">user@email.com</span>
        </div>
        <div class="user-dropdown-menu">
          <a class="user-dropdown-item" href="orders.html">📋 Pesanan Saya</a>
          <button class="user-dropdown-item" type="button" onclick="toggleDarkMode();closeUserDropdown()">🌙 Tema</button>
          <button class="user-dropdown-item user-dropdown-logout" type="button" onclick="logoutCustomer()">🚪 Logout</button>
        </div>
      </div>
    </div>
    <button id="themeBtn" class="theme-btn customer-chrome" type="button" onclick="toggleDarkMode()" title="Tema" aria-label="Ganti tema">🌙</button>
    <button id="adminThemeBtn" class="theme-btn admin-chrome" type="button" onclick="toggleDarkMode()" title="Tema" aria-label="Ganti tema" hidden>🌙</button>
    <div id="adminMenuBtn" class="user-menu admin-chrome" hidden>
      <button type="button" class="user-avatar" id="adminAvatar" onclick="toggleAdminDropdown()" aria-label="Profil admin" aria-expanded="false">A</button>
      <div class="user-dropdown" id="adminDropdown">
        <div class="user-dropdown-header"><p>Admin</p><span>Administrator</span></div>
        <div class="user-dropdown-menu">
          <button class="user-dropdown-item user-dropdown-logout" type="button" onclick="logoutAdmin()">🚪 Logout Admin</button>
        </div>
      </div>
    </div>
  </div>
</nav>
<div id="loginModal" class="login-modal">
  <div class="login-box">
    <div class="login-left">
      <h2>Belanja lebih mudah</h2>
      <p>Masuk untuk pengalaman belanja yang lebih cepat, rapi, dan nyaman.</p>
    </div>
    <div class="login-right">
      <button type="button" class="close" onclick="closeLogin()" aria-label="Tutup login">✕</button>
      <h2 id="formTitle">Login</h2>
      <div id="authMode" class="auth-tabs">
        <button class="auth-tab-btn active" type="button" onclick="setAuthMode('customer')">Customer</button>
        <button class="auth-tab-btn" type="button" onclick="setAuthMode('admin')">Admin</button>
      </div>
      <div id="customerAuth">
        <input id="email" type="email" placeholder="Email">
        <input id="password" type="password" placeholder="Password">
        <input id="username" class="hidden" placeholder="Username">
        <button type="button" onclick="submitAuth('customer')">Masuk</button>
        <p class="auth-switch"><span id="switchText">Belum punya akun?</span> <button type="button" onclick="toggleAuth()" id="switchBtn">Daftar</button></p>
      </div>
      <div id="adminAuth" class="hidden">
        <input id="adminEmail" type="email" placeholder="Email Admin">
        <input id="adminPassword" type="password" placeholder="Password Admin">
        <button type="button" onclick="submitAuth('admin')">Login Admin</button>
        <p class="admin-demo-hint">Demo: admin.demo@example.com / DemoAdmin123!</p>
      </div>
    </div>
  </div>
</div>
<div id="detailModal" class="detail-modal">
  <div class="detail-box">
    <button type="button" class="detail-close" onclick="closeDetail()" aria-label="Tutup detail">✕</button>
    <div class="detail-header"><h2>Detail Produk</h2></div>
    <img id="detailImg" class="detail-img" alt="">
    <h2 id="detailName"></h2>
    <p id="detailPrice" class="detail-price"></p>
    <div class="detail-info">
      <p><b>Kategori:</b> <span id="detailCategory"></span></p>
      <p><b>Deskripsi:</b><br><span id="detailDescription"></span></p>
      <p><b>Ketersediaan:</b> <span id="detailStock" class="detail-stock"></span></p>
    </div>
    <div class="quantity-control">
      <button type="button" class="quantity-btn" onclick="detailQuantity--; if(detailQuantity<1) detailQuantity=1; updateDetailQuantityDisplay()">−</button>
      <span class="quantity-display" id="detailQtyDisplay">1</span>
      <button type="button" class="quantity-btn" onclick="detailQuantity++; updateDetailQuantityDisplay()">+</button>
    </div>
    <button type="button" class="detail-add" onclick="addFromDetail()">Tambahkan ke Keranjang</button>
  </div>
</div>
`);

document.body.insertAdjacentHTML("beforeend", `
<button id="scrollTopBtn" class="scroll-top customer-chrome" type="button" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Kembali ke atas">↑</button>
<div id="notif" class="notif hidden" role="status" aria-live="polite"></div>
`);
