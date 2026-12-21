/* Home page hero: a boutique rail of African-print garments with soft depth of field.
   To use a real photo instead, upload it as images/hero.jpg (landscape, about 1920 x 900). */
(function(){
  var el=document.getElementById("herobg");
  if(!el)return;

  var seed=7;
  function rnd(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}

  var defs='<defs>'+
   '<filter id="hb8" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="8"/></filter>'+
   '<filter id="hb3" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.6"/></filter>'+
   '<linearGradient id="hwall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#120d09"/><stop offset=".5" stop-color="#2a1d13"/><stop offset="1" stop-color="#17100b"/></linearGradient>'+
   '<radialGradient id="hglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".6"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>'+
   '<linearGradient id="hfold" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset=".28" stop-color="#000" stop-opacity="0"/><stop offset=".62" stop-color="#fff" stop-opacity=".10"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>'+
   '<linearGradient id="hwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a2b"/><stop offset="1" stop-color="#3a2512"/></linearGradient>'+
   '<linearGradient id="hfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0906" stop-opacity="0"/><stop offset="1" stop-color="#0d0906" stop-opacity=".95"/></linearGradient>'+
   '<pattern id="pk" width="64" height="48" patternUnits="userSpaceOnUse"><rect width="64" height="48" fill="#d9a21b"/><rect width="64" height="8" fill="#b5301f"/><rect y="12" width="64" height="6" fill="#1f5b34"/><rect y="22" width="64" height="10" fill="#1b1410"/>'+
     '<path d="M3 27 L8 22 L13 27 L8 32Z M19 27 L24 22 L29 27 L24 32Z M35 27 L40 22 L45 27 L40 32Z M51 27 L56 22 L61 27 L56 32Z" fill="#e8b93a"/>'+
     '<path d="M0 42 L8 35 L16 42 L24 35 L32 42 L40 35 L48 42 L56 35 L64 42" fill="none" stroke="#b5301f" stroke-width="3"/></pattern>'+
   '<pattern id="pa" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="#1c4d8c"/><circle cx="28" cy="28" r="21" fill="#e8a23a"/><circle cx="28" cy="28" r="15" fill="#1c4d8c"/><circle cx="28" cy="28" r="9" fill="#f5efe3"/><circle cx="28" cy="28" r="3.5" fill="#b5301f"/><circle cx="0" cy="0" r="6" fill="#e8a23a"/><circle cx="56" cy="0" r="6" fill="#e8a23a"/><circle cx="0" cy="56" r="6" fill="#e8a23a"/><circle cx="56" cy="56" r="6" fill="#e8a23a"/></pattern>'+
   '<pattern id="pm" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#2a211b"/><path d="M30 6 L54 30 L30 54 L6 30Z" fill="none" stroke="#efe6d6" stroke-width="3"/><circle cx="30" cy="30" r="4.5" fill="#efe6d6"/><path d="M0 0 L8 8 M60 0 L52 8 M0 60 L8 52 M60 60 L52 52" stroke="#efe6d6" stroke-width="2.5"/></pattern>'+
   '<pattern id="pz" width="50" height="40" patternUnits="userSpaceOnUse"><rect width="50" height="40" fill="#b5301f"/><path d="M0 14 L12.5 4 L25 14 L37.5 4 L50 14" fill="none" stroke="#f0b73a" stroke-width="5"/><path d="M0 34 L12.5 24 L25 34 L37.5 24 L50 34" fill="none" stroke="#f5efe3" stroke-width="2.5"/></pattern>'+
   '<pattern id="pf" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#7a1e3a"/><circle cx="11" cy="11" r="8" fill="#e8a23a"/><circle cx="11" cy="11" r="3" fill="#7a1e3a"/><circle cx="33" cy="33" r="8" fill="#e8a23a"/><circle cx="33" cy="33" r="3" fill="#7a1e3a"/><circle cx="33" cy="11" r="2.5" fill="#1f5b34"/><circle cx="11" cy="33" r="2.5" fill="#1f5b34"/></pattern>'+
   '</defs>';

  var fills=["url(#pk)","url(#pa)","url(#pm)","url(#pz)","url(#pf)","#7b1e2b","#1f6f6b","#c9a878","url(#pk)","url(#pa)","url(#pm)","#1c2a4a"];
  var shapes={
    shirt:'M-34 24 L-18 20 Q0 29 18 20 L34 24 L64 84 L47 93 L32 64 L32 172 L-32 172 L-32 64 L-47 93 L-64 84Z',
    dress:'M-30 26 L-14 20 Q0 31 14 20 L30 26 L25 72 L60 205 L-60 205 L-25 72Z',
    tunic:'M-36 24 L-17 19 Q0 32 17 19 L36 24 L84 64 L72 96 L41 76 L41 192 L-41 192 L-41 76 L-72 96 L-84 64Z'
  };
  var types=["shirt","dress","tunic","shirt","dress","tunic","shirt"];

  function garment(type,fill){
    return '<path d="M0 6 L0 -9 A6 6 0 1 0 -6 -15" fill="none" stroke="#a89c86" stroke-width="2.4" stroke-linecap="round"/>'+
      '<path d="M-36 25 L0 5 L36 25" fill="none" stroke="#c4b79c" stroke-width="2.6" stroke-linecap="round"/>'+
      '<path d="'+shapes[type]+'" fill="'+fill+'" stroke="#0c0805" stroke-opacity=".55" stroke-width="1.2" stroke-linejoin="round"/>'+
      '<path d="'+shapes[type]+'" fill="url(#hfold)"/>'+
      '<path d="M-14 21 Q0 33 14 21 L0 46Z" fill="#0c0805" fill-opacity=".45"/>';
  }

  function layer(o){
    var s='<g'+(o.filter?' filter="url(#'+o.filter+')"':'')+' opacity="'+o.opacity+'">';
    s+='<rect x="0" y="'+o.rail+'" width="1600" height="'+(5*o.scale+2)+'" fill="#2f261e"/><rect x="0" y="'+o.rail+'" width="1600" height="'+(1.5*o.scale)+'" fill="#6e6150" fill-opacity=".7"/>';
    for(var x=o.x0;x<o.x1;x+=o.step){
      var jx=x+(rnd()-.5)*o.step*.35, t=types[Math.floor(rnd()*types.length)], f=fills[Math.floor(rnd()*fills.length)];
      var dur=(3.8+rnd()*2.6).toFixed(1), del=(-rnd()*6).toFixed(1), amp=o.sway;
      s+='<g transform="translate('+jx.toFixed(1)+' '+(o.rail+16*o.scale).toFixed(1)+') scale('+o.scale+')"><g class="sw" style="--a:'+amp+'deg;animation-duration:'+dur+'s;animation-delay:'+del+'s">'+garment(t,f)+'</g></g>';
    }
    return s+'</g>';
  }

  function stacks(){
    var s='<g filter="url(#hb3)" opacity=".85"><rect x="760" y="104" width="860" height="16" fill="url(#hwood)"/>';
    for(var i=0;i<6;i++){
      var x=800+i*128,n=3+Math.floor(rnd()*3);
      for(var k=0;k<n;k++){
        s+='<rect x="'+x+'" y="'+(104-(k+1)*17)+'" width="104" height="16" rx="3" fill="'+fills[(i*2+k)%fills.length]+'"/><rect x="'+x+'" y="'+(104-(k+1)*17)+'" width="104" height="16" rx="3" fill="url(#hfold)" opacity=".7"/>';
      }
    }
    return s+'</g>';
  }

  var svg='<svg viewBox="0 0 1600 760" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="presentation" focusable="false">'+defs+
    '<rect width="1600" height="760" fill="url(#hwall)"/>'+
    '<circle cx="330" cy="150" r="330" fill="url(#hglow)" opacity=".5"/><circle cx="1150" cy="70" r="300" fill="url(#hglow)" opacity=".55"/><circle cx="1500" cy="420" r="320" fill="url(#hglow)" opacity=".45"/>'+
    stacks()+
    layer({rail:150,scale:.62,step:66,x0:30,x1:1620,filter:"hb8",opacity:.62,sway:1.2})+
    layer({rail:262,scale:1,step:122,x0:70,x1:1620,filter:"hb3",opacity:.95,sway:1.6})+
    layer({rail:338,scale:1.95,step:262,x0:960,x1:1700,filter:"",opacity:1,sway:1.1})+
    '<rect y="430" width="1600" height="330" fill="url(#hfloor)"/></svg>';

  el.innerHTML=svg;

  var im=new Image();
  im.onload=function(){el.style.backgroundImage='url("images/hero.jpg")';el.classList.add("photo")};
  im.src="images/hero.jpg";
})();
