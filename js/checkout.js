/* CHECKOUT & ORDERS */
function renderCheckout(){
  const checkoutOrder = document.getElementById('checkoutOrder');
  if(!checkoutOrder) return;
  
  const total=cart.reduce((sum,item)=>sum+(item.price*item.quantity),0);
  const itemsHtml=cart.map(item=>`<li><span class="item-name">${escapeHtml(item.name)} <b style="color:var(--muted)">(x${item.quantity})</b></span><span class="item-price">Rp ${(item.price*item.quantity).toLocaleString()}</span></li>`).join("");
  const recipientName=currentUser ? currentUser.user : "";
  
  checkoutOrder.innerHTML=`
    <div class="checkout-header">
      <h3>Ringkasan Pesanan</h3>
      <p style="color:var(--muted);font-size:14px;margin-top:6px">Periksa detail pengiriman sebelum membuat pesanan.</p>
    </div>

    <div class="checkout-card">
      <h4>🚚 Informasi Pengiriman</h4>
      <div class="checkout-fields">
        <div class="form-group">
          <label for="recipientName">Nama penerima *</label>
          <input id="recipientName" maxlength="80" autocomplete="name" value="${escapeHtml(recipientName)}" placeholder="Nama lengkap penerima">
        </div>
        <div class="form-group">
          <label for="recipientPhone">Nomor WhatsApp/telepon *</label>
          <input id="recipientPhone" type="tel" maxlength="20" autocomplete="tel" placeholder="Contoh: 081234567890">
        </div>
        <div class="form-group">
          <label for="recipientAddress">Alamat lengkap *</label>
          <textarea id="recipientAddress" maxlength="300" autocomplete="street-address" placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan"></textarea>
        </div>
        <div class="form-group">
          <label for="orderNotes">Catatan untuk penjual</label>
          <textarea id="orderNotes" maxlength="250" placeholder="Patokan rumah atau instruksi pengantaran (opsional)"></textarea>
        </div>
      </div>
      <p class="checkout-hint">Admin akan menggunakan nomor telepon ini jika perlu mengonfirmasi pesanan atau alamat.</p>
    </div>

    <div class="checkout-card">
      <h4>Detail Pesanan</h4>
      <ul class="item-list">
        ${itemsHtml}
        <li style="border-top:2px solid var(--primary-2);padding-top:12px;margin-top:12px">
          <span class="item-name" style="font-weight:900;color:var(--primary-2)">Total Pembayaran</span>
          <span class="item-price" style="font-size:16px">Rp ${total.toLocaleString()}</span>
        </li>
      </ul>
      <p class="checkout-hint">Ongkir akan dikonfirmasi admin sebelum pesanan dikirim.</p>
    </div>

    <div class="payment-section">
      <h4 style="margin-bottom:8px;color:var(--primary-2)">Metode Pembayaran</h4>
      <div class="qris-display">
        <b style="font-size:16px;color:var(--primary-2)">📱 Pembayaran QRIS</b>
        <div class="qris-demo-note">Pembayaran hanya melalui QRIS. Setelah pesanan dibuat, hubungi toko untuk pembayaran. Admin akan memperbarui status konfirmasinya.</div>
      </div>
    </div>

    <div class="checkout-card">
      <h4>Setelah pesanan dibuat</h4>
      <p class="checkout-hint">Pesanan akan masuk ke dashboard admin. Status pengiriman dapat dipantau di menu Pesanan Saya setelah admin memperbaruinya.</p>
    </div>

    <button class="confirm-btn" onclick="finalizeCheckout()">✓ Buat Pesanan</button>
    <button class="clear-btn" style="width:100%;margin-top:8px;padding:14px;" onclick="showCart()">← Kembali ke Keranjang</button>
  `;
}
function finalizeCheckout(){
  const recipientName=document.getElementById("recipientName").value.trim();
  const recipientPhone=document.getElementById("recipientPhone").value.trim();
  const recipientAddress=document.getElementById("recipientAddress").value.trim();
  const orderNotes=document.getElementById("orderNotes").value.trim();
  const phoneDigits=recipientPhone.replace(/\D/g,"");
  if(!recipientName || !recipientPhone || !recipientAddress){
    showToast("Lengkapi nama, nomor telepon, dan alamat pengiriman");
    return;
  }
  if(phoneDigits.length<9 || phoneDigits.length>15){
    showToast("Periksa kembali nomor telepon penerima");
    document.getElementById("recipientPhone").focus();
    return;
  }
  if(recipientAddress.length<8){
    showToast("Masukkan alamat pengiriman yang lebih lengkap");
    document.getElementById("recipientAddress").focus();
    return;
  }
  if(cart.length===0 || cart.some(item=>{
    const product=getAllProducts().find(candidate=>candidate.name===item.name && candidate.price===item.price);
    return !product || product.stock<item.quantity;
  })){
    showToast("Stok berubah atau produk tidak tersedia. Periksa kembali keranjang.");
    showCart();
    return;
  }
  const total=cart.reduce((sum,item)=>sum+(item.price*item.quantity),0);
  const items=JSON.parse(JSON.stringify(cart));
  const orderId="ORD-"+Date.now()+"-"+Math.random().toString(36).slice(2,7).toUpperCase();
  const order={
    id:orderId,
    items:items,
    total:total,
    statusIndex:0,
    orderStage:"new",
    date:new Date().toISOString(),
    paymentMethod:"qris",
    paymentLabel:"QRIS",
    paymentStatus:"Menunggu konfirmasi admin",
    customerKey:getCustomerKey(),
    customerName:recipientName,
    customerEmail:currentUser ? currentUser.mail : "",
    customerPhone:recipientPhone,
    customerAddress:recipientAddress,
    notes:orderNotes,
    adminSeen:false
  };
  items.forEach(item=>{
    const product=getAllProducts().find(candidate=>candidate.name===item.name && candidate.price===item.price);
    product.stock-=item.quantity;
  });
  orders.unshift(order);
  cart=[];
  saveData();
  updateCartCount();
  renderCart();
  window.location.href="orders.html?created="+encodeURIComponent(orderId);
}
function setCustomerOrderView(view){
  if(view!=="current" && view!=="history") return;
  currentCustomerOrderView=view;
  const isCurrent=view==="current";
  const currentTab=document.getElementById("currentOrdersTab");
  const historyTab=document.getElementById("orderHistoryTab");
  if(currentTab){
    currentTab.classList.toggle("active",isCurrent);
    currentTab.setAttribute("aria-selected",String(isCurrent));
  }
  if(historyTab){
    historyTab.classList.toggle("active",!isCurrent);
    historyTab.setAttribute("aria-selected",String(!isCurrent));
  }
  renderOrders();
}
function renderOrders(){
  const orderList = document.getElementById('orderList');
  if(!orderList) return;
  const customerOrders=getCustomerOrders();
  if(customerOrders.length===0){
    orderList.innerHTML=`<div class="empty-state">Belum ada pesanan.</div>`;
    return;
  }
  const visibleOrders=customerOrders.filter(order=>isOrderCompleted(order)===(currentCustomerOrderView==="history"));
  if(visibleOrders.length===0){
    orderList.innerHTML=`<div class="empty-state">${currentCustomerOrderView==="history"?"Belum ada riwayat pesanan selesai.":"Tidak ada pesanan yang sedang diproses."}</div>`;
    return;
  }
  orderList.innerHTML="";
  visibleOrders.forEach(order=>{
    const orderStage=getOrderStage(order);
    const statusIndex=orderStage==="completed"
      ? statusSteps.length-1
      : Math.max(0,Math.min(statusSteps.length-1,Number(order.statusIndex)||0));
    const status=orderStage==="new"?"Pesanan Baru":statusSteps[statusIndex];
    const customerStatusSteps=orderStage==="new"
      ? ["Pesanan Baru",...statusSteps.slice(1)]
      : statusSteps;
    const items=order.items.map(item=>`<li>${escapeHtml(item.name)} (x${item.quantity}) - Rp ${(item.price*item.quantity).toLocaleString()}</li>`).join("");
    const orderDate=new Date(order.date);
    const dateLabel=Number.isNaN(orderDate.getTime()) ? escapeHtml(order.date) : orderDate.toLocaleString("id-ID");
    
    let paymentDisplay="";
    if(order.paymentMethod==="qris"){
      if(order.paymentStatus==="Pembayaran dikonfirmasi"){
        paymentDisplay=`<div class="payment-success-notice" role="status">✅ Pembayaran berhasil dikonfirmasi admin.</div>`;
      }else{
        const message=encodeURIComponent("Halo, saya ingin konfirmasi pembayaran QRIS untuk pesanan "+order.id+".");
        paymentDisplay=`<div class="qris-box"><b>📱 Pembayaran QRIS</b><p style="color:var(--muted);font-size:13px;margin-top:4px">QRIS belum terhubung ke payment gateway. Hubungi toko untuk pembayaran; konfirmasi admin akan tampil di sini.</p><a class="qris-contact" href="https://wa.me/6285895810391?text=${message}" target="_blank" rel="noopener noreferrer">Hubungi toko via WhatsApp</a></div>`;
      }
    }else{
      paymentDisplay=`<div class="qris-box"><b>Pembayaran lama</b><p style="color:var(--muted);font-size:13px;margin-top:4px">Pesanan ini dibuat sebelum QRIS menjadi satu-satunya metode pembayaran.</p></div>`;
    }

    const paymentLabel=order.paymentMethod==="qris"?"QRIS":"Metode lama";
    const paymentStatus=order.paymentMethod==="qris" ? order.paymentStatus||"Menunggu konfirmasi admin" : "Tidak dapat diproses kembali";
    orderList.innerHTML += `<article class="order-card">
      <h3>${escapeHtml(order.id)}</h3>
      <p style="color:var(--muted);font-size:14px;margin-top:5px">Tanggal: ${dateLabel}</p>
      <p style="margin-top:8px">Status: <b style="color:var(--primary-2)">${status}</b></p>
      <div class="order-payment">📱 Pembayaran: ${escapeHtml(paymentLabel)} · ${escapeHtml(paymentStatus)}</div>
      <p class="checkout-hint">Penerima: ${escapeHtml(order.customerName||"")} · ${escapeHtml(order.customerPhone||"")}<br>Alamat: ${escapeHtml(order.customerAddress||"")}</p>
      ${paymentDisplay}
      <div class="order-status">
        ${customerStatusSteps.map((step,idx)=>`<div class="status-step">
          <div class="status-circle ${idx<=statusIndex?'active':''}">${idx+1}</div>
          <div class="status-label">${step}</div>
        </div>`).join('')}
      </div>
      <p><b>Total: Rp ${Number(order.total).toLocaleString()}</b></p>
      <ul style="margin:12px 0 0 20px;line-height:1.7;color:var(--muted)">${items}</ul>
    </article>`;
  });
}
