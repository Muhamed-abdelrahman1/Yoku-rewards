// Shared by every page: menu toggle, cart helpers, toast. (Team code)
const MENU=[
 {id:1,name:"Iced Latte",cat:"Cold",price:55,icon:"🧊"},{id:2,name:"Spanish Latte",cat:"Cold",price:60,icon:"🥛"},
 {id:3,name:"Cappuccino",cat:"Hot",price:50,icon:"☕"},{id:4,name:"Flat White",cat:"Hot",price:52,icon:"☕"},
 {id:5,name:"Caramel Latte",cat:"Hot",price:58,icon:"🍮"},{id:6,name:"Iced Mocha",cat:"Cold",price:62,icon:"🍫"},
 {id:7,name:"Cheesecake",cat:"Dessert",price:70,icon:"🍰"},{id:8,name:"Brownie",cat:"Dessert",price:45,icon:"🍫"}];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const getCart=()=>store.get("yoku_cart",{});
function addToCart(id){const c=getCart();c[id]=Math.min((c[id]||0)+1,10);store.set("yoku_cart",c);updateBadge();
 toast(MENU.find(m=>m.id===id).name+" added to cart");}
function updateBadge(){const n=Object.values(getCart()).reduce((a,b)=>a+b,0);const b=document.getElementById("cartBadge");if(b){b.textContent=n;b.style.display=n?"inline":"none";}}
function toast(t){let e=document.getElementById("toast");if(!e){e=document.createElement("div");e.id="toast";e.className="toast";document.body.appendChild(e);}
 e.textContent=t;e.classList.add("show");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("show"),1800);}
document.addEventListener("DOMContentLoaded",()=>{
 const b=document.getElementById("burger"),n=document.getElementById("nav");
 if(b)b.addEventListener("click",()=>{const o=n.classList.toggle("open");b.setAttribute("aria-expanded",o);});
 updateBadge();});
