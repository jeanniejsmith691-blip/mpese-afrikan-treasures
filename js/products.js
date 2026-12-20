/* ===== PRODUCTS: edit, add or delete items =====
   cat:   "jewellery" | "fabrics" | "artefacts"   (decides which page it appears on)
   image: optional. Put a photo in the images/ folder and write "images/my-photo.jpg".
          Leave it out to show the sample pattern instead.
   pat:   sample pattern if no image: weave | stripes | diamonds | dots | rings | waves
   These are SAMPLE products and prices. Replace them with your own. */
window.PRODUCTS = [
  {id:"j1",cat:"jewellery",name:"Beaded statement necklace",price:58,pat:"dots",c:["#a8512f","#1c4d8c","#e0b04a"]},
  {id:"j2",cat:"jewellery",name:"Brass cuff bracelet",price:34,pat:"waves",c:["#b8893a","#e9d29a","#6b4a17"]},
  {id:"j3",cat:"jewellery",name:"Cowrie shell earrings",price:26,pat:"rings",c:["#efe6d6","#a8512f","#2a211b"]},
  {id:"j4",cat:"jewellery",name:"Waist beads set",price:30,pat:"dots",c:["#e0b04a","#1f3b2d","#a8512f"]},

  {id:"f1",cat:"fabrics",name:"Kente cloth, hand-woven strip",price:95,pat:"stripes",c:["#a8512f","#e0b04a","#1f3b2d"]},
  {id:"f2",cat:"fabrics",name:"Kente-style woven scarf",price:48,pat:"stripes",c:["#1f3b2d","#e0b04a","#a8512f"]},
  {id:"f3",cat:"fabrics",name:"Ankara print fabric, 6 yards",price:36,pat:"rings",c:["#1c4d8c","#e8a23a","#f5efe3"]},
  {id:"f4",cat:"fabrics",name:"Mud cloth throw",price:120,pat:"diamonds",c:["#2a211b","#efe6d6","#8a6a45"]},

  {id:"a1",cat:"artefacts",name:"Carved wooden stool",price:185,pat:"waves",c:["#4a2e1c","#8a5a2b","#d9b98a"]},
  {id:"a2",cat:"artefacts",name:"Hand-woven storage basket",price:64,pat:"weave",c:["#c79a5f","#8a5a2b","#efe0c4"]},
  {id:"a3",cat:"artefacts",name:"Raffia wall plate",price:42,pat:"weave",c:["#b5532f","#e6c48f","#2a211b"]},
  {id:"a4",cat:"artefacts",name:"Carved wooden mask",price:140,pat:"diamonds",c:["#4a2e1c","#d9b98a","#8a5a2b"]}
];
window.CATEGORIES = {
  jewellery:{title:"Jewellery",file:"jewellery.html",blurb:"Beaded, brass and shell pieces made by hand."},
  fabrics:{title:"Kente & Fabrics",file:"kente-fabrics.html",blurb:"Woven kente, Ankara prints and mud cloth."},
  artefacts:{title:"African Artefacts",file:"artefacts.html",blurb:"Carvings, baskets and objects for the home."}
};
