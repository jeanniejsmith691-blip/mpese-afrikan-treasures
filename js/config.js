/* ===== SHOP SETTINGS: edit these ===== */
window.CONFIG = {
  shopName: "Mpese African Treasures",
  currency: "GH₵",       // symbol shown on prices
  whatsapp: "233597822617",   // digits only, with country code
  email: "kofimpese8@gmail.com",
  phone: "+233 59 782 2617",
  address: "Your shop address here",
  hours: "Every day, 9am to 8:30pm",
  imageExt: "jpg",       // photos in the images/ folder named by product code, e.g. images/j1.jpg
  instagram: "",         // full link, optional
  facebook: "",          // full link, optional
  paystackKey: "pk_live_72403d03616d67a248585cc731e2017384ed4b81",       // your Paystack PUBLIC key (starts pk_live_ or pk_test_). Never put your secret key here.
  // Test key (starts with pk_test_). Safe to keep here. It is used ONLY when the site is opened with ?paytest=1 on the end of the address.
  paystackTestKey: "pk_test_d74b944b6b32692a24dca105a974e700fceaa572",
  paystackCurrency: "GHS", // GHS for Ghana. Must match your Paystack account.
  // Delivery choices shown at checkout. fee = price in GH₵. Use fee:null for "we quote you on WhatsApp".
  // These fees are SAMPLES. Change them to your real delivery prices.
  delivery: [
    {name:"Pick up in shop", fee:0},
    {name:"Accra delivery", fee:30},
    {name:"Kumasi delivery", fee:45},
    {name:"Other regions in Ghana", fee:60},
    {name:"Outside Ghana (we quote you on WhatsApp)", fee:null}
  ],
  // Customer reviews shown on the Home page. Only add REAL reviews from real customers (with their permission).
  // rating is the stars the customer gave, from 1 to 5 (leave it out to show no stars).
  // The section stays hidden while this list is empty. Example line:
  //   {name:"Ama K.", rating:5, place:"Accra", text:"The kente is beautiful and arrived fast."},
  // Optional: your Google review link (Google Business Profile > Get more reviews). Adds a "Review us on Google" button.
  googleReviewUrl: "https://g.page/r/CW2zzzgh6ifHEBM/review",
  reviews: [{name:"Joseph Silade", rating:5, place:"Kumasi", text:"The kente is Authentic, beautiful and arrived on time."},
    {name:"Sarah Sackey", rating:5, place:"Cape Coast", text:"My shopping experience with MPƐSƐ AFRIKAN TREASURES was wonderful. From discovering the collection to receiving my order, I appreciated the attention given to the products and their presentation. The piece I purchased was beautiful and carried the cultural elegance I was looking for. I am very happy with my purchase.."},
    {name:"Ceyon Frank", rating:5, place:"London", text:"I purchased from MPƐSƐ AFRIKAN TREASURES because I wanted something that represented our culture and identity. I am glad I made that decision. My purchase reminds me of the beauty of our traditions, and I love having something that reflects where we come from"},
    {name:"Vera Amankwah", rating:5, place:"Accra", text:"I have bought many beautiful things over the years, but this purchase feels different. It is not simply about owning something attractive; it is about appreciating the culture, creativity and stories behind African products. I am proud of my purchase and look forward to shopping here again."}
],
  // SAMPLE reviews (made-up text). They are NEVER shown to customers.
  // To preview the layout privately, open: your-site/index.html?preview=reviews
  // When you have real reviews, copy these lines into the reviews list above and replace the words and names.
  sampleReviews: [
    {name:"First name", rating:5, place:"Accra", text:"Write your customer's own words here. For example: The kente is beautiful and arrived on time."},
    {name:"First name", rating:5, place:"Kumasi", text:"Write the second customer's words here. For example: Lovely quality, exactly like the photos."},
    {name:"First name", rating:5, place:"London", text:"Write the third customer's words here. For example: Great service, and the brass ring fits perfectly."}
  ],
  // Optional: Google Analytics ID (looks like G-XXXXXXXXXX). Leave "" to switch analytics off.
  gaId: "",
  // Optional: show overseas customers approximate prices in US dollars (display only).
  // Paystack Ghana accounts always charge and pay you in GH₵. The customer's bank converts the cedis amount.
  // To use it: set enabled:true and rate = how many GH₵ equal 1 US dollar (update when the cedi moves).
  // While enabled is false the currency switch stays hidden.
  usd: { enabled: false, rate: 0 },
  // Optional: link to your WhatsApp Channel (https://whatsapp.com/channel/...) for new-arrival updates.
  // Leave "" and customers will message you to be added to your broadcast list instead.
  whatsappChannel: "",
  shipping: "Delivery cost and time are confirmed with you on WhatsApp before you pay."
};
