// Feature 3: Loyalty Stamps – Omar Bassem (14004752)
const FREE_AT=4;const fb=document.getElementById("feedback"),redeem=document.getElementById("redeem");
const say=(t,x)=>fb.innerHTML=`<div class="msg ${t}">${x}</div>`;
function draw(){
 const s=store.get("yoku_stamps",0);
 document.getElementById("stamps").innerHTML=[1,2,3,4,5].map(i=>`<div class="stamp${i<=s?" on":""}">${i===5?"FREE":i}</div>`).join("");
 document.getElementById("status").textContent=s>=FREE_AT?"Your next drink is free!":`${s} of ${FREE_AT} purchases collected`;
 redeem.hidden=s<FREE_AT;
}
document.getElementById("add").addEventListener("click",()=>{
 const v=document.getElementById("code").value.trim().toUpperCase();
 if(!v){say("error","Please enter a code.");return;}
 const codes=store.get("yoku_codes",[]),c=codes.find(x=>x.code===v);
 if(!c){say("error","Invalid code");return;}
 if(c.used){say("error","This code was already used.");return;}
 if(store.get("yoku_stamps",0)>=FREE_AT){say("error","Card full – redeem your free drink first.");return;}
 c.used=true;store.set("yoku_codes",codes);store.set("yoku_stamps",store.get("yoku_stamps",0)+1);
 document.getElementById("code").value="";say("ok","Stamp added!");draw();
});
redeem.addEventListener("click",()=>{store.set("yoku_stamps",0);say("ok","Enjoy your free drink! Card reset.");draw();});
draw();
