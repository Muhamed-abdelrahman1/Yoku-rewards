// Feature 2: Cart & Pickup Ordering – Mohamed Khaled (13004704)
const itemsEl=document.getElementById("items"),fb=document.getElementById("feedback"),timeEl=document.getElementById("time");
function show(type,t){fb.innerHTML=`<div class="msg ${type}">${t}</div>`;}
function render(){
 const c=getCart(),ids=Object.keys(c);let total=0;
 if(!ids.length){itemsEl.innerHTML='<div class="msg">Your cart is empty. <a href="menu.html" style="color:var(--brand);font-weight:700">Browse the menu</a></div>';document.getElementById("total").textContent="0 EGP";document.getElementById("place").disabled=true;return;}
 document.getElementById("place").disabled=false;
 itemsEl.innerHTML=ids.map(id=>{const m=MENU.find(x=>x.id==id),q=c[id];total+=m.price*q;
  return `<div class="card cart-row"><div class="thumb">${m.icon}</div><div class="info"><h3>${m.name}</h3><p>${m.price} EGP</p></div>
  <div class="qty"><button data-id="${id}" data-d="-1" aria-label="Less">−</button><b>${q}</b><button data-id="${id}" data-d="1" aria-label="More">+</button></div></div>`}).join("");
 document.getElementById("total").textContent=total+" EGP";updateBadge();
}
itemsEl.addEventListener("click",e=>{const id=e.target.dataset.id;if(!id)return;const c=getCart(),n=c[id]+ +e.target.dataset.d;
 if(n>10){show("error","Maximum quantity is 10 per item.");return;}
 if(n<1)delete c[id];else c[id]=n;store.set("yoku_cart",c);fb.innerHTML="";render();});
document.getElementById("place").addEventListener("click",()=>{
 const c=getCart();if(!Object.keys(c).length){show("error","Your cart is empty");return;}
 if(!timeEl.value){show("error","Please choose a pickup time.");return;}
 const now=new Date(),[h,m]=timeEl.value.split(":"),t=new Date();t.setHours(h,m,0,0);
 if(t<now){show("error","Pick a later time.");return;}
 const num=1000+Math.floor(Math.random()*9000),code="YOKU-"+num;
 const codes=store.get("yoku_codes",[]);codes.push({code,used:false});store.set("yoku_codes",codes);
 store.set("yoku_cart",{});render();updateBadge();
 show("ok",`Order #${num} placed for ${timeEl.value}.<br>Your stamp code: <b>${code}</b> – enter it on the <a href="rewards.html" style="text-decoration:underline">Rewards</a> page.`);
});
render();
