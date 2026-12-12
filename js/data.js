/* DATA & CONSTANTS */
let products={
"Kebutuhan Harian":[
{name:"Beras",price:60000,img:"https://picsum.photos/400?1",category:"Kebutuhan Harian",description:"Beras berkualitas premium, putih bersih, cocok untuk nasi putih.",stock:50},
{name:"Gula",price:15000,img:"https://picsum.photos/400?2",category:"Kebutuhan Harian",description:"Gula pasir putih halus, kemasan 1kg.",stock:30},
{name:"Minyak",price:20000,img:"https://picsum.photos/400?3",category:"Kebutuhan Harian",description:"Minyak goreng murni, kemasan 1 liter.",stock:25},
{name:"Telur",price:27000,img:"https://picsum.photos/400?4",category:"Kebutuhan Harian",description:"Telur ayam segar, isi 10 butir.",stock:15},
{name:"Garam",price:5000,img:"https://picsum.photos/400?5",category:"Kebutuhan Harian",description:"Garam dapur putih halus, kemasan 250g.",stock:40}
],
"Makanan Ringan":[
{name:"Chitato",price:10000,img:"https://picsum.photos/400?6",category:"Makanan Ringan",description:"Snack keripik kentang dengan rasa barbeque.",stock:20},
{name:"Wafer",price:8000,img:"https://picsum.photos/400?7",category:"Makanan Ringan",description:"Wafer coklat lezat dengan filling kental.",stock:35},
{name:"Biskuit",price:12000,img:"https://picsum.photos/400?8",category:"Makanan Ringan",description:"Biskuit gandum untuk camilan sehat.",stock:28},
{name:"Permen",price:5000,img:"https://picsum.photos/400?9",category:"Makanan Ringan",description:"Permen keras berbagai rasa, isi 100g.",stock:50},
{name:"Coklat",price:15000,img:"https://picsum.photos/400?10",category:"Makanan Ringan",description:"Coklat premium isi kacang mete.",stock:18}
],
"Rumah Tangga":[
{name:"Sabun Cuci",price:12000,img:"https://picsum.photos/400?11",category:"Rumah Tangga",description:"Sabun cuci piring cair dengan busa banyak.",stock:22},
{name:"Sapu",price:25000,img:"https://picsum.photos/400?12",category:"Rumah Tangga",description:"Sapu ijuk kuat dan tahan lama.",stock:10},
{name:"Pel",price:30000,img:"https://picsum.photos/400?13",category:"Rumah Tangga",description:"Pel lantai dengan bulu halus dan kain sekali pakai.",stock:8},
{name:"Tissue",price:9000,img:"https://picsum.photos/400?14",category:"Rumah Tangga",description:"Tissue gulung lembut, isi 2 roll.",stock:45},
{name:"Sikat",price:7000,img:"https://picsum.photos/400?15",category:"Rumah Tangga",description:"Sikat pembersih dengan pegangan plastik.",stock:30}
],
"Perawatan":[
{name:"Shampoo",price:20000,img:"https://picsum.photos/400?16",category:"Perawatan",description:"Shampoo anti ketombe dengan aroma segar.",stock:15},
{name:"Sabun Mandi",price:8000,img:"https://picsum.photos/400?17",category:"Perawatan",description:"Sabun mandi batang dengan ekstrak buah.",stock:40},
{name:"Pasta Gigi",price:9000,img:"https://picsum.photos/400?18",category:"Perawatan",description:"Pasta gigi pencerah dengan fluoride.",stock:35},
{name:"Lotion",price:25000,img:"https://picsum.photos/400?19",category:"Perawatan",description:"Lotion tubuh pelembab untuk kulit kering.",stock:12},
{name:"Masker",price:15000,img:"https://picsum.photos/400?20",category:"Perawatan",description:"Masker wajah pemutih dengan beras dan madu.",stock:20}
],
"Lainnya":[
{name:"Pulsa",price:50000,img:"https://picsum.photos/400?21",category:"Lainnya",description:"Voucher pulsa digital untuk semua operator.",stock:100},
{name:"Gas",price:18000,img:"https://picsum.photos/400?22",category:"Lainnya",description:"Gas elpiji kemasan 3kg.",stock:5},
{name:"Air Galon",price:20000,img:"https://picsum.photos/400?23",category:"Lainnya",description:"Air mineral galon 19 liter.",stock:12},
{name:"Es Batu",price:5000,img:"https://picsum.photos/400?24",category:"Lainnya",description:"Es batu per kg, segar dari pabrik.",stock:25},
{name:"Korek",price:3000,img:"https://picsum.photos/400?25",category:"Lainnya",description:"Korek api dan korek gas praktis.",stock:60}
]
};

let guestCustomerId = localStorage.getItem("guestCustomerId");
if(!guestCustomerId){
  guestCustomerId="guest-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);
  localStorage.setItem("guestCustomerId",guestCustomerId);
}
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];
orders.forEach(order=>{
  if(!order.customerKey) order.customerKey="guest:"+guestCustomerId;
  if(typeof order.adminSeen!=="boolean") order.adminSeen=true;
});
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let users = JSON.parse(localStorage.getItem("users")) || [];
let detailQuantity = 1;
let currentProduct = null;
let currentAuthMode = "customer";
let isAdminLoggedIn = sessionStorage.getItem("isAdminLoggedIn") === "true";
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
let currentCustomerOrderView = "current";
let currentAdminOrderStage = "new";
let isLogin=true;

const statusSteps=["Pesanan Diproses","Pesanan Di-pickup","Pesanan Dalam Perjalanan","Pesanan Telah Diterima"];

function saveData(){
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.setItem("favorites", JSON.stringify(favorites));
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("products", JSON.stringify(products));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
  updateAdminOrderBadge();
}
function saveOrders(){
  localStorage.setItem("orders",JSON.stringify(orders));
  updateAdminOrderBadge();
}
function escapeHtml(value){
  return String(value==null?"":value).replace(/[&<>"']/g,char=>({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    "\"":"&quot;",
    "'":"&#39;"
  })[char]);
}
function getCustomerKey(){
  return currentUser ? "user:"+currentUser.mail.toLowerCase() : "guest:"+guestCustomerId;
}
function getCustomerOrders(){
  const customerKey=getCustomerKey();
  return orders.filter(order=>order.customerKey===customerKey);
}
function getOrderStage(order){
  if(["new","processing","completed"].includes(order.orderStage)) return order.orderStage;
  const statusIndex=Math.max(0,Math.min(statusSteps.length-1,Number(order.statusIndex)||0));
  return statusIndex===statusSteps.length-1 ? "completed" : "processing";
}
function isOrderCompleted(order){
  return getOrderStage(order)==="completed";
}
function updateAdminOrderBadge(){
  const count=orders.filter(order=>!order.adminSeen).length;
  ["adminOrderBadge","adminTabBadge"].forEach(id=>{
    const badge=document.getElementById(id);
    if(!badge) return;
    badge.innerText=count>99?"99+":String(count);
    badge.classList.toggle("hidden",count===0);
  });
}
function syncStorage(event){
  if(event.key==="orders"){
    const previousOrders=new Map(orders.map(order=>[order.id,order]));
    orders=event.newValue ? JSON.parse(event.newValue) : [];
    const newOrders=orders.filter(order=>!previousOrders.has(order.id));
    if(isAdminLoggedIn && newOrders.length){
      showToast("🔔 Pesanan baru masuk ("+newOrders.length+")");
    }
    if(!isAdminLoggedIn){
      const confirmedOrders=orders.filter(order=>{
        const previousOrder=previousOrders.get(order.id);
        return previousOrder
          && previousOrder.paymentStatus!=="Pembayaran dikonfirmasi"
          && order.paymentStatus==="Pembayaran dikonfirmasi"
          && order.customerKey===getCustomerKey();
      });
      if(confirmedOrders.length){
        showToast("✅ Pembayaran pesanan "+confirmedOrders[0].id+" berhasil dikonfirmasi admin");
      }
    }
    updateAdminOrderBadge();
    renderOrders();
    renderAdminOrders();
  }else if(event.key==="products" && event.newValue){
    products=JSON.parse(event.newValue);
    if(document.body.dataset.page==="home"){
      renderProducts(getAllProducts(),"homeProductList");
    }else{
      const searchInput=document.getElementById("searchInput");
      if(searchInput && searchInput.value.trim()) searchItem();
      else loadAll();
    }
    if(isAdminLoggedIn) renderAdminProducts(getAllProducts());
  }else if(event.key==="currentUser"){
    currentUser=event.newValue ? JSON.parse(event.newValue) : null;
    updateUserMenu();
    renderOrders();
  }
}
window.addEventListener("storage",syncStorage);

function showToast(text){
  const notif = document.getElementById('notif');
  if(!notif) return;
  notif.innerText=text;
  notif.classList.remove("hidden");
  setTimeout(()=>notif.classList.add("hidden"),1800);
}
