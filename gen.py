#!/usr/bin/env python3
"""Generates the static pages into ../mpese-site. Run: python3 gen.py"""
import os
OUT = os.path.dirname(os.path.abspath(__file__))
SHOP = "Mpese African Treasures"

NAV = [("index.html","Home"),("shop.html","Shop"),("jewellery.html","Jewellery"),
       ("kente-fabrics.html","Kente &amp; Fabrics"),("artefacts.html","Artefacts"),
       ("about.html","About"),("contact.html","Contact")]

def page(fname, title, desc, body):
    nav = "".join(f'<a href="{f}"{" class=\"on\"" if f==fname else ""}>{n}</a>' for f,n in NAV)
    foot_links = "".join(f'<a href="{f}">{n}</a>' for f,n in NAV[1:5])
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
    <button class="btn wa block" id="checkoutBtn">Checkout</button>
    <div class="co" id="co">
      <input class="inp" id="oName" placeholder="Your name" aria-label="Your name" autocomplete="name">
      <input class="inp" id="oEmail" type="email" placeholder="Email (needed for card / mobile money)" aria-label="Email" autocomplete="email">
      <input class="inp" id="oPhone" placeholder="Phone (optional)" aria-label="Phone" autocomplete="tel">
      <textarea class="inp" id="oAddr" rows="2" placeholder="Delivery address (optional)" aria-label="Delivery address"></textarea>
      <button class="btn block" id="payBtn" style="display:none">Pay now (card or mobile money)</button>
      <button class="btn wa block" id="placeBtn">Send order on WhatsApp</button>
      <div id="ordResult"></div>
    </div>
    <p class="small" id="payNote"></p>
  </div>
</aside>

<script src="js/config.js?v=@@V@@"></script>
<script src="js/products.js?v=@@V@@"></script>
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

_mq=''.join(f'<span>{t}<i>✦</i></span>' for t in ['Handcrafted in Africa','Order on WhatsApp','One-of-a-kind pieces','Jewellery','Kente &amp; Fabrics','African Artefacts'])*4
HOME = f'''
<div class="herowrap"><section class="hero">
  <div>
    <h1>Handcrafted <em>treasures</em> from across Africa</h1>
    <p>Jewellery, kente and fabrics, and artefacts chosen with care and made by skilled artisans.</p>
    <div class="cta"><a class="btn" href="shop.html">Shop the collection</a><a class="btn wa" href="#" data-wa="Hello {SHOP}, I'd like to order.">Order on WhatsApp</a></div>
  </div>
  <div class="heroart" data-art="x" data-pat="diamonds" data-c="#a8512f,#efe6d6,#1f3b2d"></div>
</section></div>

<div class="marquee" aria-hidden="true"><div class="track">MQ</div></div>

<div class="wrap">
  <div class="sechead"><h2>Shop by category</h2></div>
  <div class="tiles">
    <a class="tile" href="jewellery.html"><div class="art" data-art="j1"></div><h3>Jewellery</h3><span>Explore →</span></a>
    <a class="tile" href="kente-fabrics.html"><div class="art" data-art="f1"></div><h3>Kente &amp; Fabrics</h3><span>Explore →</span></a>
    <a class="tile" href="artefacts.html"><div class="art" data-art="a1"></div><h3>African Artefacts</h3><span>Explore →</span></a>
  </div>

  <div class="sechead"><h2>Featured pieces</h2></div>
  <div class="grid" id="featured"></div>
  <p class="note"><a class="btn ghost" href="shop.html">View all products</a></p>

  <div class="sechead"><h2>How to order</h2><p>Simple, personal, and no account needed.</p></div>
  <div class="steps">
    <div><b>1</b><h3>Choose</h3><p>Browse the shop and add your favourites to the cart.</p></div>
    <div><b>2</b><h3>Send on WhatsApp</h3><p>One tap sends your order to us, ready written.</p></div>
    <div><b>3</b><h3>We confirm</h3><p>We confirm stock, delivery and payment with you directly.</p></div>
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
    <button data-c="fabrics">Kente &amp; Fabrics</button><button data-c="artefacts">Artefacts</button>
  </div>
  <div class="grid" id="grid" data-cat="all"></div>
</main>''')

ABOUT = page("about.html", f"About us | {SHOP}", f"The story behind {SHOP}.", f'''
<div class="pagehead"><div class="crumbs"><a href="index.html">Home</a> / About</div><h1>About us</h1></div>
<div class="prose">
  <p>{SHOP} brings together the work of artisans whose skills have been passed down through generations. We believe beautiful things should be made well, bought thoughtfully and kept for a long time.</p>
  <h2>Our story</h2>
  <p>[Replace this with your own story: who you are, how the shop began, and where your pieces come from.]</p>
  <h2>How we source</h2>
  <p>[Tell customers about the makers, cooperatives or markets you work with, and how you make sure they are paid fairly.]</p>
</div>
<section class="story" style="margin-top:70px"><div class="vals" style="margin-top:0">
  <div><h3>Handmade</h3><p>Woven, carved and beaded by hand.</p></div>
  <div><h3>Fairly sourced</h3><p>Working directly with makers.</p></div>
  <div><h3>Made to last</h3><p>Natural materials and honest craft.</p></div>
</div></section>''')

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
  "index.html": page("index.html", f"{SHOP} | African jewellery, kente and artefacts", f"{SHOP}: handcrafted jewellery, kente and fabrics, and African artefacts. Order easily on WhatsApp.", HOME),
  "shop.html": SHOP_PAGE,
  "jewellery.html": catpage("jewellery.html","jewellery","Jewellery","Beaded, brass and shell pieces made by hand."),
  "kente-fabrics.html": catpage("kente-fabrics.html","fabrics","Kente & Fabrics","Woven kente, Ankara prints and mud cloth."),
  "artefacts.html": catpage("artefacts.html","artefacts","African Artefacts","Carvings, baskets and objects for the home."),
  "about.html": ABOUT,
  "contact.html": CONTACT,
}
for name, html in pages.items():
    import time
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(html.replace("@@V@@", str(int(time.time()))))
print("wrote", len(pages), "pages")
