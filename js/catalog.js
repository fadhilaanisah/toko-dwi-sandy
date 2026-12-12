/* PRODUCT HELPERS */
function getAllProducts(){
  let arr=[];
  for(let k in products){
    products[k].forEach(p=>arr.push(p));
  }
  return arr;
}
function getProduct(name,category){
  return products[category]?.find(p=>p.name===name);
}
function card(p){
  let fav = favorites.includes(p.name) ? "active" : "";
  let badge = p.stock <= 10 ? `<div class="badge">Stok Terbatas</div>` : (Math.random()>0.75 ? `<div class="badge">Promo</div>` : "");
  return `<div class="product" onclick="showDetail('${p.name}','${p.category}')">
    ${badge}
    <div class="stock-pill">Stok ${p.stock}</div>
    <img src="${p.img}" alt="${p.name}">
    <h4>${p.name}</h4>
    <p class="price">Rp ${p.price.toLocaleString()}</p>
    <p class="meta">${p.category}</p>
    <div class="product-actions">
      <button class="add-btn" onclick="event.stopPropagation(); add('${p.name}',${p.price})">+ Keranjang</button>
      <button class="wish-btn ${fav}" onclick="event.stopPropagation(); toggleFavorite('${p.name}')">♥️</button>
    </div>
  </div>`;
}
function renderProducts(arr,targetId="productList"){
  const productList = document.getElementById(targetId);
  if(!productList) return;
  productList.innerHTML="";
  if(arr.length===0){
    productList.innerHTML=`<div class="empty-state">Produk tidak ditemukan.</div>`;
    return;
  }
  arr.forEach(p=>productList.innerHTML+=card(p));
}
function loadAll(){
  document.querySelectorAll(".cat,.sortbar button").forEach(c=>c.classList.remove("active"));
  const searchInput = document.getElementById('searchInput');
  if(searchInput) searchInput.value="";
  renderProducts(getAllProducts());
}
function showProduk(kat,el){
  if(document.body.dataset.page!=="products"){
    window.location.href="products.html#categories";
    return;
  }
  document.querySelectorAll(".cat").forEach(c=>c.classList.remove("active"));
  if(el) el.classList.add("active");
  renderProducts(products[kat]);
}
function searchProducts(event){
  event.preventDefault();
  const searchInput=document.getElementById("searchInput");
  const keyword=searchInput ? searchInput.value.trim() : "";
  if(document.body.dataset.page==="products"){
    searchItem();
    return;
  }
  const query=keyword ? "?q="+encodeURIComponent(keyword) : "";
  window.location.href="products.html"+query;
}
function searchItem(){
  if(document.body.dataset.page!=="products") return;
  const searchInput = document.getElementById('searchInput');
  let key=searchInput?searchInput.value.toLowerCase():"";
  let arr=getAllProducts().filter(p=>p.name.toLowerCase().includes(key)||p.category.toLowerCase().includes(key));
  renderProducts(arr);
}
function sortHarga(type,btn){
  let arr=getAllProducts();
  arr.sort((a,b)=>type=="asc"?a.price-b.price:b.price-a.price);
  renderProducts(arr);
  document.querySelectorAll(".sortbar button").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
}
function filterStock(btn){
  renderProducts(getAllProducts().filter(p=>p.stock>0));
  document.querySelectorAll(".sortbar button").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
}
function toggleFavorite(name){
  if(favorites.includes(name)){
    favorites=favorites.filter(f=>f!==name);
    showToast("🤍 Dihapus dari favorit");
  }else{
    favorites.push(name);
    showToast("❤️ Ditambahkan ke favorit");
  }
  saveData();
  if(document.body.dataset.page==="home") renderProducts(getAllProducts(),"homeProductList");
  else searchItem();
}
function showFavorites(){
  if(document.body.dataset.page!=="products"){
    window.location.href="products.html?favorites=1";
    return;
  }
  let arr=getAllProducts().filter(p=>favorites.includes(p.name));
  renderProducts(arr);
  showToast("❤️ Menampilkan produk favorit");
}

/* DETAIL PRODUK */
function showDetail(name,category){
  let product=getProduct(name,category);
  if(!product)return;
  currentProduct=product;
  detailQuantity=1;
  updateDetailQuantityDisplay();
  
  const detailName = document.getElementById('detailName');
  const detailPrice = document.getElementById('detailPrice');
  const detailImg = document.getElementById('detailImg');
  const detailCategory = document.getElementById('detailCategory');
  const detailDescription = document.getElementById('detailDescription');
  const detailStock = document.getElementById('detailStock');
  const detailModal = document.getElementById('detailModal');
  
  if(detailName) detailName.innerText=product.name;
  if(detailPrice) detailPrice.innerText="Rp "+product.price.toLocaleString();
  if(detailImg) detailImg.src=product.img;
  if(detailCategory) detailCategory.innerText=product.category;
  if(detailDescription) detailDescription.innerText=product.description;
  if(detailStock) detailStock.innerText=product.stock>0?`${product.stock} Tersedia`:"Stok Habis";
  if(detailModal) detailModal.classList.add("show");
}
function closeDetail(){
  const detailModal = document.getElementById('detailModal');
  if(detailModal) detailModal.classList.remove("show");
  currentProduct=null;
  detailQuantity=1;
}
function updateDetailQuantityDisplay(){
  const detailQtyDisplay = document.getElementById('detailQtyDisplay');
  if(detailQtyDisplay) detailQtyDisplay.innerText=detailQuantity;
}
function addFromDetail(){
  if(!currentProduct)return;
  if(detailQuantity<1)detailQuantity=1;
  for(let i=0;i<detailQuantity;i++){
    add(currentProduct.name,currentProduct.price);
  }
  closeDetail();
}
