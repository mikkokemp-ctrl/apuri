const views = [...document.querySelectorAll(".view")];
const nav = [...document.querySelectorAll(".nav-item")];
function showView(name){
  views.forEach(v=>v.classList.toggle("active",v.id===`view-${name}`));
  nav.forEach(n=>n.classList.toggle("active",n.dataset.view===name));
  window.scrollTo({top:0,behavior:"smooth"});
}
nav.forEach(n=>n.addEventListener("click",()=>showView(n.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));

let orderState="pending", emailState="pending";
function setOrder(state){
  orderState=state;
  const status=state==="approved"?"Hyväksytty":state==="edit"?"Muokattava":"Tarkista";
  ["order-status","order-status-2"].forEach(id=>{const el=document.getElementById(id);if(el){el.textContent=status;el.className="pill "+(state==="approved"?"green":state==="edit"?"neutral":"amber")}});
  const note=document.getElementById("order-note");
  if(note) note.textContent=state==="approved"?"Merkitty hyväksytyksi demossa – oikeaa tilausta ei tehty.":state==="edit"?"Tilaus merkitty muokattavaksi demossa.":"Demotilaus – ei yhteyttä S-kauppoihin.";
  updatePending();
}
function setEmail(state){
  emailState=state;
  const el=document.getElementById("email-status");
  if(el){el.textContent=state==="approved"?"Hyväksytty":state==="edit"?"Avaa luonnos":"Tarkista";el.className="pill "+(state==="approved"?"green":"amber")}
  const note=document.getElementById("email-note");
  if(note)note.textContent=state==="approved"?"Luonnos merkitty hyväksytyksi demossa – viestiä ei lähetetty.":state==="edit"?"Luonnos avattu demossa.":"Viestiä ei lähetetä tässä prototyypissä.";
  updatePending();
}
function updatePending(){
  const count=(orderState==="pending"?1:0)+(emailState==="pending"?1:0);
  const el=document.getElementById("pending-count");if(el)el.textContent=count+" odottaa";
}
["approve-order","approve-order-2"].forEach(id=>document.getElementById(id)?.addEventListener("click",()=>setOrder("approved")));
["edit-order","edit-order-2"].forEach(id=>document.getElementById(id)?.addEventListener("click",()=>setOrder("edit")));
["approve-email","approve-email-2"].forEach(id=>document.getElementById(id)?.addEventListener("click",()=>setEmail("approved")));
["edit-email"].forEach(id=>document.getElementById(id)?.addEventListener("click",()=>setEmail("edit")));

const taskChecks=[...document.querySelectorAll(".task-row input")];
function updateTasks(){const n=taskChecks.filter(x=>x.checked).length;document.getElementById("task-count").textContent=`${n} / ${taskChecks.length} tehty`;}
taskChecks.forEach(x=>x.addEventListener("change",updateTasks));
document.getElementById("add-task")?.addEventListener("click",()=>alert("Uusien tehtävien tallennus lisätään seuraavassa kehitysvaiheessa."));

const range=document.getElementById("charge-target");
function setTarget(v){
  range.value=v;
  document.getElementById("target-value").textContent=v+" %";
  document.getElementById("target-metric").textContent=v+" %";
  const homeTarget=document.getElementById("home-target");if(homeTarget)homeTarget.textContent=v+" %";
  document.querySelectorAll("[data-target]").forEach(b=>b.classList.toggle("selected",Number(b.dataset.target)===Number(v)));
}
range.addEventListener("input",e=>setTarget(e.target.value));
document.querySelectorAll("[data-target]").forEach(b=>b.addEventListener("click",()=>setTarget(b.dataset.target)));

const date=new Date();
const label=new Intl.DateTimeFormat("fi-FI",{weekday:"long",day:"numeric",month:"long"}).format(date).toUpperCase();
document.getElementById("today-label").textContent=label;
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});

// Philips Hue dashboard demo controls (no real Bridge connection yet)
const lightStates={living:true,kitchen:true,bedroom:false};
function updateLights(){
  const count=Object.values(lightStates).filter(Boolean).length;
  const label=document.getElementById("lights-count");if(label)label.textContent=count+" / 5";
  document.querySelectorAll("[data-light]").forEach(btn=>{const on=!!lightStates[btn.dataset.light];btn.classList.toggle("on",on);const dot=btn.parentElement.querySelector(".room-dot");if(dot)dot.classList.toggle("on",on);});
}
document.querySelectorAll("[data-light]").forEach(btn=>btn.addEventListener("click",()=>{const key=btn.dataset.light;lightStates[key]=!lightStates[key];updateLights();}));
document.getElementById("lights-off")?.addEventListener("click",()=>{Object.keys(lightStates).forEach(k=>lightStates[k]=false);updateLights();document.querySelectorAll(".scene-chip").forEach(b=>b.classList.remove("selected"));});
document.querySelectorAll("[data-scene]").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".scene-chip").forEach(b=>b.classList.toggle("selected",b===btn));const scene=btn.dataset.scene;Object.keys(lightStates).forEach(k=>lightStates[k]=scene!=="Yö" && (scene!=="Ilta" || k!=="bedroom"));updateLights();}));
const brightness=document.getElementById("home-brightness");brightness?.addEventListener("input",()=>{document.getElementById("brightness-value").textContent=brightness.value+"%";});
