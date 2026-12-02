const defaults={
 bp:25000,sar:50,might:10000,troops:120,troopLevel:1,
 buildings:[
  {id:"garage",name:"Command Garage",icon:"🏚️",level:1,desc:"Main base hub. Unlocks new facilities and raises base capacity.",base:800},
  {id:"training",name:"Training Ground",icon:"🎯",level:1,desc:"Expands training capacity and unlocks stronger troop tiers.",base:650},
  {id:"hospital",name:"Field Hospital",icon:"🏥",level:1,desc:"Improves wounded-soldier recovery capacity.",base:600},
  {id:"water",name:"Water Plant",icon:"💧",level:1,desc:"Produces clean water for your growing survivor camp.",base:500},
  {id:"weapons",name:"Weapons Workshop",icon:"🔧",level:1,desc:"Maintains and improves your army's equipment.",base:700}
 ],
 research:[
  {id:"construction",name:"Rapid Construction",icon:"🏗️",level:1,desc:"Reduces future building upgrade time.",base:900,bonus:"Build speed"},
  {id:"firepower",name:"Ballistics",icon:"🎯",level:1,desc:"Improves troop attack strength.",base:1000,bonus:"Army attack"},
  {id:"fortification",name:"Fortification",icon:"🛡️",level:1,desc:"Improves defensive strength of your base.",base:850,bonus:"Base defence"},
  {id:"logistics",name:"Field Logistics",icon:"📦",level:1,desc:"Improves resource production and supply efficiency.",base:750,bonus:"Resource output"}
 ]
};
let state;
try{state=JSON.parse(localStorage.getItem("zd_alpha_save"))||structuredClone(defaults)}catch(e){state=structuredClone(defaults)}
function save(){localStorage.setItem("zd_alpha_save",JSON.stringify(state));render()}
function cost(base,level){return Math.floor(base*Math.pow(level,1.72))}
function fmt(n){return Math.floor(n).toLocaleString("en-US")}
function toast(s){const el=document.getElementById("toast");el.textContent=s;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1700)}
function upgradeBuilding(id){const b=state.buildings.find(x=>x.id===id);if(!b||b.level>=30)return;let c=cost(b.base,b.level);if(state.bp<c){toast("Not enough BP — complete missions to earn more.");return}if(b.id==="garage"&&b.level>=29){toast("Garage is at maximum level.");return}state.bp-=c;b.level++;state.might+=b.id==="garage"?10000:Math.round(500*b.level);toast(`${b.name} upgraded to level ${b.level}`);save()}
function upgradeTroops(){let c=cost(550,state.troopLevel);if(state.bp<c){toast("Not enough BP for soldier training.");return}if(state.troopLevel>=30)return;state.bp-=c;state.troopLevel++;state.troops+=40;state.might+=1200;toast(`Soldier progression reached level ${state.troopLevel}`);save()}
function upgradeResearch(id){const r=state.research.find(x=>x.id===id);if(!r||r.level>=30)return;let c=cost(r.base,r.level);if(state.bp<c){toast("Not enough BP for research.");return}state.bp-=c;r.level++;state.might+=300;toast(`${r.name} research upgraded to level ${r.level}`);save()}
function tierForLevel(l){if(l>=30)return 6;if(l>=25)return 4;if(l>=20)return 3;if(l>=15)return 2;return 1}
function render(){
 document.getElementById("bp").textContent=fmt(state.bp);document.getElementById("sar").textContent=fmt(state.sar);document.getElementById("might").textContent=fmt(state.might);
 const garage=state.buildings.find(x=>x.id==="garage");document.getElementById("baselevel").textContent=`LV ${garage.level}`;
 document.getElementById("troops").textContent=fmt(state.troops);document.getElementById("tier").textContent="T"+tierForLevel(state.troopLevel);document.getElementById("armyPower").textContent=fmt(state.troops*state.troopLevel*10);
 document.getElementById("labLevel").textContent="LAB LV "+(state.buildings.find(x=>x.id==="garage").level);
 document.getElementById("buildingList").innerHTML=state.buildings.map(b=>{let c=cost(b.base,b.level);return `<article class="card"><div class="card-top"><div class="glyph">${b.icon}</div><div><h3>${b.name}</h3><small>Building progression</small></div><span class="level">LV ${b.level}/30</span></div><p class="desc">${b.desc}</p><div class="progress"><i style="width:${b.level/30*100}%"></i></div><div class="card-foot"><span class="cost">🪙 ${fmt(c)} BP</span><button class="action" onclick="upgradeBuilding('${b.id}')" ${b.level>=30||state.bp<c?"disabled":""}>UPGRADE</button></div></article>`}).join("");
 document.getElementById("soldierList").innerHTML=`<article class="card"><div class="card-top"><div class="glyph">🪖</div><div><h3>Infantry Training</h3><small>Independent soldier progression</small></div><span class="level">LV ${state.troopLevel}/30</span></div><p class="desc">Train survivors into a stronger fighting force. Training Ground building level does not automatically raise soldier level.</p><div class="progress"><i style="width:${state.troopLevel/30*100}%"></i></div><div class="card-foot"><span class="cost">🪙 ${fmt(cost(550,state.troopLevel))} BP</span><button class="action" onclick="upgradeTroops()" ${state.troopLevel>=30||state.bp<cost(550,state.troopLevel)?"disabled":""}>TRAIN / UPGRADE</button></div></article>
 <article class="card"><div class="card-top"><div class="glyph">🏅</div><div><h3>Troop Tier Unlocks</h3><small>Milestone rewards</small></div></div><p class="desc">Tier 1: Lv 10 · Tier 2: Lv 15 · Tier 3: Lv 20 · Tier 4: Lv 25 · Tier 6: Lv 30. Tier 5 remains unassigned until game balancing.</p><div class="progress"><i style="width:${state.troopLevel/30*100}%"></i></div><div class="card-foot"><span class="cost">Current: T${tierForLevel(state.troopLevel)}</span><span class="level">NEXT: ${state.troopLevel<10?10:state.troopLevel<15?15:state.troopLevel<20?20:state.troopLevel<25?25:30}</span></div></article>`;
 document.getElementById("researchList").innerHTML=state.research.map(r=>{let c=cost(r.base,r.level);return `<article class="card"><div class="card-top"><div class="glyph">${r.icon}</div><div><h3>${r.name}</h3><small>${r.bonus} technology</small></div><span class="level">LV ${r.level}/30</span></div><p class="desc">${r.desc}</p><div class="progress"><i style="width:${r.level/30*100}%"></i></div><div class="card-foot"><span class="cost">🪙 ${fmt(c)} BP</span><button class="action" onclick="upgradeResearch('${r.id}')" ${r.level>=30||state.bp<c?"disabled":""}>RESEARCH</button></div></article>`}).join("");
}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab,.panel").forEach(x=>x.classList.remove("active"));btn.classList.add("active");document.getElementById(btn.dataset.tab).classList.add("active")}));
render();
