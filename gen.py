#!/usr/bin/env python3
"""Generates the static pages into ../mpese-site. Run: python3 gen.py"""
import os
OUT = os.path.dirname(os.path.abspath(__file__))
SHOP = "Mpese African Treasures"

NAV = [("index.html","Home"),("shop.html","Shop"),("jewellery.html","Jewellery"),
       ("kente-fabrics.html","Kente &amp; Fabrics"),("artefacts.html","Artefacts"),
       ("accessories.html","Accessories"),
       ("about.html","About"),("contact.html","Contact")]

def page(fname, title, desc, body):
    nav = "".join(f'<a href="{f}"{" class=\"on\"" if f==fname else ""}>{n}</a>' for f,n in NAV)
    foot_links = "".join(f'<a href="{f}">{n}</a>' for f,n in NAV[1:6])
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<link rel="stylesheet" href="css/style.css?v=@@V@@">
</head>
<body>
<header class="top"><div class="in">
  <a class="logo" href="index.html" aria-label="Mpese Afrikan Treasures, home">
    <svg class="mark" viewBox="0 0 120 120" width="46" height="46" aria-hidden="true">
      <path class="m-out" pathLength="1" d="M60 6 L114 60 L60 114 L6 60 Z"/>
      <path class="m-in" pathLength="1" d="M60 18 L102 60 L60 102 L18 60 Z"/>
      <path class="m-m" pathLength="1" d="M36 80 V46 L60 72 L84 46 V80"/>
      <path class="m-top" d="M60 24 L66 30 L60 36 L54 30 Z"/>
      <circle class="m-d d1" cx="50" cy="92" r="2.2"/><circle class="m-d d2" cx="60" cy="92" r="2.2"/><circle class="m-d d3" cx="70" cy="92" r="2.2"/>
    </svg>
    <span class="wm"><b>MPESE</b><i>AFRIKAN TREASURES</i></span>
  </a>
  <nav class="main" id="nav" aria-label="Main">{nav}</nav>
  <div class="right">
    <button class="cartbtn opencart" aria-label="Open cart"><svg class="ci" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.7l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1l1.6-7.1H6.2"/></svg><span class="cartlabel">Cart</span><span class="cartcount">0</span></button>
    <button class="burger" id="burger" aria-label="Menu" aria-expanded="false">☰</button>
  </div>
</div></header>
{body}
<footer class="site">
  <div class="in">
    <div><h4>{SHOP}</h4><p>Handcrafted jewellery, kente and fabrics, and artefacts from across Africa.</p></div>
    <div><h4>Shop</h4>{foot_links}</div>
    <div><h4>Contact</h4><a href="contact.html">Contact us</a><a href="#" data-wa="Hello {SHOP}, I have a question.">WhatsApp us</a><a href="about.html">About us</a></div>
  </div>
  <div class="copy">© <span data-year></span> {SHOP}. All rights reserved.</div>
</footer>
<a class="fab" href="#" data-wa="Hello {SHOP}, I have a question.">WhatsApp</a>

<div class="veil" id="veil"></div>
<aside class="drawer" id="drawer" aria-label="Shopping cart">
  <header><h2>Your cart</h2><button class="x" id="closeCart" aria-label="Close cart">×</button></header>
  <div class="body" id="cartBody"></div>
  <div class="foot" id="cartFoot">
    <div class="sum"><span>Subtotal</span><strong id="sub"></strong></div>
    <div class="sum sm" id="delRow" style="display:none"><span>Delivery</span><strong id="delAmt"></strong></div>
    <div class="sum" id="totRow" style="display:none"><span>Total</span><strong id="tot"></strong></div>
    <button class="btn wa block" id="checkoutBtn">Checkout</button>
    <div class="co" id="co">
      <input class="inp" id="oName" placeholder="Your name" aria-label="Your name" autocomplete="name">
      <input class="inp" id="oEmail" type="email" placeholder="Email (needed for card / mobile money)" aria-label="Email" autocomplete="email">
      <input class="inp" id="oPhone" placeholder="Phone (optional)" aria-label="Phone" autocomplete="tel">
      <textarea class="inp" id="oAddr" rows="2" placeholder="Delivery address (optional)" aria-label="Delivery address"></textarea>
      <select class="inp" id="oArea" aria-label="Delivery area"></select>
      <button class="btn block" id="payBtn" style="display:none">Pay now (card or mobile money)</button>
      <button class="btn wa block" id="placeBtn">Send order on WhatsApp</button>
      <div id="ordResult"></div>
    </div>
    <p class="small" id="payNote"></p>
  </div>
</aside>

<script>var _t=Math.floor(Date.now()/60000);document.write('<script src="js/config.js?t='+_t+'"><\\/script><script src="js/products.js?t='+_t+'"><\\/script>')</script>
<script src="js/app.js?v=@@V@@"></script>
</body>
</html>
'''

def catpage(fname, key, title, blurb):
    return page(fname, f"{title} | {SHOP}", blurb, f'''
<div class="pagehead"><div class="crumbs"><a href="index.html">Home</a> / <a href="shop.html">Shop</a> / {title}</div>
<h1>{title}</h1><p>{blurb}</p></div>
<main class="wrap" style="padding-top:34px">
  <div class="grid" id="grid" data-cat="{key}"></div>
</main>''')

_mq=''.join(f'<span>{t}<i>✦</i></span>' for t in ['Handcrafted in Africa','Pay by card or mobile money','One-of-a-kind pieces','Jewellery','Kente &amp; Fabrics','African Artefacts'])*4
HOME = f'''
<div class="herowrap"><div class="herobg" id="herobg" aria-hidden="true"></div><section class="hero">
  <div>
    <h1>Handcrafted <em>treasures</em> from across Africa</h1>
    <p>Jewellery, kente and fabrics, and artefacts chosen with care and made by skilled artisans.</p>
    <div class="cta"><a class="btn" href="shop.html">Shop the collection</a><a class="btn wa" href="#" data-wa="Hello {SHOP}, I'd like to order.">Order on WhatsApp</a></div>
  </div>
</section></div>
<script src="js/hero.js?v=@@V@@"></script>

<div class="marquee" aria-hidden="true"><div class="track">MQ</div></div>

<div class="wrap">
  <div class="sechead"><h2>Shop by category</h2></div>
  <div class="tiles">
    <a class="tile" href="jewellery.html"><div class="art" data-art="j1"></div><h3>Jewellery</h3><span>Explore →</span></a>
    <a class="tile" href="kente-fabrics.html"><div class="art" data-art="f1"></div><h3>Kente &amp; Fabrics</h3><span>Explore →</span></a>
    <a class="tile" href="artefacts.html"><div class="art" data-art="a1"></div><h3>African Artefacts</h3><span>Explore →</span></a>
    <a class="tile" href="accessories.html"><div class="art" data-art="s1"></div><h3>Accessories &amp; Footwear</h3><span>Explore →</span></a>
  </div>

  <div class="sechead"><h2>Featured pieces</h2></div>
  <div class="grid" id="featured"></div>
  <p class="note"><a class="btn ghost" href="shop.html">View all products</a></p>

  <div class="sechead"><h2>How to order</h2><p>Pay securely by card or mobile money. No account needed.</p></div>
  <div class="steps">
    <div><b>1</b><h3>Choose</h3><p>Browse the shop, pick your size if needed, and add your favourites to the cart.</p></div>
    <div><b>2</b><h3>Pay online</h3><p>Open your cart, tap Checkout, choose your delivery area, then tap Pay now to pay by card or mobile money.</p></div>
    <div><b>3</b><h3>We deliver</h3><p>Once your payment is received, we confirm your order and arrange delivery. Prefer to chat first? You can also send your order on WhatsApp.</p></div>
  </div>
</div>

<section class="story">
  <div class="in"><h2>Made by hand, chosen with care</h2>
  <p>{SHOP} brings together the work of artisans whose skills have been passed down through generations. We believe beautiful things should be made well and kept for a long time.</p>
  <p style="margin-top:26px"><a class="btn ghost" href="about.html">Our story</a></p></div>
</section>'''.replace('MQ',_mq)

SHOP_PAGE = page("shop.html", f"Shop all products | {SHOP}", "Browse all jewellery, kente and fabrics, and African artefacts.", '''
<div class="pagehead"><div class="crumbs"><a href="index.html">Home</a> / Shop</div><h1>Shop all products</h1><p>Every piece is one of a kind or made in small batches.</p></div>
<main class="wrap" style="padding-top:34px">
  <div class="filters" id="filters">
    <button class="on" data-c="all">All</button><button data-c="jewellery">Jewellery</button>
    <button data-c="fabrics">Kente &amp; Fabrics</button><button data-c="artefacts">Artefacts</button><button data-c="accessories">Accessories &amp; Footwear</button>
  </div>
  <div class="grid" id="grid" data-cat="all"></div>
</main>''')

ABOUT = page("about.html", "About us | Mpɛsɛ Afrikan Treasures", "Where African heritage meets timeless elegance. The story, sourcing, mission and promise of Mpɛsɛ Afrikan Treasures.", '''
<div class="pagehead"><div class="crumbs"><a href="index.html">Home</a> / About</div><h1>MPƐSƐ AFRIKAN TREASURES</h1><p>Where African Heritage Meets Timeless Elegance.</p></div>
<section class="founder wrap">
  <figure class="fphoto"><div class="pic"><img src="images/about.jpg" alt="The founder of Mpɛsɛ Afrikan Treasures, wearing a green and gold hand-woven smock and a brass ankh pendant" width="1000" height="1387" loading="eager"></div><figcaption>The Founder</figcaption></figure>
  <div class="ftext">
  <p>MPƐSƐ AFRIKAN TREASURES was born from a deep love for African culture, identity, creativity and heritage.</p>
  <p>I believe that African products are more than beautiful objects. They carry stories, traditions, memories and the wisdom of generations. From the colourful patterns of Kente to the beauty of handcrafted jewellery and traditional artefacts, every piece represents a part of our rich cultural identity.</p>
  <p>As the founder of MPƐSƐ AFRIKAN TREASURES, my vision is to share the beauty of African craftsmanship with the world. I want to create a place where people can discover, appreciate and connect with the richness of our heritage.</p>
  </div>
</section>
<div class="prose">
  <h2>How We Source Our Products</h2>
  <p>We believe that every treasure should have a story.</p>
  <p>Our sourcing journey focuses on discovering beautiful African products through local artisans, traditional craft makers, weaving communities and trusted suppliers.</p>
  <p>We pay special attention to:</p>
  <ul class="pillars">
    <li><b>Authenticity:</b> Celebrating products inspired by genuine African traditions and cultural designs.</li>
    <li><b>Craftsmanship:</b> Appreciating the creativity, skill and dedication behind handmade pieces.</li>
    <li><b>Cultural meaning:</b> Highlighting the stories, symbols and traditions connected to African heritage.</li>
    <li><b>Quality:</b> Selecting products with care, beauty and lasting value.</li>
  </ul>
  <p>We are especially proud of Ghana's rich artistic traditions, including the celebrated Kente weaving heritage of Bonwire and the symbolic beauty of Adinkra.</p>
  <h2>Our Mission</h2>
  <p>Our mission is to bring African culture closer to the world by celebrating its artistry, supporting appreciation for traditional craftsmanship and making African heritage treasures accessible to people everywhere.</p>
  <h2>Our Promise</h2>
</div>
<section class="story" style="margin-top:30px"><div class="vals" style="margin-top:0">
  <div><h3>Every product tells a story.</h3></div>
  <div><h3>Every pattern carries meaning.</h3></div>
  <div><h3>Every treasure reflects a legacy.</h3></div>
</div>
<div class="in" style="margin-top:50px"><p style="color:#f6edd9;font-family:'Cormorant Garamond',Georgia,serif;font-size:1.5rem;letter-spacing:.04em;margin:0">MPƐSƐ AFRIKAN TREASURES</p><p style="margin-top:6px">More Than Products. A Legacy of Culture.</p></div>
</section>''')

CONTACT = page("contact.html", f"Contact us | {SHOP}", f"Contact {SHOP} or order by WhatsApp.", f'''
<div class="pagehead"><div class="crumbs"><a href="index.html">Home</a> / Contact</div><h1>Contact us</h1><p>The fastest way to reach us, and to order, is WhatsApp.</p></div>
<section class="visit" id="setup">
  <div>
    <h2>Find us</h2>
    <p><a class="btn wa" href="#" data-wa="Hello {SHOP}, I'd like to ask about your products.">Chat on WhatsApp</a></p>
    <dl>
      <dt>Address</dt><dd data-cfg="address"></dd>
      <dt>Hours</dt><dd data-cfg="hours"></dd>
      <dt>Phone</dt><dd data-cfg="phone"></dd>
      <dt>Email</dt><dd data-cfg="email"></dd>
    </dl>
  </div>
  <form id="contactForm">
    <h2>Send a message</h2>
    <input class="inp" id="cName" placeholder="Your name" aria-label="Your name" required autocomplete="name">
    <textarea class="inp" id="cMsg" rows="5" placeholder="How can we help?" aria-label="Message" required></textarea>
    <button class="btn" type="submit">Prepare message</button>
    <div id="cOut" class="small"></div>
  </form>
</section>''')

pages = {
  "index.html": page("index.html", f"{SHOP} | African jewellery, kente and artefacts", f"{SHOP}: handcrafted jewellery, kente and fabrics, and African artefacts. Pay securely by card or mobile money.", HOME),
  "shop.html": SHOP_PAGE,
  "jewellery.html": catpage("jewellery.html","jewellery","Jewellery","Beaded, brass and shell pieces made by hand."),
  "kente-fabrics.html": catpage("kente-fabrics.html","fabrics","Kente & Fabrics","Woven kente, Ankara prints and mud cloth."),
  "artefacts.html": catpage("artefacts.html","artefacts","African Artefacts","Carvings, baskets and objects for the home."),
  "accessories.html": catpage("accessories.html","accessories","Accessories & Footwear","Beaded slippers, sandals, hats and bags."),
  "about.html": ABOUT,
  "contact.html": CONTACT,
}
for name, html in pages.items():
    import time
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(html.replace("@@V@@", str(int(time.time()))))
print("wrote", len(pages), "pages")
