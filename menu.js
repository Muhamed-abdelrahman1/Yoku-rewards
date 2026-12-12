// Feature 1: Menu Browsing & Search – Muhamed Abdelrahman (13007537)
let cat="All";const q=document.getElementById("q"),list=document.getElementById("list"),sort=document.getElementById("sort");
function render(){
 const term=q.value.trim().toLowerCase();
 let r=MENU.filter(m=>(cat==="All"||m.cat===cat)&&m.name.toLowerCase().includes(term));
 if(sort.value==="asc")r.sort((a,b)=>a.price-b.price);if(sort.value==="desc")r.sort((a,b)=>b.price-a.price);
 document.getElementById("count").textContent=r.length+" item"+(r.length===1?"":"s");
 list.innerHTML=r.length?r.map(m=>`<div class="card"><div class="thumb">${m.icon}</div><h3>${m.name}</h3><p>${m.cat}</p><div class="row"><b>${m.price} EGP</b><button class="btn sm" data-id="${m.id}">+ Add</button></div></div>`).join(""):'<div class="msg" style="grid-column:1/-1">No items found</div>';
}
document.getElementById("chips").innerHTML=["All","Hot","Cold","Dessert"].map(c=>`<button class="chip${c==="All"?" on":""}" data-c="${c}">${c==="Dessert"?"Desserts":c==="All"?"All":c+" drinks"}</button>`).join("");
document.getElementById("chips").addEventListener("click",e=>{const c=e.target.dataset.c;if(!c)return;cat=c;
 document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",x===e.target));render();});
q.addEventListener("input",render);sort.addEventListener("change",render);
list.addEventListener("click",e=>{if(e.target.dataset.id)addToCart(+e.target.dataset.id);});
render();
