/* ADMIN FUNCTIONS */
function renderAdminProducts(prods){
  const adminProductList = document.getElementById('adminProductList');
  if(!adminProductList) return;
  let html="";
  prods.forEach(p=>{
    html+=`<tr>
      <td><b>${p.name}</b></td>
      <td>${p.category}</td>
      <td>Rp ${p.price.toLocaleString()}</td>
      <td><input type="number" value="${p.stock}" onchange="updateProductStock('${p.name}','${p.category}',this.value)" style="width:70px;padding:6px;border-radius:8px;border:1px solid var(--border);background:var(--bg-soft);color:var(--text);outline:none" min="0"></td>
      <td>
        <button class="action-btn edit-btn" onclick="editProduct('${p.name}','${p.category}')">✏️ Edit</button>
        <button class="action-btn delete-btn" onclick="deleteProduct('${p.name}','${p.category}')">🗑️ Hapus</button>
      </td>
    </tr>`;
  });
  adminProductList.innerHTML=html||"<tr><td colspan='5' style='text-align:center;padding:20px;color:var(--muted)'>Tidak ada produk</td></tr>";
}
function renderAdminOrders(){
  const adminOrderList=document.getElementById("adminOrderList");
  if(!adminOrderList) return;
  updateAdminOrderBadge();
  updateAdminOrderStageCounts();
  if(orders.length===0){
    adminOrderList.innerHTML=`<div class="empty-state">Belum ada pesanan customer.</div>`;
    return;
  }
  const stageOrders=orders.filter(order=>getOrderStage(order)===currentAdminOrderStage);
  if(stageOrders.length===0){
    const emptyMessages={
      new:"Belum ada pesanan baru.",
      processing:"Belum ada pesanan yang sedang diproses.",
      completed:"Belum ada pesanan yang selesai."
    };
    adminOrderList.innerHTML=`<div class="empty-state">${emptyMessages[currentAdminOrderStage]}</div>`;
    return;
  }
  adminOrderList.innerHTML=[...stageOrders].sort((a,b)=>new Date(b.date).getTime()-new Date(a.date).getTime()).map(order=>{
    const orderStage=getOrderStage(order);
    const statusIndex=orderStage==="completed"
      ? statusSteps.length-1
      : Math.max(0,Math.min(statusSteps.length-1,Number(order.statusIndex)||0));
    const date=new Date(order.date);
    const dateLabel=Number.isNaN(date.getTime()) ? escapeHtml(order.date) : date.toLocaleString("id-ID");
    const items=order.items.map(item=>`<li>${escapeHtml(item.name)} × ${item.quantity} — Rp ${(item.price*item.quantity).toLocaleString()}</li>`).join("");
    const nextStatus=statusSteps[statusIndex+1];
    const paymentLabel=order.paymentMethod==="qris"?"QRIS":"Metode lama";
    const paymentStatus=order.paymentMethod==="qris" ? order.paymentStatus||"Menunggu konfirmasi admin" : "Tidak dapat diproses kembali";
    const paymentAction=order.paymentMethod==="qris" && paymentStatus!=="Pembayaran dikonfirmasi"
      ? `<button class="action-btn edit-btn" onclick="confirmOrderPayment('${escapeHtml(order.id)}')">Tandai QRIS dibayar</button>`
      : "";
    const mustConfirmPayment=order.paymentMethod==="qris" && paymentStatus!=="Pembayaran dikonfirmasi";
    const statusAction=mustConfirmPayment
      ? ""
      : orderStage==="new"
        ? `<button class="action-btn edit-btn" onclick="startProcessingOrder('${escapeHtml(order.id)}')">Mulai proses pesanan</button>`
        : orderStage==="processing" && nextStatus
          ? `<button class="action-btn edit-btn" onclick="advanceOrderStatus('${escapeHtml(order.id)}')">Ubah status: ${nextStatus}</button>`
          : "";
    const paymentHint=orderStage==="new" && mustConfirmPayment
      ? `<p class="admin-order-payment-hint">Konfirmasi pembayaran QRIS sebelum mulai memproses pesanan.</p>`
      : "";
    const stageLabel=orderStage==="new"?"Pesanan Baru":orderStage==="processing"?"Pesanan Diproses":"Pesanan Selesai";
    const customerName=order.customerName||"Belum tercatat";
    const customerPhone=order.customerPhone||"Belum tercatat";
    const customerEmail=order.customerEmail||"Pesanan tanpa login akun";
    const customerAddress=order.customerAddress||"Belum tercatat";
    const customerInfoMissing=!order.customerName||!order.customerPhone||!order.customerAddress;
    return `<article class="order-card admin-order-card">
      <div class="admin-order-top">
        <div><h3>${escapeHtml(order.id)}</h3><p class="admin-order-time">${dateLabel}</p></div>
        <span class="admin-order-status">${stageLabel}</span>
      </div>
      <section class="admin-order-customer-info" aria-label="Informasi customer">
        <h4>Informasi Customer</h4>
        <div class="admin-order-customer-grid">
          <div><strong>Nama</strong><span>${escapeHtml(customerName)}</span></div>
          <div><strong>Nomor telepon</strong><span>${escapeHtml(customerPhone)}</span></div>
          <div><strong>Email</strong><span>${escapeHtml(customerEmail)}</span></div>
          <div class="admin-order-address"><strong>Alamat pengiriman</strong><span>${escapeHtml(customerAddress)}</span></div>
          <div class="admin-order-notes"><strong>Catatan untuk penjual</strong><span>${escapeHtml(order.notes||"Tidak ada catatan")}</span></div>
        </div>
        ${customerInfoMissing?'<p class="admin-order-missing">Sebagian informasi tidak tersimpan pada data pesanan ini.</p>':""}
      </section>
      <div class="admin-order-details">
        <div><strong>Pembayaran</strong>${paymentLabel} · ${escapeHtml(paymentStatus)}</div>
        <div><strong>Ringkasan</strong>${order.items.length} jenis produk</div>
      </div>
      <ul class="admin-order-items">${items}</ul>
      <p class="admin-order-total">Total: Rp ${Number(order.total).toLocaleString()}</p>
      <div class="admin-order-actions">${paymentAction}${statusAction}</div>
      ${paymentHint}
    </article>`;
  }).join("");
}
function updateAdminOrderStageCounts(){
  const counts={new:0,processing:0,completed:0};
  orders.forEach(order=>counts[getOrderStage(order)]++);
  Object.keys(counts).forEach(stage=>{
    const count=document.getElementById(stage==="new"?"newOrdersCount":stage==="processing"?"processingOrdersCount":"completedOrdersCount");
    if(count) count.innerText=String(counts[stage]);
  });
}
function switchAdminOrderStage(stage){
  if(!["new","processing","completed"].includes(stage)) return;
  currentAdminOrderStage=stage;
  const buttons={
    new:document.getElementById("newOrdersTab"),
    processing:document.getElementById("processingOrdersTab"),
    completed:document.getElementById("completedOrdersTab")
  };
  Object.keys(buttons).forEach(key=>{
    const button=buttons[key];
    if(!button) return;
    const active=key===stage;
    button.classList.toggle("active",active);
    button.setAttribute("aria-selected",String(active));
  });
  renderAdminOrders();
}
function markOrdersSeen(){
  let changed=false;
  orders.forEach(order=>{
    if(!order.adminSeen){
      order.adminSeen=true;
      changed=true;
    }
  });
  if(changed) saveOrders();
}
function advanceOrderStatus(orderId){
  const order=orders.find(item=>item.id===orderId);
  if(!order || getOrderStage(order)!=="processing") return;
  if(order.paymentMethod==="qris" && order.paymentStatus!=="Pembayaran dikonfirmasi"){
    showToast("Konfirmasi pembayaran QRIS terlebih dahulu");
    return;
  }
  const statusIndex=Math.max(0,Number(order.statusIndex)||0);
  if(statusIndex>=statusSteps.length-1) return;
  order.statusIndex=statusIndex+1;
  const completed=order.statusIndex===statusSteps.length-1;
  if(completed) order.orderStage="completed";
  saveOrders();
  if(completed) switchAdminOrderStage("completed");
  else renderAdminOrders();
  renderOrders();
  showToast(completed?"Pesanan selesai":"Status pesanan diperbarui");
}
function startProcessingOrder(orderId){
  const order=orders.find(item=>item.id===orderId);
  if(!order || getOrderStage(order)!=="new") return;
  if(order.paymentMethod==="qris" && order.paymentStatus!=="Pembayaran dikonfirmasi"){
    showToast("Konfirmasi pembayaran QRIS terlebih dahulu");
    return;
  }
  order.orderStage="processing";
  saveOrders();
  switchAdminOrderStage("processing");
  renderOrders();
  showToast("Pesanan mulai diproses");
}
function confirmOrderPayment(orderId){
  const order=orders.find(item=>item.id===orderId);
  if(!order || order.paymentMethod!=="qris" || order.paymentStatus==="Pembayaran dikonfirmasi") return;
  order.paymentStatus="Pembayaran dikonfirmasi";
  order.paymentConfirmedAt=new Date().toISOString();
  saveOrders();
  renderAdminOrders();
  renderOrders();
  showToast("Pembayaran ditandai sudah diterima");
}
function filterAdminProducts(){
  const adminSearch = document.getElementById('adminSearch');
  let keyword=adminSearch?adminSearch.value.toLowerCase():"";
  let filtered=getAllProducts().filter(p=>p.name.toLowerCase().includes(keyword)||p.category.toLowerCase().includes(keyword));
  renderAdminProducts(filtered);
}
function updateProductStock(name,cat,newStock){
  let product=getProduct(name,cat);
  if(product){
    product.stock=parseInt(newStock)||0;
    saveData();
    showToast("✅ Stok "+name+" diperbarui");
    renderAdminProducts(getAllProducts());
  }
}
function editProduct(name,cat){
  let product=getProduct(name,cat);
  if(product){
    switchAdminTab("add");
    document.getElementById("newProductName").value=product.name;
    document.getElementById("newProductPrice").value=product.price;
    document.getElementById("newProductStock").value=product.stock;
    document.getElementById("newProductCategory").value=product.category;
    document.getElementById("newProductDesc").value=product.description;
    document.getElementById("newProductImg").value=product.img;
    
    let oldName=name;let oldCat=cat;
    let submitBtn=document.querySelector(".submit-btn");
    submitBtn.innerText="💾 Update Produk";
    submitBtn.onclick=function(){
      let updated={
        name:document.getElementById("newProductName").value,
        price:parseInt(document.getElementById("newProductPrice").value),
        stock:parseInt(document.getElementById("newProductStock").value),
        category:document.getElementById("newProductCategory").value,
        description:document.getElementById("newProductDesc").value,
        img:document.getElementById("newProductImg").value
      };
      let idx=products[oldCat].findIndex(p=>p.name===oldName);
      if(idx>-1){
        products[oldCat].splice(idx,1);
        if(!products[updated.category]) products[updated.category]=[];
        products[updated.category].push(updated);
        saveData();
        showToast("✅ Produk diupdate");
        resetProductForm();
        switchAdminTab("products");
      }
    };
  }
}
function deleteProduct(name,cat){
  if(confirm("Hapus produk "+name+"?")){
    let idx=products[cat].findIndex(p=>p.name===name);
    if(idx>-1){
      products[cat].splice(idx,1);
      saveData();
      showToast("🗑️ Produk dihapus");
      renderAdminProducts(getAllProducts());
      loadAll();
    }
  }
}
function addNewProduct(){
  let name=document.getElementById("newProductName").value.trim();
  let price=parseInt(document.getElementById("newProductPrice").value);
  let stock=parseInt(document.getElementById("newProductStock").value);
  let cat=document.getElementById("newProductCategory").value;
  let desc=document.getElementById("newProductDesc").value.trim();
  let img=document.getElementById("newProductImg").value.trim();
  
  if(!name||!price||!stock||!cat||!desc||!img){alert("Lengkapi semua data!");return;}
  
  let newProd={name:name,price:price,stock:stock,category:cat,description:desc,img:img};
  if(!products[cat]) products[cat]=[];
  products[cat].push(newProd);
  saveData();
  showToast("✅ Produk baru ditambahkan");
  resetProductForm();
  switchAdminTab("products");
  loadAll();
}
function resetProductForm(){
  document.getElementById("newProductName").value="";
  document.getElementById("newProductPrice").value="";
  document.getElementById("newProductStock").value="";
  document.getElementById("newProductCategory").value="";
  document.getElementById("newProductDesc").value="";
  document.getElementById("newProductImg").value="";
  let submitBtn=document.querySelector(".submit-btn");
  submitBtn.innerText="✓ Tambah Produk";
  submitBtn.onclick=function(){addNewProduct();};
}
function switchAdminTab(tab){
  document.querySelectorAll(".admin-section").forEach(s=>s.classList.remove("show"));
  document.querySelectorAll(".admin-tab").forEach(b=>b.classList.remove("active"));
  
  const productsTab = document.getElementById('productsTab');
  const addTab = document.getElementById('addTab');
  const ordersTab = document.getElementById('ordersTab');
  const title = document.getElementById('adminPageTitle');
  
  if(tab==="products"){
    if(productsTab) productsTab.classList.add("show");
    renderAdminProducts(getAllProducts());
    if(title) title.innerText="Kelola Produk";
  }else if(tab==="add"){
    if(addTab) addTab.classList.add("show");
    if(title) title.innerText="Tambah Produk";
  }else if(tab==="orders"){
    if(ordersTab) ordersTab.classList.add("show");
    markOrdersSeen();
    renderAdminOrders();
    if(title) title.innerText="Kelola Pesanan";
  }
  const activeTab = document.getElementById(tab==="products"?"productsTabButton":tab==="add"?"addTabButton":"ordersTabButton");
  if(activeTab) activeTab.classList.add("active");
}
