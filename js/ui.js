/* DARK MODE */
function applyTheme(){
  const isDark = localStorage.getItem("darkMode") === "true";
  if(isDark){
    document.body.classList.add("dark");
  }else{
    document.body.classList.remove("dark");
  }
  const icon = isDark ? "☀️" : "🌙";
  const modeLabel = isDark ? "Light mode" : "Dark mode";
  [document.getElementById('themeBtn'), document.getElementById('adminThemeBtn')].forEach(button=>{
    if(button){
      button.innerText=icon;
      button.title=modeLabel;
      button.setAttribute("aria-label", "Activate " + modeLabel);
    }
  });
}
function toggleDarkMode(){
  const isDark = !document.body.classList.contains("dark");
  localStorage.setItem("darkMode", isDark);
  applyTheme();
  showToast(isDark ? "🌙 Night mode aktif" : "☀️ Light mode aktif");
}

/* SIDEBAR */
function openSidebar(){
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  if(sidebar) sidebar.classList.add("show");
  if(overlay) overlay.classList.add("show");
}
function closeSidebar(){
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  if(sidebar) sidebar.classList.remove("show");
  if(overlay) overlay.classList.remove("show");
}

/* LOGIN */
function hasActiveSession(){
  return isAdminLoggedIn || Boolean(currentUser);
}
function openLogin(){
  if(isAdminLoggedIn){
    showToast("Anda sudah login sebagai admin.");
    return;
  }
  const loginModal = document.getElementById('loginModal');
  if(loginModal) loginModal.classList.add("show");
}
function closeLogin(){
  const loginModal = document.getElementById('loginModal');
  if(loginModal) loginModal.classList.remove("show");
  currentAuthMode="customer";
  setAuthMode("customer");
}
function setAuthMode(mode){
  currentAuthMode=mode;
  document.querySelectorAll(".auth-tab-btn").forEach(btn=>btn.classList.remove("active"));
  document.querySelectorAll("#customerAuth,#adminAuth").forEach(el=>el.classList.add("hidden"));
  
  const formTitle = document.getElementById('formTitle');
  const customerAuth = document.getElementById('customerAuth');
  const adminAuth = document.getElementById('adminAuth');
  
  if(mode==="customer"){
    document.querySelectorAll(".auth-tab-btn")[0].classList.add("active");
    if(customerAuth) customerAuth.classList.remove("hidden");
    if(formTitle) formTitle.innerText=isLogin?"Login Pelanggan":"Daftar Akun";
  }else{
    document.querySelectorAll(".auth-tab-btn")[1].classList.add("active");
    if(adminAuth) adminAuth.classList.remove("hidden");
    if(formTitle) formTitle.innerText="Login Admin";
  }
}
function toggleAuth(){
  if(currentAuthMode==="customer"){
    isLogin=!isLogin;
    const formTitle = document.getElementById('formTitle');
    const switchBtn = document.getElementById('switchBtn');
    const switchText = document.getElementById('switchText');
    const username = document.getElementById('username');
    
    if(formTitle) formTitle.innerText=isLogin?"Login Pelanggan":"Daftar Akun";
    if(switchBtn) switchBtn.innerText=isLogin?"Daftar":"Login";
    if(switchText) switchText.innerText=isLogin?"Belum punya akun?":"Sudah punya akun?";
    if(username) username.classList.toggle("hidden");
  }
}
function submitAuth(type){
  if(type==="admin" && isAdminLoggedIn || type==="customer" && currentUser){
    closeLogin();
    showToast("Anda sudah login.");
    return;
  }
  if(type==="admin"){
    const adminEmail = document.getElementById('adminEmail');
    const adminPassword = document.getElementById('adminPassword');
    let adminMail=adminEmail?adminEmail.value.trim():"";
    let adminPass=adminPassword?adminPassword.value.trim():"";
    if(!adminMail||!adminPass){alert("Lengkapi data admin!");return;}
    if(adminMail==="admin.demo@example.com"&&adminPass==="DemoAdmin123!"){
      isAdminLoggedIn=true;
      sessionStorage.setItem("isAdminLoggedIn", "true");
      updateUserMenu();
      showToast("✅ Login admin berhasil!");
      closeLogin();
      if(document.body.dataset.page==="admin") showAdmin();
      else window.location.href="admin.html";
    }else{
      alert("Email atau password admin salah!");
    }
    if(adminEmail) adminEmail.value="";
    if(adminPassword) adminPassword.value="";
  }else{
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const username = document.getElementById('username');
    let mail=email?email.value.trim():"";
    let pass=password?password.value.trim():"";
    let user=username?username.value.trim():"";
    if(!mail||!pass||(!isLogin&&!user)){alert("Lengkapi data!");return;}
    if(isLogin){
      let found=users.find(u=>u.mail==mail&&u.pass==pass);
      if(found){
        currentUser={mail:found.mail,user:found.user};
        saveData();
        updateUserMenu();
        showToast("✅ Login berhasil, halo "+found.user);
        closeLogin();
        if(document.body.dataset.page==="admin") window.location.href="index.html";
      }else{
        alert("Email / password salah");
      }
    }else{
      let exist=users.find(u=>u.mail==mail);
      if(exist){alert("Email sudah terdaftar");return;}
      users.push({mail:mail,pass:pass,user:user});
      currentUser={mail:mail,user:user};
      saveData();
      updateUserMenu();
      showToast("✅ Daftar berhasil, selamat datang "+user);
      closeLogin();
      isLogin=true;
      if(document.body.dataset.page==="admin") window.location.href="index.html";
    }
    if(email) email.value="";
    if(password) password.value="";
    if(username) username.value="";
  }
}
function updateUserMenu(){
  const loginBtn = document.getElementById('loginBtn');
  const sidebarLoginBtn = document.getElementById('sidebarLoginBtn');
  const userMenuBtn = document.getElementById('userMenuBtn');
  const userAvatar = document.getElementById('userAvatar');
  const dropdownUsername = document.getElementById('dropdownUsername');
  const dropdownEmail = document.getElementById('dropdownEmail');
  const loggedIn = hasActiveSession();
  
  if(loginBtn) loginBtn.classList.toggle("hidden", loggedIn);
  if(sidebarLoginBtn) sidebarLoginBtn.classList.toggle("hidden", loggedIn);

  if(currentUser){
    if(userMenuBtn) userMenuBtn.classList.remove("hidden");
    let initial=currentUser.user.charAt(0).toUpperCase();
    if(userAvatar) userAvatar.innerText=initial;
    if(dropdownUsername) dropdownUsername.innerText=currentUser.user;
    if(dropdownEmail) dropdownEmail.innerText=currentUser.mail;
  }else{
    if(userMenuBtn) userMenuBtn.classList.add("hidden");
  }
}
function toggleUserDropdown(){
  const userDropdown = document.getElementById('userDropdown');
  if(userDropdown) userDropdown.classList.toggle("show");
}
function closeUserDropdown(){
  const userDropdown = document.getElementById('userDropdown');
  if(userDropdown) userDropdown.classList.remove("show");
}
function toggleAdminDropdown(){
  const adminDropdown = document.getElementById('adminDropdown');
  const adminAvatar = document.getElementById('adminAvatar');
  if(adminDropdown){
    const isOpen=adminDropdown.classList.toggle("show");
    if(adminAvatar) adminAvatar.setAttribute("aria-expanded", isOpen);
  }
}
function closeAdminDropdown(){
  const adminDropdown = document.getElementById('adminDropdown');
  const adminAvatar = document.getElementById('adminAvatar');
  if(adminDropdown) adminDropdown.classList.remove("show");
  if(adminAvatar) adminAvatar.setAttribute("aria-expanded", "false");
}
function logoutCustomer(){
  if(confirm("Logout dari akun "+currentUser.user+"?")){
    currentUser=null;
    saveData();
    updateUserMenu();
    closeUserDropdown();
    showToast("👋 Logout berhasil");
    showHome();
  }
}
function logoutAdmin(){
  if(confirm("Logout dari admin?")){
    isAdminLoggedIn=false;
    sessionStorage.removeItem("isAdminLoggedIn");
    updateUserMenu();
    window.location.href="index.html";
  }
}

/* PAGE NAVIGATION */
function setAdminMode(active){
  document.body.classList.toggle("admin-mode", active);
  document.querySelectorAll(".customer-chrome").forEach(element=>{
    element.hidden=active;
  });
  document.querySelectorAll(".admin-chrome").forEach(element=>{
    element.hidden=!active;
  });
  if(!active) closeAdminDropdown();
}
function showHome(){
  if(isAdminLoggedIn){
    showAdmin();
    return;
  }
  window.location.href="index.html";
}
function showCart(){
  if(isAdminLoggedIn){
    showAdmin();
    return;
  }
  window.location.href="cart.html";
}
function showCheckout(){
  if(isAdminLoggedIn){
    showAdmin();
    return;
  }
  window.location.href="checkout.html";
}
function showOrders(){
  if(isAdminLoggedIn){
    showAdmin();
    return;
  }
  window.location.href="orders.html";
}
function showAdmin(){
  closeSidebar();
  if(!isAdminLoggedIn){
    window.location.href="admin.html?login=1";
    return;
  }
  if(document.body.dataset.page!=="admin"){
    window.location.href="admin.html";
    return;
  }
  setAdminMode(true);
  const adminPage = document.getElementById('adminPage');
  if(adminPage) adminPage.classList.remove("hidden");
  const startTab=window.location.hash==="#orders"?"orders":"products";
  switchAdminTab(startTab);
}
function showKategori(){
  if(isAdminLoggedIn){
    showAdmin();
    return;
  }
  window.location.href="products.html#categories";
}
