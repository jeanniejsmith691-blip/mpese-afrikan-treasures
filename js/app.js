(function(){
const C=window.CONFIG,P=window.PRODUCTS,CATS=window.CATEGORIES;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>C.currency+(Math.round(n*100)/100).toFixed(2).replace(/\.00$/,"");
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
  const sel=".hero>*,.pagehead>*,.sechead>*,.tile,.steps>div,.story .in,.vals>div,.prose>*,.visit>*,.marquee,.note,.card,.filters,footer.site .in>div";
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

/* product cards */
function card(p){
  return `<article class="card"><div class="art">${art(p)}</div><h3>${esc(p.name)}</h3>
  <div class="meta"><span>${esc((CATS[p.cat]||{}).title||"")}</span><strong>${money(p.price)}</strong></div>
  <div class="acts"><button class="add" data-id="${p.id}"><svg class="ci" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.7l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1l1.6-7.1H6.2"/></svg><span>Add to cart</span></button>
  <button class="buy" data-id="${p.id}">Buy now</button></div></article>`;
}
const grid=$("#grid");
if(grid){
  const cat=grid.dataset.cat||"all";
  let filter=cat;
  const PAGE=24;let shown=PAGE,prevN=0;
  const draw=()=>{
    const list=P.filter(p=>filter==="all"||p.cat===filter);
    grid.innerHTML=list.length?list.slice(0,shown).map(card).join(""):`<p class="note" style="grid-column:1/-1">No products here yet.</p>`;
    $$("#grid .add").forEach(b=>b.onclick=()=>{add(b.dataset.id);bump(b)});$$("#grid .buy").forEach(b=>b.onclick=()=>buyNow(b.dataset.id));reveal(grid,prevN);prevN=Math.min(list.length,shown);
    let m=$("#more");if(!m){m=document.createElement("div");m.id="more";m.style.cssText="text-align:center;margin-top:40px";grid.after(m)}
    m.innerHTML=list.length>shown?`<button class="btn ghost" id="moreBtn">Show more (${list.length-shown} left)</button>`:"";
    if($("#moreBtn"))$("#moreBtn").onclick=()=>{shown+=PAGE;draw()};
  };
  const f=$("#filters");
  if(f){
    f.querySelectorAll("button").forEach(b=>b.onclick=()=>{filter=b.dataset.c;f.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));shown=PAGE;prevN=0;draw()});
  }
  draw();
}
const feat=$("#featured");
if(feat){feat.innerHTML=["j1","f1","a1","f4"].map(prod).filter(Boolean).map(card).join("");
  $$("#featured .add").forEach(b=>b.onclick=()=>{add(b.dataset.id);bump(b)});$$("#featured .buy").forEach(b=>b.onclick=()=>buyNow(b.dataset.id))}

/* cart */
let cart={};
try{cart=JSON.parse(localStorage.getItem("mpese-cart")||"{}")}catch(e){cart={}}
Object.keys(cart).forEach(id=>{if(!prod(id))delete cart[id]});
const save=()=>{try{localStorage.setItem("mpese-cart",JSON.stringify(cart))}catch(e){}};
const total=()=>Object.entries(cart).reduce((s,[id,q])=>s+prod(id).price*q,0);
function add(id){cart[id]=(cart[id]||0)+1;save();renderCart()}
function setQty(id,q){if(q<=0)delete cart[id];else cart[id]=q;save();renderCart()}
function orderText(){
  const lines=Object.keys(cart).map(id=>`- ${cart[id]} x ${prod(id).name} (${money(prod(id).price*cart[id])})`);
  let t=`Hello ${C.shopName}, I'd like to order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total())}`;
  const n=($("#oName")||{}).value,ph=($("#oPhone")||{}).value,ad=($("#oAddr")||{}).value;
  if(n)t+=`\n\nName: ${n}`;if(ph)t+=`\nPhone: ${ph}`;if(ad)t+=`\nDelivery address: ${ad}`;
  return t;
}
function renderCart(){
  const ids=Object.keys(cart);
  $$(".cartcount").forEach(e=>e.textContent=ids.reduce((s,i)=>s+cart[i],0));
  const body=$("#cartBody");if(!body)return;
  $("#sub").textContent=money(total());
  body.innerHTML=ids.length?ids.map(id=>{const p=prod(id);return `
    <div class="line"><div class="t">${art(p)}</div>
    <div><h4>${esc(p.name)}</h4><div class="qty"><button data-d="-1" data-id="${id}" aria-label="One less">−</button><span>${cart[id]}</span><button data-d="1" data-id="${id}" aria-label="One more">+</button></div></div>
    <div style="text-align:right">${money(p.price*cart[id])}<button class="rm" data-id="${id}">Remove</button></div></div>`}).join(""):`<div class="empty">Your cart is empty.</div>`;
  body.querySelectorAll(".qty button").forEach(b=>b.onclick=()=>setQty(b.dataset.id,cart[b.dataset.id]+Number(b.dataset.d)));
  body.querySelectorAll(".rm").forEach(b=>b.onclick=()=>setQty(b.dataset.id,0));
  $("#cartFoot").style.display=ids.length?"":"none";
  if(!ids.length)$("#co").classList.remove("on");
  $("#checkoutBtn").style.display=ids.length&&!$("#co").classList.contains("on")?"":"none";
  $("#payNote").textContent=C.shipping;
}
function openCart(){$("#drawer").classList.add("on");$("#veil").classList.add("on")}
function closeCart(){$("#drawer").classList.remove("on");$("#veil").classList.remove("on")}
function buyNow(id){add(id);openCart();const co=$("#co");if(co){co.classList.add("on");$("#checkoutBtn").style.display="none"}}
$$(".opencart").forEach(b=>b.onclick=openCart);
if($("#closeCart")){
  $("#closeCart").onclick=closeCart;$("#veil").onclick=closeCart;
  addEventListener("keydown",e=>{if(e.key==="Escape")closeCart()});
  $("#checkoutBtn").onclick=()=>{$("#co").classList.add("on");$("#checkoutBtn").style.display="none"};
  $("#placeBtn").onclick=()=>{
    const out=$("#ordResult");
    if(!$("#oName").value.trim()){out.innerHTML=`<p class="small warn">Please add your name.</p>`;return}
    const txt=orderText(),l=waLink(txt);
    if(l){window.open(l,"_blank","noopener");out.innerHTML=`<p class="small">WhatsApp should have opened with your order. If not, <a href="${esc(l)}" target="_blank" rel="noopener">tap here</a>.</p>`}
    else{out.innerHTML=`<p class="small warn">The shop's WhatsApp number isn't set up yet.</p>`}
  };

  /* Paystack */
  const payBtn=$("#payBtn");
  if(C.paystackKey&&payBtn){
    payBtn.style.display="";
    const ps=document.createElement("script");ps.src="https://js.paystack.co/v1/inline.js";ps.async=true;document.head.appendChild(ps);
    payBtn.onclick=()=>{
      const out=$("#ordResult"),name=$("#oName").value.trim(),email=$("#oEmail").value.trim();
      if(!name||!/^\S+@\S+\.\S+$/.test(email)){out.innerHTML=`<p class="small warn">Please add your name and a valid email to pay online.</p>`;return}
      if(!window.PaystackPop){out.innerHTML=`<p class="small warn">Payment is still loading or is blocked. Please try again, or send the order on WhatsApp.</p>`;return}
      const amount=Math.round(total()*100);if(amount<=0)return;
      const items=Object.keys(cart).map(id=>`${cart[id]} x ${prod(id).name}`).join("; ");
      const h=PaystackPop.setup({
        key:C.paystackKey,email:email,amount:amount,currency:C.paystackCurrency||"GHS",
        ref:"MPESE-"+Date.now(),
        metadata:{custom_fields:[
          {display_name:"Customer",variable_name:"customer",value:name},
          {display_name:"Phone",variable_name:"phone",value:$("#oPhone").value},
          {display_name:"Address",variable_name:"address",value:$("#oAddr").value},
          {display_name:"Items",variable_name:"items",value:items}]},
        callback:function(r){
          const msg=orderText()+`\n\nPAID online with Paystack. Reference: ${r.reference}`;
          cart={};save();renderCart();
          const l=waLink(msg);
          $("#cartBody").innerHTML=`<div class="empty"><h3 style="font-size:1.8rem;color:var(--ink)">Thank you!</h3><p>Your payment was received.<br>Reference: <b>${esc(r.reference)}</b></p>${l?`<p><a class="btn wa" href="${esc(l)}" target="_blank" rel="noopener">Send delivery details on WhatsApp</a></p>`:""}</div>`;
          $("#cartFoot").style.display="none";
        },
        onClose:function(){out.innerHTML=`<p class="small">Payment window closed. Your cart is saved.</p>`}
      });
      h.openIframe();
    };
  }
  renderCart();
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
