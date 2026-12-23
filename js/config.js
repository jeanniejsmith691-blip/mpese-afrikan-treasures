/* ===== SHOP SETTINGS: edit these ===== */
window.CONFIG = {
  shopName: "Mpese African Treasures",
  currency: "GH₵",       // symbol shown on prices
  whatsapp: "233597822617",   // digits only, with country code
  email: "kofimpese8@gmail.com",
  phone: "+233 59 782 2617",
  address: "Your shop address here",
  hours: "Mon to Sat, 9am to 6pm",
  imageExt: "jpg",       // photos in the images/ folder named by product code, e.g. images/j1.jpg
  instagram: "",         // full link, optional
  facebook: "",          // full link, optional
  paystackKey: "pk_live_72403d03616d67a248585cc731e2017384ed4b81",       // your Paystack PUBLIC key (starts pk_live_ or pk_test_). Never put your secret key here.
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
  shipping: "Delivery cost and time are confirmed with you on WhatsApp before you pay."
};
