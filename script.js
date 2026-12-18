const PRODUCTS=[
{id:"cozy-coloring",name:"Cozy Little Coloring Book",category:"Coloring Books",price:12,desc:"A cheerful collection of printable pages for slow, creative afternoons.",symbol:"✿",cover:"COLOR & COZY",art:0},
{id:"classroom-worksheets",name:"Happy Learning Worksheet Set",category:"Educational Worksheets",price:9,desc:"Playful practice pages designed to make learning feel lighter.",symbol:"✎",cover:"LEARN & PLAY",art:1},
{id:"creative-canva",name:"Creative Social Canva Templates",category:"Canva Templates",price:15,desc:"Editable layouts for sharing your ideas with a little extra joy.",symbol:"▧",cover:"MAKE IT YOURS",art:2},
{id:"daily-planner",name:"My Happy Day Digital Planner",category:"Digital Planners",price:12,desc:"A friendly space to gather plans, lists and little wins.",symbol:"☼",cover:"PLAN A LITTLE",art:3},
{id:"art-adventure",name:"Mini Art Adventure Pack",category:"Art Activity Packs",price:10,desc:"Creative prompts and activities for curious makers of all ages.",symbol:"✳",cover:"LET'S MAKE ART",art:4}
];
let cart=[];
const grid=document.querySelector("#product-grid"),cartDrawer=document.querySelector("#cart-drawer"),overlay=document.querySelector("#overlay");
const money=n=>"RM"+n.toFixed(2);
function renderProducts(filter="All"){grid.innerHTML=PRODUCTS.filter(p=>filter==="All"||p.category===filter).map(p=>`<article class="product-card"><div class="product-art art-${p.art}"><div class="cover"><small>ARTNESE STUDIO</small>${p.cover}<b>${p.symbol}</b><small>DIGITAL DOWNLOAD</small></div></div><div class="product-info"><div class="product-category">${p.category}</div><h3>${p.name}</h3><p>${p.desc}</p><div class="product-buy"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">＋ Add to bag</button></div></div></article>`).join("");}
function renderCart(){document.querySelector("#cart-count").textContent=cart.reduce((s,x)=>s+x.qty,0);document.querySelector("#cart-total").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));const box=document.querySelector("#cart-items");box.innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><div><strong>${x.name}</strong><small>${x.qty} × ${money(x.price)}</small></div><div><strong>${money(x.qty*x.price)}</strong><button class="remove-item" data-remove="${x.id}">Remove</button></div></div>`).join(""):'<p class="empty-cart">Your bag is waiting for something lovely. ✿</p>';}
function openCart(){cartDrawer.classList.add("open");overlay.classList.add("show");cartDrawer.setAttribute("aria-hidden","false")}
function closeCart(){cartDrawer.classList.remove("open");overlay.classList.remove("show");cartDrawer.setAttribute("aria-hidden","true")}
function toast(msg){const t=document.querySelector("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
document.querySelector("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts(b.dataset.filter)});
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=PRODUCTS.find(x=>x.id===b.dataset.add),existing=cart.find(x=>x.id===p.id);existing?existing.qty++:cart.push({...p,qty:1});renderCart();toast("Added a little lovely thing to your bag!");});
document.querySelector("#cart-items").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart=cart.filter(x=>x.id!==b.dataset.remove);renderCart()});
document.querySelector("#cart-open").addEventListener("click",openCart);document.querySelector("#cart-close").addEventListener("click",closeCart);overlay.addEventListener("click",closeCart);
document.querySelector("#checkout").addEventListener("click",()=>toast("Checkout will be enabled after ToyyibPay merchant approval and API setup."));
document.querySelector("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();
