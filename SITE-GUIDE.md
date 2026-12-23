# Mpese African Treasures website

A simple multi-page website: Home, Shop, Jewellery, Kente & Fabrics, African Artefacts, About, Contact, with a cart and WhatsApp ordering. Works on phones and computers.

## 1. Add your details (do this first)
Open `js/config.js` and fill in:
- `whatsapp` : your number, digits only, with country code (e.g. `233201234567`)
- `email`, `phone`, `address`, `hours`, `currency`

Until the WhatsApp number is set, the order buttons send people to the Contact page.

## 2. Add your products
Open `js/products.js`. Each product is one line. Change the name and price, add or delete lines.
- `cat` decides which page it shows on: `jewellery`, `fabrics` or `artefacts`.
- To use a real photo: upload it into an `images/` folder and add `image:"images/my-photo.jpg"` to the product line.

## 3. Edit the text
About page text is in `gen.py` (search for "Replace this"). After editing, run `python3 gen.py` to rebuild the pages. If you don't use Python, you can edit `about.html` and the other .html files directly instead.

## 4. Put it on GitHub and make it live (GitHub Pages)
1. On github.com click **New repository**. Name it e.g. `mpese-african-treasures`. Make it **Public**.
2. Click **uploading an existing file** and drag in everything from this folder (including the `css`, `js` folders and the `.nojekyll` file). Click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment" choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
4. After about a minute your site is live at `https://YOUR-USERNAME.github.io/mpese-african-treasures/`.

## 5. Your own web address (optional)
Buy a domain (e.g. mpeseafricantreasures.com), then in Settings → Pages enter it under **Custom domain** and follow GitHub's DNS instructions.

## How ordering works
Customers add items to the cart and tap **Order on WhatsApp**. The order is written for them and opens in WhatsApp to your number. You confirm stock, delivery and payment with them there. There is no online card payment.

## Paystack payments
1. In your Paystack dashboard go to Settings → API Keys & Webhooks and copy your **Public key** (starts `pk_test_` for testing or `pk_live_` for real money).
2. Paste it into `paystackKey` in `js/config.js`. Never paste your Secret key anywhere on this site.
3. Keep `paystackCurrency` as `GHS` for Ghana. Prices on the site are shown in the `currency` symbol (GH₵).
4. A "Pay now (card or mobile money)" button then appears at checkout. Test with a `pk_test_` key first.
5. Each payment shows in your Paystack dashboard with the customer's name, phone, address and items. Check that the amount matches the order before you deliver.

## Search, quick view, delivery and badges
- **Search and sort** appear above the products on the Shop and category pages.
- **Quick view**: tap a photo or name. Shoes, rings and clothes ask for a size automatically. Add `sizes:["S","M"]` or `desc:"..."` to a product line to customise.
- **Badges**: add `badge:"new"`, `badge:"sale"` (with `oldPrice:150`) or `badge:"sold"` to a product line in js/products.js.
- **Delivery fees**: edit the `delivery` list in js/config.js (fees are samples). `fee:null` means you quote it on WhatsApp.

## Getting found on Google
1. **Google Business Profile** (free, most important for local search): go to business.google.com, add "Mpese African Treasures", choose a shop category, add your address, phone +233 59 782 2617, hours (every day 9am to 8:30pm), photos and your website link. Google will ask you to verify (usually a postcard, call or video).
2. **Search Console** (free): go to search.google.com/search-console, add your website address, verify it, then submit `sitemap.xml`. The site already publishes a sitemap, `robots.txt` and shop details for Google.
3. **Visitor statistics** (optional): create a Google Analytics account, copy the ID that looks like `G-XXXXXXXXXX`, and paste it in `gaId` in js/config.js.

## Customer reviews
Add real reviews (with the customer's permission) to the `reviews` list in js/config.js. The "What our customers say" section on the Home page appears automatically once there is at least one.

## Delivery, returns and privacy page
policies.html holds your delivery, returns (7 days, 48 hours for damaged items) and privacy text. Check it matches how you really work, and tell me if you want any rule changed.
