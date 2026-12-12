// Home page – Muhamed Abdelrahman (13007537). Live API: Open-Meteo (free, no key).
const API="https://api.open-meteo.com/v1/forecast?latitude=30.04&longitude=31.24&current=temperature_2m,weather_code&timezone=Africa%2FCairo";
async function loadWeather(){
 const box=document.getElementById("weather");
 try{
  const r=await fetch(API);if(!r.ok)throw new Error(r.status);
  const d=await r.json();const t=Math.round(d.current.temperature_2m);
  const hot=t>=26;const pick=MENU.find(m=>m.id===(hot?1:3));
  box.innerHTML=`<div class="weather"><b class="temp">${t}°C</b><div><div>Cairo right now</div><p>${hot?"Warm out there – try a cold drink.":"Cool weather – a hot drink fits."}</p></div></div>
  <div class="row" style="margin:0;margin-left:auto"><span>Try: <b>${pick.name}</b></span><button class="btn sm" data-id="${pick.id}">Add</button></div>`;
  box.querySelector("button").addEventListener("click",e=>addToCart(+e.target.dataset.id));
 }catch(e){box.innerHTML='<div class="msg error" style="flex:1">Could not load live weather. Check your connection and refresh.</div>';}
}
function showPopular(){
 const el=document.getElementById("popular");
 el.innerHTML=MENU.slice(0,3).map(m=>`<div class="card"><div class="thumb">${m.icon}</div><h3>${m.name}</h3><p>${m.cat}</p><div class="row"><b>${m.price} EGP</b><button class="btn sm" data-id="${m.id}">+ Add</button></div></div>`).join("");
 el.addEventListener("click",e=>{if(e.target.dataset.id)addToCart(+e.target.dataset.id);});
}
document.addEventListener("DOMContentLoaded",()=>{
 showPopular();loadWeather();
 const s=store.get("yoku_stamps",0);document.getElementById("stampSummary").textContent=s>=4?"Your next drink is free!":`${s} of 4 stamps collected`;
});
