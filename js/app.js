(function(){
const C=window.CONFIG,P=window.PRODUCTS,CATS=window.CATEGORIES;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const usdOn=!!(C.usd&&C.usd.enabled&&C.usd.rate>0);
let cur="GHS";try{cur=localStorage.getItem("mpese-cur")||"GHS"}catch(e){}
if(!usdOn)cur="GHS";
const num=n=>(Math.round(n*100)/100).toFixed(2).replace(/\.00$/,"");
const moneyGHS=n=>C.currency+num(n);
const money=n=>cur==="USD"?"≈$"+num(n/C.usd.rate):moneyGHS(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const prod=id=>P.find(p=>p.id===id);

/* sample artwork */
function svgArt(p){
  const [a,b,c]=p.c;let s="";
  switch(p.pat){
    case"stripes":for(let i=0;i<10;i++)s+=`<rect x="0" y="${i*10}" width="100" height="10" fill="${[a,b,c,b][i%4]}"/>`;
      s+=`<g opacity=".25" stroke="#000">${[...Array(10)].map((_,i)=>`<line x1="${i*10}" y1="0" x2="${i*10}" y2="100"/>`).join("")}</g>`;break;
    case"diamonds":s+=`<rect width="100" height="100" fill="${b}"/>`;
      for(let y=0;y<5;y++)for(let x=0;x<5;x++){const cx=x*20+10,cy=y*20+10;s+=`<polygon points="${cx},${cy-9} ${cx+9},${cy} ${cx},${cy+9} ${cx-9},${cy}" fill="${(x+y)%2?a:c}"/>`}break;
    case"rings":s+=`<rect width="100" height="100" fill="${c}"/>`;
      for(let y=0;y<3;y++)for(let x=0;x<3;x++){const cx=x*34+17,cy=y*34+17;s+=`<circle cx="${cx}" cy="${cy}" r="14" fill="${a}"/><circle cx="${cx}" cy="${cy}" r="9" fill="${c}"/><circle cx="${cx}" cy="${cy}" r="4.5" fill="${b}"/>`}break;
    case"weave":s+=`<rect width="100" height="100" fill="${c}"/>`;
      for(let y=0;y<10;y++)for(let x=0;x<10;x++)s+=`<rect x="${x*10+.5}" y="${y*10+.5}" width="9" height="9" fill="${(x+y)%2?a:b}"/>`;break;
    case"dots":s+=`<rect width="100" height="100" fill="#efe6d6"/><circle cx="50" cy="50" r="38" fill="none" stroke="#2a211b" stroke-width=".6"/>`;
      for(let i=0;i<24;i++){const t=i/24*Math.PI*2;s+=`<circle cx="${(50+38*Math.cos(t)).toFixed(1)}" cy="${(50+38*Math.sin(t)).toFixed(1)}" r="${i%3?4:5.5}" fill="${[a,b,c][i%3]}"/>`}break;
    default:s+=`<rect width="100" height="100" fill="${c}"/>`;
      for(let i=0;i<8;i++){const y=i*13+8;s+=`<path d="M0 ${y} Q 12.5 ${y-9} 25 ${y} T 50 ${y} T 75 ${y} T 100 ${y}" fill="none" stroke="${i%2?a:b}" stroke-width="5"/>`}
  }
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(p.name)}">${s}</svg>`;
}
window.__fallback=id=>{const p=prod(id);return p?svgArt(p):""};
function art(p){
  const src=p.image||(p.id&&C.imageExt?`images/${p.id}.${C.imageExt}`:"");
  if(!src)return svgArt(p);
  return `<img src="${esc(src)}" alt="${esc(p.name)}" loading="lazy" data-id="${esc(p.id||"")}" onerror="this.onerror=null;this.outerHTML=window.__fallback(this.dataset.id)">`;
}
window.__art=art;
$$("[data-art]").forEach(el=>{const id=el.dataset.art;const p=prod(id)||{name:"African pattern",pat:el.dataset.pat||"diamonds",c:(el.dataset.c||"#a8512f,#efe6d6,#1f3b2d").split(",")};el.innerHTML=art(p)});

/* ===== animation ===== */
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(!reduce&&"IntersectionObserver" in window){
  document.documentElement.classList.add("js");
  setTimeout(()=>{if(!document.querySelector(".rv.shown"))document.documentElement.classList.remove("js")},4000);
}
const io="IntersectionObserver" in window&&!reduce?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("shown");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"}):null;
function reveal(root,skip){
  const sel=".hero>*,.pagehead>*,.sechead>*,.tile,.steps>div,.story .in,.vals>div,.prose>*,.visit>*,.marquee,.note,.card,.filters,.band,.rcard,.toolbar,.founder .ftext>*,footer.site .in>div";
  (root||document).querySelectorAll(sel).forEach((el,i)=>{
    if(el.classList.contains("rv"))return;
    el.classList.add("rv");
    if(el.matches(".hero>div:first-child"))el.classList.add("fromleft");
    if(el.matches(".heroart"))el.classList.add("fromright");
    const sib=[...el.parentNode.children].indexOf(el);
    el.style.transitionDelay=Math.min(sib%6,5)*80+"ms";
    if(!io||(skip!=null&&i<skip))el.classList.add("shown");else io.observe(el);
  });
}
window.__reveal=reveal;
const topbar=$(".top");
if(topbar){const sc=()=>topbar.classList.toggle("scrolled",scrollY>8);sc();addEventListener("scroll",sc,{passive:true})}
function bump(btn){
  $$(".cartbtn").forEach(b=>{b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")});
  if(btn){const t=btn.innerHTML;btn.classList.add("added");btn.innerHTML='<span>Added ✓</span>';setTimeout(()=>{btn.classList.remove("added");btn.innerHTML=t},1100)}
}
window.__bump=bump;

/* whatsapp */
const waNum=()=>(C.whatsapp||"").replace(/\D/g,"");
function waLink(text){return waNum()?`https://wa.me/${waNum()}?text=${encodeURIComponent(text)}`:""}
$$("[data-wa]").forEach(a=>{
  const l=waLink(a.dataset.wa||`Hello ${C.shopName}, I'd like to ask about your products.`);
  if(l){a.href=l;a.target="_blank";a.rel="noopener"}else{a.href="contact.html#setup";}
});

/* currency switch */
const cb=$("#curBtn");
if(cb&&usdOn){
  cb.style.display="";cb.textContent=cur==="USD"?"USD":"GHS";cb.title="Switch currency";
  cb.onclick=()=>{try{localStorage.setItem("mpese-cur",cur==="USD"?"GHS":"USD")}catch(e){}location.reload()};
}
/* join updates */
$$("[data-join]").forEach(a=>{
  if(C.whatsappChannel){a.href=C.whatsappChannel;a.target="_blank";a.rel="noopener"}
  else{const l=waLink(`Hello ${C.shopName}, please add me to your new-arrivals updates.`);if(l){a.href=l;a.target="_blank";a.rel="noopener"}else a.href="contact.html"}
});
/* wishlist */
let wish=new Set();
try{wish=new Set(JSON.parse(localStorage.getItem("mpese-wish")||"[]"))}catch(e){}
const HEART='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.2-9.2C1.7 8 3.6 5 6.6 5c1.9 0 3.3 1 5.4 3.1C14.1 6 15.5 5 17.4 5c3 0 4.9 3 3.8 6.3-1.7 4.6-9.2 9.2-9.2 9.2z"/></svg>';
function syncWish(){
  $$(".wishcount").forEach(e=>{e.textContent=wish.size;e.style.display=wish.size?"":"none"});
  $$(".heart[data-id]").forEach(h=>{const on=wish.has(h.dataset.id);h.classList.toggle("on",on);h.setAttribute("aria-pressed",on);h.setAttribute("aria-label",on?"Remove from saved":"Save for later")});
  const q=$("#qvWish");if(q)q.textContent=wish.has(q.dataset.id)?"♥ Saved":"♡ Save for later";
}
function toggleWish(id){
  if(wish.has(id))wish.delete(id);else wish.add(id);
  try{localStorage.setItem("mpese-wish",JSON.stringify([...wish]))}catch(e){}
  syncWish();if(window.__redrawSaved)window.__redrawSaved();
}

/* product options */
const SIZE_RULES=[
  [/slipper|sandal|shoe|sneaker|boot|footwear/i,["36","37","38","39","40","41","42","43","44","45"]],
  [/\bring\b|rings\b/i,["6","7","8","9","10","11"]],
  [/dress|shirt|kaftan|dashiki|jacket|agbada|smock|top\b|blouse|batakari|outfit|gown|robe/i,["S","M","L","XL","XXL"]]
];
const sizesOf=p=>p.sizes||(p.cat==="artefacts"?null:(SIZE_RULES.find(r=>r[0].test(p.name))||[])[1])||null;
const soldOut=p=>p.badge==="sold";
const BADGE={new:"New",sale:"Sale",sold:"Sold out"};
const ICON='<svg class="ci" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.7l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1l1.6-7.1H6.2"/></svg>';
const unitOf=p=>p.unit||(/\bsets?\b/i.test(p.name)?"per set":/\bpairs?\b|earrings|slippers|sandals|shoes/i.test(p.name)?"per pair":"each");
const priceHTML=p=>{const u=`<em class="unit">${esc(unitOf(p))}</em>`;return `<span class="pr">${p.oldPrice&&p.oldPrice>p.price?`<strong><s class="old">${money(p.oldPrice)}</s> ${money(p.price)}</strong>`:`<strong>${money(p.price)}</strong>`}${u}</span>`}
const descOf=p=>p.desc||`${p.name}. A handpicked piece from ${C.shopName}, sourced from African artisans. Tell us on WhatsApp if you would like more photos.`;

/* product cards */
function card(p){
  const out=soldOut(p),sz=sizesOf(p);
  const addBtn=out?`<button class="add" disabled><span>Sold out</span></button>`:`<button class="add" data-id="${p.id}">${ICON}<span>${sz?"Choose size":"Add to cart"}</span></button>`;
  const buyBtn=out?"":`<button class="buy" data-id="${p.id}">Buy now</button>`;
  return `<article class="card${out?" soldout":""}"><button class="heart" data-id="${p.id}" aria-label="Save for later" aria-pressed="false">${HEART}</button><div class="art" data-q="${p.id}" role="button" tabindex="0" aria-label="Quick view: ${esc(p.name)}">${art(p)}${p.badge&&BADGE[p.badge]?`<span class="badge ${p.badge}">${BADGE[p.badge]}</span>`:""}<span class="qv">Quick view</span></div><h3 data-q="${p.id}">${esc(p.name)}</h3>
  <div class="meta"><span>${esc((CATS[p.cat]||{}).title||"")}</span>${priceHTML(p)}</div>
  <div class="acts">${addBtn}${buyBtn}</div></article>`;
}
function wire(root){
  root.querySelectorAll(".heart").forEach(h=>h.onclick=e=>{e.stopPropagation();toggleWish(h.dataset.id)});
  root.querySelectorAll(".add[data-id]").forEach(b=>b.onclick=()=>{const p=prod(b.dataset.id);if(sizesOf(p))openQV(p.id);else{add(p.id);bump(b)}});
  root.querySelectorAll(".buy").forEach(b=>b.onclick=()=>{const p=prod(b.dataset.id);if(sizesOf(p))openQV(p.id,true);else buyNow(p.id)});
  root.querySelectorAll("[data-q]").forEach(e=>{e.onclick=()=>openQV(e.dataset.q);e.onkeydown=ev=>{if(ev.key==="Enter"){ev.preventDefault();openQV(e.dataset.q)}}});
}
const grid=$("#grid");
if(grid){
  const cat=grid.dataset.cat||"all";
  let filter=cat,q="",sort="";
  const PAGE=24;let shown=PAGE,prevN=0;
  const tb=document.createElement("div");tb.className="toolbar";
  tb.innerHTML=`<input class="inp" id="srch" type="search" placeholder="Search products" aria-label="Search products"><select class="inp" id="sortSel" aria-label="Sort products"><option value="">Sort: Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option><option value="az">Name: A to Z</option></select>`;
  grid.before(tb);
  const draw=()=>{
    let list=P.filter(p=>(filter==="all"||(filter==="saved"?wish.has(p.id):p.cat===filter))&&(!q||(p.name+" "+((CATS[p.cat]||{}).title||"")).toLowerCase().includes(q)));
    if(sort==="lo")list=[...list].sort((x,y)=>x.price-y.price);
    if(sort==="hi")list=[...list].sort((x,y)=>y.price-x.price);
    if(sort==="az")list=[...list].sort((x,y)=>x.name.localeCompare(y.name));
    grid.innerHTML=list.length?list.slice(0,shown).map(card).join(""):`<p class="note" style="grid-column:1/-1">${q?"Nothing matches your search.":filter==="saved"?"No saved items yet. Tap the heart on any product to keep it here.":"No products here yet."}</p>`;
    wire(grid);syncWish();reveal(grid,prevN);prevN=Math.min(list.length,shown);
    let m=$("#more");if(!m){m=document.createElement("div");m.id="more";m.style.cssText="text-align:center;margin-top:40px";grid.after(m)}
    m.innerHTML=list.length>shown?`<button class="btn ghost" id="moreBtn">Show more (${list.length-shown} left)</button>`:"";
    if($("#moreBtn"))$("#moreBtn").onclick=()=>{shown+=PAGE;draw()};
  };
  const reset=()=>{shown=PAGE;prevN=0;draw()};
  $("#srch").oninput=e=>{q=e.target.value.trim().toLowerCase();reset()};
  $("#sortSel").onchange=e=>{sort=e.target.value;reset()};
  const f=$("#filters");
  if(f){
    f.querySelectorAll("button").forEach(b=>b.onclick=()=>{filter=b.dataset.c;f.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));reset()});
  }
  window.__redrawSaved=()=>{if(filter==="saved")draw()};
  if(location.hash==="#saved"&&f){const sb=f.querySelector('[data-c="saved"]');if(sb){filter="saved";f.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===sb))}}
  draw();
}
const feat=$("#featured");
if(feat){feat.innerHTML=["j1","f1","a1","f4"].map(prod).filter(Boolean).map(card).join("");wire(feat);syncWish()}

/* celebration burst after payment */
function celebrate(){
  if(reduce)return;
  const host=$("#drawer")||document.body;
  const box=document.createElement("div");box.className="confetti";box.setAttribute("aria-hidden","true");
  const cols=["#c9a45c","#f0d58f","#1f7a4d","#b3261e","#f6edd9","#16100c"];
  for(let i=0;i<46;i++){
    const s=document.createElement("i");
    const ang=Math.random()*Math.PI-Math.PI,dist=140+Math.random()*260;
    s.style.cssText=`--x:${Math.cos(ang)*dist}px;--y:${Math.sin(ang)*dist-40}px;--r:${(Math.random()*720-360)|0}deg;--d:${(Math.random()*.25).toFixed(2)}s;--t:${(1.6+Math.random()*1.2).toFixed(2)}s;background:${cols[i%cols.length]};${i%3===0?"border-radius:50%;":""}width:${6+Math.random()*6|0}px;height:${8+Math.random()*8|0}px`;
    box.appendChild(s);
  }
  host.appendChild(box);setTimeout(()=>box.remove(),3400);
}
/* review prompt (used after payment and on the Home page) */
const STARS_TXT=n=>"★".repeat(n)+"☆".repeat(5-n);
function reviewPrompt(){
  const g=C.googleReviewUrl?`<a class="btn ghost block" href="${esc(C.googleReviewUrl)}" target="_blank" rel="noopener">Review us on Google</a>`:"";
  return `<div class="rate"><h4>How was your shopping experience?</h4><p class="small">Tap a star. We will open WhatsApp so you can add a few words.</p><div class="rstars" role="group" aria-label="Rate us">${[1,2,3,4,5].map(n=>`<button type="button" data-r="${n}" aria-label="${n} star${n>1?"s":""}">${STAR_BTN}</button>`).join("")}</div>${g}</div>`;
}
const STAR_BTN='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5 6.1 20.7l1.2-6.6L2.5 9.5l6.6-.9z"/></svg>';
function wireReview(root){
  root.querySelectorAll(".rstars").forEach(box=>{
    const bs=[...box.querySelectorAll("button")];
    const paint=n=>bs.forEach((b,i)=>b.classList.toggle("on",i<n));
    bs.forEach((b,i)=>{
      b.onmouseenter=()=>paint(i+1);b.onfocus=()=>paint(i+1);
      b.onclick=()=>{paint(i+1);const n=i+1;
        const l=waLink(`Hello ${C.shopName}, here is my review.\n\nRating: ${STARS_TXT(n)} (${n} out of 5)\nMy experience: \n\nMy first name:\nMy city:\nYou may show my review on your website: Yes / No`);
        if(l)window.open(l,"_blank","noopener")};
    });
    box.onmouseleave=()=>paint(0);
  });
}
/* cart: keys are "id" or "id|size|note" */
let cart={};
try{cart=JSON.parse(localStorage.getItem("mpese-cart")||"{}")}catch(e){cart={}}
const pk=k=>{const [id,size,note]=k.split("|");return {p:prod(id),size:size||"",note:note||""}};
Object.keys(cart).forEach(k=>{if(!pk(k).p||!(cart[k]>0))delete cart[k]});
const save=()=>{try{localStorage.setItem("mpese-cart",JSON.stringify(cart))}catch(e){}};
const sub=()=>Object.entries(cart).reduce((s,[k,q])=>s+pk(k).p.price*q,0);
const areas=()=>Array.isArray(C.delivery)&&C.delivery.length?C.delivery:[];
const area=()=>{const s=$("#oArea");return s&&areas()[s.value]?areas()[s.value]:null};
const delFee=()=>{const a=area();return a&&typeof a.fee==="number"?a.fee:0};
const quoted=()=>{const a=area();return !!a&&a.fee==null};
const total=()=>sub()+delFee();
const label=k=>{const {p,size,note}=pk(k);return p.name+(size?` (Size ${size})`:"")+(note?` [${note}]`:"")};
function add(id,size,note,n){const k=id+(size||note?`|${size||""}|${(note||"").replace(/\|/g," ")}`:"");cart[k]=(cart[k]||0)+(n||1);save();renderCart();if(window.__pop)window.__pop()}
function setQty(k,q){if(q<=0)delete cart[k];else cart[k]=q;save();renderCart()}
function orderText(){
  const lines=Object.keys(cart).map(k=>`- ${cart[k]} x ${label(k)} (${money(pk(k).p.price*cart[k])})`);
  let t=`Hello ${C.shopName}, I'd like to order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(sub())}`;
  const a=area();
  if(a)t+=`\nDelivery (${a.name}): ${a.fee==null?"to be confirmed":a.fee===0?"free":money(a.fee)}`;
  t+=`\nTotal: ${money(total())}${quoted()?" + delivery":""}`;
  if(cur==="USD")t+=` (shop price ${moneyGHS(total())})`;
  const n=($("#oName")||{}).value,ph=($("#oPhone")||{}).value,ad=($("#oAddr")||{}).value;
  if(n)t+=`\n\nName: ${n}`;if(ph)t+=`\nPhone: ${ph}`;if(ad)t+=`\nDelivery address: ${ad}`;
  return t;
}
function renderCart(){
  const keys=Object.keys(cart);
  $$(".cartcount").forEach(e=>e.textContent=keys.reduce((s,i)=>s+cart[i],0));
  const body=$("#cartBody");if(!body)return;
  $("#sub").textContent=money(sub());
  const hasA=areas().length>0;
  $("#delRow").style.display=$("#totRow").style.display=keys.length&&hasA?"":"none";
  const a=area();
  $("#delAmt").textContent=!a?"":a.fee==null?"Quoted on WhatsApp":a.fee===0?"Free":money(a.fee);
  $("#tot").textContent=money(total())+(quoted()?" + delivery":"");
  body.innerHTML=keys.length?keys.map(k=>{const {p,size,note}=pk(k);return `
    <div class="line"><div class="t">${art(p)}</div>
    <div><h4>${esc(p.name)}</h4>${size||note?`<div class="opt">${size?"Size "+esc(size):""}${size&&note?" · ":""}${esc(note)}</div>`:""}<div class="qty"><button data-d="-1" data-id="${esc(k)}" aria-label="One less">−</button><span>${cart[k]}</span><button data-d="1" data-id="${esc(k)}" aria-label="One more">+</button></div></div>
    <div style="text-align:right">${money(p.price*cart[k])}<button class="rm" data-id="${esc(k)}">Remove</button></div></div>`}).join(""):`<div class="empty">Your cart is empty.</div>`;
  body.querySelectorAll(".qty button").forEach(b=>b.onclick=()=>setQty(b.dataset.id,cart[b.dataset.id]+Number(b.dataset.d)));
  body.querySelectorAll(".rm").forEach(b=>b.onclick=()=>setQty(b.dataset.id,0));
  $("#cartFoot").style.display=keys.length?"":"none";
  if(!keys.length)$("#co").classList.remove("on");
  $("#checkoutBtn").style.display=keys.length&&!$("#co").classList.contains("on")?"":"none";
  $("#payNote").textContent=C.shipping+(cur==="USD"?` Dollar prices are approximate. You are charged in cedis (${moneyGHS(total())}) and your bank converts it.`:"");
}
function openCart(){$("#drawer").classList.add("on");$("#veil").classList.add("on")}
function closeCart(){$("#drawer").classList.remove("on");$("#veil").classList.remove("on")}
function buyNow(id,size,note){add(id,size,note);openCart();const co=$("#co");if(co){co.classList.add("on");$("#checkoutBtn").style.display="none"}}
$$(".opencart").forEach(b=>b.onclick=openCart);
if($("#closeCart")){
  const sel=$("#oArea");
  if(sel){if(areas().length){sel.innerHTML=`<option value="" disabled selected>Delivery area</option>`+areas().map((x,i)=>`<option value="${i}">${esc(x.name)}${typeof x.fee==="number"?" ("+(x.fee?money(x.fee):"free")+")":""}</option>`).join("");sel.onchange=renderCart}else sel.style.display="none"}
  $("#closeCart").onclick=closeCart;$("#veil").onclick=closeCart;
  addEventListener("keydown",e=>{if(e.key==="Escape")closeCart()});
  $("#checkoutBtn").onclick=()=>{$("#co").classList.add("on");$("#checkoutBtn").style.display="none"};
  $("#placeBtn").onclick=()=>{
    const out=$("#ordResult");
    if(!$("#oName").value.trim()){out.innerHTML=`<p class="small warn">Please add your name.</p>`;return}
    if(areas().length&&!area()){out.innerHTML=`<p class="small warn">Please choose a delivery area.</p>`;return}
    const txt=orderText(),l=waLink(txt);
    if(l){window.open(l,"_blank","noopener");out.innerHTML=`<p class="small">WhatsApp should have opened with your order. If not, <a href="${esc(l)}" target="_blank" rel="noopener">tap here</a>.</p>`}
    else{out.innerHTML=`<p class="small warn">The shop's WhatsApp number isn't set up yet.</p>`}
  };

  /* Paystack */
  const payBtn=$("#payBtn");
  let testMode=false;
  try{if(/[?&]paytest=1/.test(location.search))sessionStorage.setItem("mpese-paytest","1");if(/[?&]paytest=0/.test(location.search))sessionStorage.removeItem("mpese-paytest");testMode=sessionStorage.getItem("mpese-paytest")==="1"&&!!C.paystackTestKey}catch(e){}
  const PSKEY=testMode?C.paystackTestKey:C.paystackKey;
  if(testMode){const tb=document.createElement("div");tb.className="testbar";tb.textContent="TEST MODE: payments are fake and no money moves. Add ?paytest=0 to the address to leave test mode.";document.body.appendChild(tb);document.body.classList.add("is-test")}
  if(PSKEY&&payBtn){
    payBtn.style.display="";
    const ps=document.createElement("script");ps.src="https://js.paystack.co/v1/inline.js";ps.async=true;document.head.appendChild(ps);
    payBtn.onclick=()=>{
      const out=$("#ordResult"),name=$("#oName").value.trim(),email=$("#oEmail").value.trim();
      if(!name||!/^\S+@\S+\.\S+$/.test(email)){out.innerHTML=`<p class="small warn">Please add your name and a valid email to pay online.</p>`;return}
      if(areas().length&&!area()){out.innerHTML=`<p class="small warn">Please choose a delivery area first.</p>`;return}
      if(quoted()){out.innerHTML=`<p class="small warn">Delivery outside Ghana is quoted on WhatsApp. Please send your order on WhatsApp and we will confirm the total.</p>`;return}
      if(!window.PaystackPop){out.innerHTML=`<p class="small warn">Payment is still loading or is blocked. Please try again, or send the order on WhatsApp.</p>`;return}
      const usd=false; /* Ghana Paystack accounts are always charged in GHS; dollar prices are display only */
      const amount=Math.round(total()*100);if(amount<=0)return;
      const items=Object.keys(cart).map(k=>`${cart[k]} x ${label(k)}`).join("; ")+(area()?`; Delivery: ${area().name}`:"");
      const h=PaystackPop.setup({
        key:PSKEY,email:email,amount:amount,currency:usd?"USD":(C.paystackCurrency||"GHS"),
        ref:"MPESE-"+Date.now(),
        metadata:{custom_fields:[
          {display_name:"Customer",variable_name:"customer",value:name},
          {display_name:"Phone",variable_name:"phone",value:$("#oPhone").value},
          {display_name:"Address",variable_name:"address",value:$("#oAddr").value},
          {display_name:"Items",variable_name:"items",value:items},
          {display_name:"Total in GHS",variable_name:"total_ghs",value:moneyGHS(total())},
          {display_name:"Paid in",variable_name:"paid_in",value:usd?"USD":"GHS"}]},
        callback:function(r){
          const msg=orderText()+`\n\nPAID online with Paystack. Reference: ${r.reference}`;
          const nm=($("#oName")||{}).value;
          cart={};save();renderCart();
          const l=waLink(msg);
          const first=((nm||"").trim().split(/\s+/)[0])||"";
          $("#cartBody").innerHTML=`<div class="thanks"><div class="tick" aria-hidden="true"><svg viewBox="0 0 52 52" width="64" height="64"><circle cx="26" cy="26" r="24" fill="none" stroke="#c9a45c" stroke-width="2"/><path d="M15 27l8 8 15-17" fill="none" stroke="#c9a45c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h3>Thank you${first?", "+esc(first):""}!</h3><p>Your payment was received.<br>Reference: <b>${esc(r.reference)}</b></p>${l?`<p><a class="btn wa" href="${esc(l)}" target="_blank" rel="noopener">Send delivery details on WhatsApp</a></p><p class="small">Please send this message so we can arrange delivery to you.</p>`:""}${reviewPrompt()}</div>`;
          wireReview($("#cartBody"));celebrate();
          $("#cartFoot").style.display="none";
        },
        onClose:function(){out.innerHTML=`<p class="small">Payment window closed. Your cart is saved.</p>`}
      });
      h.openIframe();
    };
  }
  renderCart();
}

/* quick view */
const qvEl=document.createElement("div");qvEl.className="qvmodal";qvEl.id="qv";qvEl.innerHTML='<div class="qvbox" role="dialog" aria-modal="true" aria-label="Product details"><button class="x" id="qvX" aria-label="Close">×</button><div id="qvBody"></div></div>';
document.body.appendChild(qvEl);
function closeQV(){qvEl.classList.remove("on");document.body.classList.remove("noscroll")}
const GUIDES={
  shoes:{t:"Shoe size guide (EU)",head:["EU size","Foot length"],rows:[["36","22.7 cm"],["37","23.4 cm"],["38","24.1 cm"],["39","24.7 cm"],["40","25.4 cm"],["41","26.1 cm"],["42","26.7 cm"],["43","27.4 cm"],["44","28.1 cm"],["45","28.7 cm"]],
    note:"Measure your foot from the heel to the longest toe and add 0.5 to 1 cm for comfort. Between two sizes? Choose the larger one."},
  ring:{t:"Ring size guide (US sizes)",head:["Size","Inside diameter","Circumference"],rows:[["6","16.5 mm","51.9 mm"],["7","17.3 mm","54.4 mm"],["8","18.1 mm","57.0 mm"],["9","18.9 mm","59.5 mm"],["10","19.8 mm","62.1 mm"],["11","20.6 mm","64.6 mm"]],
    note:"Wrap a thin strip of paper around the base of your finger, mark where it meets, and measure the length in mm. Compare it with the circumference."},
  garment:{t:"Clothing size guide",head:["Size","Chest"],rows:[["S","91 to 96 cm"],["M","97 to 102 cm"],["L","103 to 110 cm"],["XL","111 to 118 cm"],["XXL","119 to 126 cm"]],
    note:"Measure around the fullest part of your chest. These are approximate, and many smocks and kaftans have a loose, relaxed fit. Message us for the exact measurements of any piece."}
};
const guideKey=p=>{const i=SIZE_RULES.findIndex(r=>r[0].test(p.name));return i<0?null:["shoes","ring","garment"][i]};
const guideHTML=p=>{const g=GUIDES[guideKey(p)];
  if(!g)return `<p class="small">Not sure which size to choose? Message us on WhatsApp and we will help.</p>`;
  return `<h4>${g.t}</h4><table><thead><tr>${g.head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${g.rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table><p class="small">${g.note}</p>`};
const extraImgs=p=>{
  if(Array.isArray(p.images))return p.images;
  const e=C.imageExt||"jpg",b=p.image?p.image.replace(/\.[^.\/]+$/,""):`images/${p.id}`;
  return [2,3,4,5].map(n=>`${b}-${n}.${e}`);
};
let qvTok=0;
function openQV(id,buy){
  const p=prod(id);if(!p)return;const sz=sizesOf(p),out=soldOut(p),tok=++qvTok;
  const shareTxt=`Hello, have a look at this from ${C.shopName}: ${p.name} (${moneyGHS(p.price)}). ${location.origin==="null"?"":location.href.split("#")[0]}`;
  const customTxt=`Hello ${C.shopName}, I'd like a custom order based on: ${p.name}.\n\nSize or measurements:\nColour:\nEvent date:\nCity:`;
  $("#qvBody").innerHTML=`<div class="qvgrid"><div class="qvleft"><div class="qvimg">${art(p)}${p.badge&&BADGE[p.badge]?`<span class="badge ${p.badge}">${BADGE[p.badge]}</span>`:""}</div><div class="thumbs" id="qvThumbs"></div></div>
  <div class="qvinfo"><p class="small cat">${esc((CATS[p.cat]||{}).title||"")}</p><h2>${esc(p.name)}</h2><p class="qvprice">${priceHTML(p)}</p><p class="qvdesc">${esc(descOf(p))}</p>
  ${sz?`<p class="small lab">Size <button type="button" class="linkbtn" id="qvGuideBtn">Size guide</button></p><div class="sizes" id="qvSizes">${sz.map(s=>`<button type="button" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div><div class="guide" id="qvGuide" hidden>${guideHTML(p)}</div>`:""}
  ${out?"":`<input class="inp" id="qvNote" placeholder="Colour or notes (optional)" aria-label="Colour or notes" maxlength="60">`}
  <p class="small warn" id="qvErr"></p>
  ${out?`<p class="small">This piece is sold out. Message us on WhatsApp to ask about a similar one.</p>`:`<div class="acts"><button class="add" id="qvAdd">${ICON}<span>Add to cart</span></button><button class="buy" id="qvBuy">Buy now</button></div>`}
  <button class="btn ghost block" id="qvWish" data-id="${p.id}"></button>
  <a class="btn ghost block" id="qvShare" target="_blank" rel="noopener" href="${esc(waLink(shareTxt)||"#")}">Share on WhatsApp</a>
  <a class="linkbtn center" id="qvCustom" target="_blank" rel="noopener" href="${esc(waLink(customTxt)||"#")}">Need a custom size or colour? Ask us</a></div></div>`;
  let size="";
  $$("#qvSizes button").forEach(b=>b.onclick=()=>{size=b.dataset.s;$$("#qvSizes button").forEach(x=>x.classList.toggle("on",x===b));$("#qvErr").textContent=""});
  if($("#qvGuideBtn"))$("#qvGuideBtn").onclick=()=>{const g=$("#qvGuide");g.hidden=!g.hidden};
  $("#qvWish").onclick=()=>toggleWish(p.id);syncWish();
  const go=now=>{if(sz&&!size){$("#qvErr").textContent="Please choose a size.";return}
    const note=($("#qvNote").value||"").trim();
    if(now){closeQV();buyNow(p.id,size,note)}else{add(p.id,size,note);bump($("#qvAdd"))}};
  if(!out){$("#qvAdd").onclick=()=>go(false);$("#qvBuy").onclick=()=>go(true)}
  /* extra photos: name them id-2.jpg, id-3.jpg ... (up to 5) */
  const main=$(".qvimg>img");
  if(main){
    const first=main.getAttribute("src"),found=[];
    const paint=()=>{if(tok!==qvTok)return;
      const list=[{n:1,src:first},...found.sort((x,y)=>x.n-y.n)];
      $("#qvThumbs").innerHTML=list.length>1?list.map((x,i)=>`<button type="button" data-i="${i}" class="${(main.getAttribute("src")===x.src)?"on":""}" aria-label="Photo ${i+1}"><img src="${esc(x.src)}" alt="" loading="lazy"></button>`).join(""):"";
      $$("#qvThumbs button").forEach(b=>b.onclick=()=>{main.src=list[+b.dataset.i].src;$$("#qvThumbs button").forEach(y=>y.classList.toggle("on",y===b))});
    };
    extraImgs(p).slice(0,5).forEach((src,i)=>{const im=new Image();im.onload=()=>{found.push({n:i+2,src});paint()};im.src=src});
  }
  qvEl.classList.add("on");document.body.classList.add("noscroll");
  if(buy&&sz)$("#qvErr").textContent="Please choose a size, then tap Buy now.";
}
$("#qvX").onclick=closeQV;qvEl.onclick=e=>{if(e.target===qvEl)closeQV()};
addEventListener("keydown",e=>{if(e.key==="Escape")closeQV()});

/* founder photo: gentle 3D tilt that follows the pointer */
const fp=$(".fphoto .pic");
if(fp&&!reduce&&matchMedia("(hover:hover)").matches){
  const box=fp.parentNode;
  box.addEventListener("pointermove",e=>{const r=fp.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;fp.style.transform=`rotateY(${x*10}deg) rotateX(${-y*8}deg)`});
  box.addEventListener("pointerleave",()=>{fp.style.transform=""});
}
/* customer reviews (only real ones from config.js) */
const rv=$("#reviews");
const realRv=Array.isArray(C.reviews)?C.reviews:[];
const prevRv=!realRv.length&&/[?&]preview=reviews/.test(location.search)&&Array.isArray(C.sampleReviews);
const STAR='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5 6.1 20.7l1.2-6.6L2.5 9.5l6.6-.9z"/></svg>';
const stars=n=>{n=Math.max(0,Math.min(5,Math.round(+n||0)));return n?`<span class="stars" role="img" aria-label="${n} out of 5 stars">${[1,2,3,4,5].map(i=>`<i class="${i<=n?"on":""}">${STAR}</i>`).join("")}</span>`:""};
const rvList=realRv.length?realRv:(prevRv?C.sampleReviews:[]);
if(rv&&rvList.length){
  rv.style.display="";
  rv.innerHTML=`<div class="sechead"><h2>What our customers say</h2></div>${(()=>{const rs=rvList.filter(r=>+r.rating>0);if(rs.length<rvList.length||!rs.length)return "";const avg=rs.reduce((s,r)=>s+(+r.rating),0)/rs.length;return `<p class="ravg">${stars(Math.round(avg))}<span><b>${avg.toFixed(1)}</b> out of 5 from ${rs.length} customer review${rs.length>1?"s":""}</span></p>`})()}${prevRv?`<p class="note" style="text-align:center;color:#9b2c1f">Preview only. This is sample text and customers cannot see it.</p>`:""}<div class="rgrid">${rvList.map(r=>`<blockquote class="rcard${(r.text||"").length>180?" long":""}">${stars(r.rating)}<p>${esc(r.text||"")}</p><footer>${esc(r.name||"")}${r.place?`, ${esc(r.place)}`:""}</footer></blockquote>`).join("")}</div>`;
  rv.insertAdjacentHTML("beforeend",`<div class="rate home">${reviewPrompt()}</div>`);wireReview(rv);
  const rg=rv.querySelector(".rgrid"),n=rvList.length,cols=n===4?2:Math.min(n,3);
  if(innerWidth>800)rg.style.gridTemplateColumns=`repeat(${cols},minmax(0,1fr))`;
  if(n===1)rg.style.maxWidth="560px",rg.style.margin="30px auto 0";
  reveal(rv);
}
/* optional Google Analytics */
if(C.gaId&&/^G-[A-Z0-9]+$/.test(C.gaId)){
  const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+C.gaId;document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",C.gaId);
}
/* lively extras: scroll progress bar, back-to-top, cart pop */
if(!reduce){
  const bar=document.createElement("div");bar.className="progress";document.body.appendChild(bar);
  const up=document.createElement("button");up.className="totop";up.setAttribute("aria-label","Back to top");up.innerHTML="&#8593;";document.body.appendChild(up);
  up.onclick=()=>scrollTo({top:0,behavior:"smooth"});
  let tick=false;
  const onScroll=()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{
    const h=document.documentElement.scrollHeight-innerHeight,y=scrollY;
    bar.style.transform=`scaleX(${h>0?Math.min(1,y/h):0})`;up.classList.toggle("show",y>700);
    const hw=$(".herowrap #herobg");if(hw&&y<900)hw.style.transform=`translate3d(0,${y*.12}px,0)`;
    tick=false})};
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  const popCart=()=>$$(".cartbtn").forEach(b=>{b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")});
  window.__pop=popCart;
}
/* menu */
const bg=$("#burger"),nav=$("#nav");
if(bg)bg.onclick=()=>{const o=nav.classList.toggle("open");bg.setAttribute("aria-expanded",o)};

/* contact details + form */
$$("[data-cfg]").forEach(e=>{const v=C[e.dataset.cfg];e.textContent=v||"(add in js/config.js)"});
$$("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());
const cf=$("#contactForm");
if(cf){
  cf.addEventListener("submit",e=>{
    e.preventDefault();
    const m=`Hello ${C.shopName}, my name is ${$("#cName").value}.\n\n${$("#cMsg").value}`;
    const l=waLink(m);
    $("#cOut").innerHTML=l?`<a class="btn wa block" href="${esc(l)}" target="_blank" rel="noopener">Send on WhatsApp</a>`
      :`<span class="warn">Add your WhatsApp number in js/config.js to enable this.</span>`;
  });
}

reveal();
})();
