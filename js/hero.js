/* Home page hero: a display wall of the shop's own product photos.
   To use one full photo instead, upload it as images/hero.jpg (landscape, about 1920 x 900). */
(function(){
  var el=document.getElementById("herobg");
  if(!el)return;
  var cols=[["f6","j12","f15","j8"],["f13","f7","j2","f28"],["j6","f11","f14","j15"]];
  var html='<div class="hw">';
  cols.forEach(function(c,i){
    html+='<div class="hc hc'+i+'">';
    c.forEach(function(id){html+='<figure><img src="images/hero/'+id+'.jpg" alt="" decoding="async"></figure>'});
    html+='</div>';
  });
  el.innerHTML=html+'</div><div class="hglow"></div>';
  var im=new Image();
  im.onload=function(){el.style.backgroundImage='url("images/hero.jpg")';el.classList.add("photo")};
  im.src="images/hero.jpg";
})();
