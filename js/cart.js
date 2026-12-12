/* CART */
function add(name,price){
  let existing = cart.find(item => item.name === name && item.price === price);
  const product=getAllProducts().find(item=>item.name===name && item.price===price);
  if(product && (!product.stock || (existing && existing.quantity>=product.stock))){
    showToast("Stok produk tidak mencukupi");
    return;
  }
  if(existing){
    existing.quantity++;
  }else{
    cart.push({name, price, quantity:1});
  }
  saveData();
  updateCartCount();
  renderCart();
  showToast("✔ Produk ditambahkan");
}
function updateCartCount(){
  const cartCount = document.getElementById('cartCount');
  if(cartCount) cartCount.innerText = cart.reduce((sum,item)=>sum+item.quantity,0);
}
function renderCart(){
  const cartItems = document.getElementById('cartItems');
  const totalHarga = document.getElementById('totalHarga');
  const subtotalHarga = document.getElementById('subtotalHarga');
  
  if(!cartItems) return;
  cartItems.innerHTML="";
  let total=0;
  if(cart.length===0){
    cartItems.innerHTML=`<div class="empty-state">Keranjang masih kosong. Yuk mulai belanja.</div>`;
    if(totalHarga) totalHarga.innerText="0";
    if(subtotalHarga) subtotalHarga.innerText="0";
    return;
  }
  cart.forEach((item,index)=>{
    let itemTotal=item.price*item.quantity;
    total+=itemTotal;
    cartItems.innerHTML+=`<div class="cart-item">
      <div class="cart-item-info">
        <p>${escapeHtml(item.name)}</p>
        <p>Rp ${item.price.toLocaleString()} / item</p>
      </div>
      <div class="cart-item-quantity">
        <button class="quantity-btn" onclick="changeQuantity(${index},-1)">−</button>
        <span class="quantity-display">${item.quantity}</span>
        <button class="quantity-btn" onclick="changeQuantity(${index},1)">+</button>
      </div>
      <div class="cart-item-total">Rp ${itemTotal.toLocaleString()}</div>
      <button class="remove-btn" onclick="removeFromCart(${index})">Hapus</button>
    </div>`;
  });
  if(totalHarga) totalHarga.innerText=total.toLocaleString();
  if(subtotalHarga) subtotalHarga.innerText=total.toLocaleString();
}
function changeQuantity(index,change){
  if(index<0 || index>=cart.length)return;
  const product=getAllProducts().find(item=>item.name===cart[index].name && item.price===cart[index].price);
  if(change>0 && product && cart[index].quantity>=product.stock){
    showToast("Jumlah melebihi stok tersedia");
    return;
  }
  cart[index].quantity += change;
  if(cart[index].quantity<1)cart.splice(index,1);
  saveData();
  updateCartCount();
  renderCart();
}
function removeFromCart(index){
  cart.splice(index,1);
  saveData();
  updateCartCount();
  renderCart();
  showToast("🗑️ Produk dihapus");
}
function clearCart(){
  if(cart.length===0){
    showToast("Keranjang sudah kosong");
    return;
  }
  if(confirm("Kosongkan semua isi keranjang?")){
    cart=[];
    saveData();
    updateCartCount();
    renderCart();
    showToast("🗑️ Keranjang dikosongkan");
  }
}
function checkoutCart(){
  if(cart.length===0){
    showToast("Keranjang masih kosong");
    return;
  }
  if(cart.some(item=>{
    const product=getAllProducts().find(candidate=>candidate.name===item.name && candidate.price===item.price);
    return !product || product.stock<item.quantity;
  })){
    showToast("Stok berubah. Periksa kembali keranjang Anda.");
    renderCart();
    return;
  }
  showCheckout();
}
