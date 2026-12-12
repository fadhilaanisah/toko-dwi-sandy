/* SCROLL BUTTON */
window.addEventListener("scroll",()=>{
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if(!scrollTopBtn) return;
  if(window.scrollY>350)scrollTopBtn.classList.add("show");
  else scrollTopBtn.classList.remove("show");
});

/* CLOSE DROPDOWN ON OUTSIDE CLICK */
document.addEventListener("click",(e)=>{
  const userMenuBtn = document.getElementById('userMenuBtn');
  if(userMenuBtn && !userMenuBtn.contains(e.target)){
    closeUserDropdown();
  }
  const adminMenuBtn = document.getElementById('adminMenuBtn');
  if(adminMenuBtn && !adminMenuBtn.contains(e.target)){
    closeAdminDropdown();
  }
});

/* INIT */
localStorage.removeItem("isAdminLoggedIn");
if(localStorage.getItem("products")){
  products=JSON.parse(localStorage.getItem("products"));
}
document.addEventListener('DOMContentLoaded', function(){
  const page=document.body.dataset.page;
  const params=new URLSearchParams(window.location.search);
  if(params.get("admin")==="1"){
    window.location.replace("admin.html?login=1");
    return;
  }
  if(page!=="admin" && isAdminLoggedIn){
    window.location.replace("admin.html");
    return;
  }
  applyTheme();
  updateCartCount();
  updateUserMenu();
  updateAdminOrderBadge();
  setAdminMode(page==="admin" && isAdminLoggedIn);
  if(page==="home"){
    renderProducts(getAllProducts(),"homeProductList");
  }else if(page==="products"){
    const searchInput=document.getElementById("searchInput");
    const keyword=params.get("q")||"";
    if(searchInput) searchInput.value=keyword;
    if(params.get("favorites")==="1") showFavorites();
    else if(keyword) searchItem();
    else loadAll();
    if(window.location.hash==="#categories"){
      const categories=document.getElementById("categories");
      if(categories) categories.scrollIntoView();
    }
  }else if(page==="cart"){
    renderCart();
  }else if(page==="checkout"){
    if(cart.length===0){
      window.location.replace("cart.html");
      return;
    }
    renderCheckout();
  }else if(page==="orders"){
    renderOrders();
    const createdOrder=params.get("created");
    if(createdOrder) showToast("Pesanan "+createdOrder+" berhasil dibuat. Lanjutkan konfirmasi QRIS.");
  }else if(page==="admin"){
    if(isAdminLoggedIn) showAdmin();
    else{
      openLogin();
      setAuthMode("admin");
    }
  }
  const searchForm=document.getElementById("searchForm");
  if(searchForm && page==="products") searchForm.addEventListener("submit",searchProducts);
  const searchInput=document.getElementById("searchInput");
  if(searchInput && page==="products") searchInput.addEventListener("input",searchItem);
});
