window.SAWAI_SHOP_CONFIG = Object.freeze({
  whatsappNumber: "918799914640",
  executives: [
    { name: "Gauri Ganesh Uphale", role: "Shop Executive", phone: "918329094957" },
    { name: "Vinod Suresh Khopade", role: "Shop Executive", phone: "918380990923" }
  ]
});

window.SAWAI_PRODUCT_CATEGORIES = Object.freeze([
  { id: "basic", label: "प्रीमियम मसाले" },
  { id: "special", label: "स्पाईस मिक्स मसाले" },
  { id: "misal", label: "मिसळ मसाला" },
  { id: "veg-masala", label: "व्हेज मसाला" },
  { id: "savji", label: "सावजी मसाले" },
  { id: "varhadi", label: "वऱ्हाडी मसाले" },
  { id: "whole", label: "अख्खे मसाले" },
  { id: "ground", label: "पावडर मसाले" },
  { id: "kitchen", label: "चटण्या व स्वयंपाक साहित्य" },
  { id: "other", label: "इतर उत्पादने" }
]);

window.SAWAI_BRANDS = Object.freeze([
  "Sawai",
  "Shreya",
  "Sohum",
  "Gajraj",
  "Rasoi",
  "Assal Kokani",
  "Dedhia",
  "Kairi",
  "Khajur",
  "Kokum",
  "MTR",
  "Papad",
  "Syrup"
]);

window.SAWAI_MENU_SECTIONS = Object.freeze([
  { id: "premium", label: "प्रीमियम मसाले" },
  { id: "kolhapuri", label: "कोल्हापुरी मसाले" },
  { id: "malvani", label: "मालवणी मसाले" },
  { id: "khandeshi", label: "खान्देशी मसाले" },
  { id: "savji", label: "सावजी मसाले" },
  { id: "varhadi", label: "वऱ्हाडी मसाले" },
  { id: "mumbai", label: "मुंबई मसाले" },
  { id: "dhangari", label: "धनगरी मसाले" },
  { id: "misal", label: "मिसळ मसाला" },
  { id: "agri", label: "आगरी मसाले" },
  { id: "veg-special", label: "व्हेज मसाला" },
  { id: "vatan", label: "वाटण" },
  { id: "chutneys", label: "चटणी व ठेचा" },
  { id: "pickles", label: "लोणची" },
  { id: "papad", label: "उडीद पापड" },
  { id: "gift-boxes", label: "सवाई गिफ्ट बॉक्स" },
  { id: "soham", label: "सोहम" },
  { id: "shreya", label: "श्रेया" },
  { id: "gajraj", label: "गजराज" },
  { id: "rasoi-magic", label: "रसोई मॅजिक" },
  { id: "konkani", label: "अस्सल कोकणी" },
  { id: "dedhiya", label: "देढिया" },
  { id: "syrups-beverages", label: "सरबत, पन्हे व आगळ" },
  { id: "other", label: "इतर उत्पादने" }
]);

function getMenuSectionId(baseId, category) {
  if (category === "Sohum") return "soham";
  if (category === "Shreya") return "shreya";
  if (category === "Gajraj") return "gajraj";
  if (category === "Rasoi") return "rasoi-magic";
  if (category === "basic" || category === "ground" || category === "whole") return "premium";
  if (category === "misal" || category === "मिसळ मसाला" || baseId.includes("misal")) return "misal";
  if (
    category === "veg-masala" ||
    category === "व्हेज मसाला" ||
    category === "व्हेज बिर्याणी मसाला" ||
    baseId === "vegetable-biryani-masala" ||
    baseId === "kolhapuri-akha-masur" ||
    baseId === "kolhapuri-akkha-masoor" ||
    baseId === "kolhapuri-bharli-vangi" ||
    baseId === "khandeshi-shevbhaji" ||
    baseId === "mumbai-pavbhaji-masala"
  ) {
    return "veg-special";
  }
  if (baseId.startsWith("kolhapuri-") && baseId !== "kolhapuri-thecha") return "kolhapuri";
  if (baseId.startsWith("malvani-")) return "malvani";
  if (baseId.startsWith("khandeshi-")) return "khandeshi";
  if (category === "savji" || category === "सावजी" || category === "सावजी मसाले" || baseId.startsWith("savji-")) return "savji";
  if (category === "varhadi" || category === "वऱ्हाडी" || category === "वर्हाडी" || category === "वऱ्हाडी मसाले" || baseId.startsWith("varhadi-")) return "varhadi";
  if (baseId.startsWith("mumbai-")) return "mumbai";
  if (baseId.startsWith("dhangari-")) return "dhangari";
  if (baseId.startsWith("agri-")) return "agri";
  if (baseId.startsWith("maharashtrian-")) return "vatan";
  if (baseId.startsWith("shreya-")) return "shreya";
  if (baseId.endsWith("-chutney") || baseId === "kolhapuri-thecha") return "chutneys";
  if (baseId.endsWith("-pickle") || baseId === "sawai-mango-pickle-masala") return "pickles";
  if (baseId.startsWith("sawai-")) return "gift-boxes";
  if (baseId.startsWith("soham-")) return "soham";
  if (baseId.endsWith("-papad")) return "papad";
  if (baseId.startsWith("gajraj-")) return "gajraj";
  if (baseId.startsWith("rasoi-magic-")) return "rasoi-magic";
  if (baseId.startsWith("konkani-")) return "konkani";
  if (baseId.startsWith("dedhiya-")) return "dedhiya";
  if (baseId.startsWith("kairi-") || baseId.startsWith("kokum-") || baseId.startsWith("syrup-")) return "syrups-beverages";
  return "other";
}

const categoryDescriptions = {
  basic: "सवाई मेनूमधील मूलभूत मसाला.",
  special: "सवाई मेनूमधील प्रादेशिक मसाला.",
  misal: "सवाई मेनूमधील अस्सल मिसळ मसाला.",
  "veg-masala": "सवाई मेनूमधील अस्सल व्हेज मसाला.",
  savji: "सवाई मेनूमधील अस्सल सावजी मसाला.",
  varhadi: "सवाई मेनूमधील अस्सल वऱ्हाडी मसाला.",
  whole: "सवाई मेनूमध्ये नमूद केलेला अख्खा मसाला.",
  ground: "सवाई मेनूमध्ये नमूद केलेला पावडर मसाला.",
  kitchen: "सवाई मेनूमधील चटणी, लोणचे किंवा स्वयंपाक साहित्य.",
  other: "सवाई मेनूमधील इतर ब्रँड किंवा उत्पादन."
};

// Complete 110 grouped products / 156 MRP-priced variants matching sawai_156_mrp_catalog.json
const mrpCatalogEntries = [
  {
    baseId: "cumin-whole",
    brand: "Sawai",
    name: "जीरे",
    englishName: "Sawai Jeera",
    category: "whole",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 61, price: 61 }]
  },
  {
    baseId: "cumin-powder",
    brand: "Sawai",
    name: "जीरे पावडर",
    englishName: "Sawai Jeera Powder",
    category: "ground",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 63, price: 63 }]
  },
  {
    baseId: "mustard-seeds",
    brand: "Sawai",
    name: "मोहरी",
    englishName: "Sawai Mohari",
    category: "whole",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 25, price: 25 }]
  },
  {
    baseId: "chilli-lemon-pickle",
    brand: "Sawai",
    name: "सवाई मिरची लिंबू लोणचे",
    englishName: "Sawai Pickle Chilli Lime",
    category: "kitchen",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [
      { size: "200 GM Jar", mrp: 70, price: 70 },
      { size: "350 GM Jar", mrp: 120, price: 120 },
      { size: "500 GM Jar", mrp: 150, price: 150 }
    ]
  },
  {
    baseId: "green-chilli-pickle",
    brand: "Sawai",
    name: "सवाई हिरवी मिरची लोणचे",
    englishName: "Sawai Pickle Green Chilli",
    category: "kitchen",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "200 GM", mrp: 70, price: 70 }]
  },
  {
    baseId: "lemon-pickle",
    brand: "Sawai",
    name: "सवाई लिंबू लोणचे",
    englishName: "Sawai Pickle Lime",
    category: "kitchen",
    image: "assets/products/lime-pickle.png",
    available: true,
    variants: [
      { size: "350 GM Jar", mrp: 120, price: 120 },
      { size: "200 GM Jar", mrp: 70, price: 70 },
      { size: "500 GM Jar", mrp: 150, price: 150 }
    ]
  },
  {
    baseId: "mango-pickle",
    brand: "Sawai",
    name: "सवाई आंबा लोणचे",
    englishName: "Sawai Pickle Mango",
    category: "kitchen",
    image: "assets/products/mango-pickle.png",
    available: true,
    variants: [
      { size: "200 GM Jar", mrp: 70, price: 70 },
      { size: "350 GM Jar", mrp: 100, price: 100 },
      { size: "500 GM Jar", mrp: 150, price: 150 }
    ]
  },
  {
    baseId: "sweet-lemon-pickle",
    brand: "Sawai",
    name: "सवाई गोड लिंबू लोणचे",
    englishName: "Sawai Pickle Sweet Lime",
    category: "kitchen",
    image: "assets/products/sweet-lime-pickle.png",
    available: true,
    variants: [
      { size: "200 GM Jar", mrp: 75, price: 75 },
      { size: "350 GM Jar", mrp: 125, price: 125 },
      { size: "500 GM Jar", mrp: 160, price: 160 }
    ]
  },
  {
    baseId: "sweet-mango-pickle",
    brand: "Sawai",
    name: "सवाई गोड आंबा लोणचे",
    englishName: "Sawai Pickle Sweet Mango",
    category: "kitchen",
    image: "assets/products/sweet-mango-pickle.png",
    available: true,
    variants: [
      { size: "200 GM Jar", mrp: 75, price: 75 },
      { size: "350 GM Jar", mrp: 125, price: 125 },
      { size: "500 GM Jar", mrp: 150, price: 150 }
    ]
  },
  {
    baseId: "agri-mutton-rassa",
    brand: "Sawai",
    name: "सवाई आगरी मटण रस्सा मसाला",
    englishName: "Sawai Agri Mutton Rassa Masala",
    category: "special",
    image: "assets/products/agri-mutton-rassa-masala.png",
    available: true,
    variants: [{ size: "25 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "dhangari-mutton-kalvan",
    brand: "Sawai",
    name: "सवाई धनगरी मटण कालवण मसाला",
    englishName: "Sawai Dhangari Mutton Kalwan Masala",
    category: "special",
    image: "assets/products/dhangari-mutton-kalwan-masala.jpg",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 473, price: 473 }
    ]
  },
  {
    baseId: "sawai-gift-box-non-veg-large",
    brand: "Sawai",
    name: "सवाई नॉन-व्हेज गिफ्ट बॉक्स (मोठा)",
    englishName: "Sawai Gift Box Non Veg Large",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "Standard", mrp: 549, price: 549 }]
  },
  {
    baseId: "sawai-gift-box-non-veg-small",
    brand: "Sawai",
    name: "सवाई नॉन-व्हेज गिफ्ट बॉक्स (लहान)",
    englishName: "Sawai Gift Box Non Veg Small",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "Standard", mrp: 349, price: 349 }]
  },
  {
    baseId: "sawai-gift-box-veg-large",
    brand: "Sawai",
    name: "सवाई व्हेज गिफ्ट बॉक्स (मोठा)",
    englishName: "Sawai Gift Box Veg Large",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "Standard", mrp: 549, price: 549 }]
  },
  {
    baseId: "sawai-gift-box-veg-small",
    brand: "Sawai",
    name: "सवाई व्हेज गिफ्ट बॉक्स (लहान)",
    englishName: "Sawai Gift Box Veg Small",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "Standard", mrp: 349, price: 349 }]
  },
  {
    baseId: "khandeshi-chicken-rassa",
    brand: "Sawai",
    name: "सवाई खान्देशी चिकन रस्सा मसाला",
    englishName: "Sawai Khandeshi Chicken Rassa Masala",
    category: "special",
    image: "assets/products/khandeshi-chicken-rassa-masala.png",
    available: true,
    variants: [{ size: "25 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "khandeshi-mutton-rassa",
    brand: "Sawai",
    name: "सवाई खान्देशी मटण रस्सा मसाला",
    englishName: "Sawai Khandeshi Mutton Rassa Masala",
    category: "special",
    image: "assets/products/khandeshi-mutton-rassa-masala.png",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 473, price: 473 }
    ]
  },
  {
    baseId: "khandeshi-shevbhaji",
    brand: "Sawai",
    name: "सवाई खान्देशी शेवभाजी मसाला",
    englishName: "Sawai Khandeshi Shev Bhaji Masala",
    category: "special",
    image: "assets/products/khandeshi-shev-bhaji-masala.png",
    available: true,
    variants: [{ size: "25 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "kolhapuri-akha-masur",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी अख्खा मसूर मसाला",
    englishName: "Sawai Kolhapuri Akkha Masoor Masala",
    category: "special",
    image: "assets/products/kolhapuri-akkha-masoor-masala.jpg",
    available: true,
    variants: [{ size: "25 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "kolhapuri-anda-rassa",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी अंडा रस्सा मसाला",
    englishName: "Sawai Kolhapuri Andda Rassa Masala",
    category: "special",
    image: "assets/products/kolhapuri-anda-rassa-masala.jpg",
    available: true,
    variants: [{ size: "25 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "kolhapuri-bharli-vangi",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी भरली वांगी मसाला",
    englishName: "Sawai Kolhapuri Bharli Wangi Masala",
    category: "special",
    image: "assets/products/kolhapuri-bharali-wangi-masala.jpg",
    available: true,
    variants: [{ size: "25 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "kolhapuri-chicken-biryani",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी चिकन बिर्याणी मसाला",
    englishName: "Sawai Kolhapuri Chicken Biryani Masala",
    category: "special",
    image: "assets/products/kolhapuri-chicken-biryani-masala.jpg",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 600, price: 600 }
    ]
  },
  {
    baseId: "kolhapuri-chicken-rassa",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी चिकन रस्सा मसाला",
    englishName: "Sawai Kolhapuri Chicken Rassa Masala",
    category: "special",
    image: "assets/products/kolhapuri-chicken-rassa-masala.jpg",
    available: true,
    variants: [
      { size: "200 GM", mrp: 200, price: 200 },
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 500, price: 500 }
    ]
  },
  {
    baseId: "kolhapuri-chicken-sukka",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी चिकन सुक्का मसाला",
    englishName: "Sawai Kolhapuri Chicken Sukka Masala",
    category: "special",
    image: "assets/products/kolhapuri-chicken-sukka-masala.jpg",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 420, price: 420 }
    ]
  },
  {
    baseId: "kolhapuri-misal",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी मिसळ मसाला",
    englishName: "Sawai Kolhapuri Misal Rassa Masala",
    category: "special",
    image: "assets/products/kolhapuri-misal-rassa-masala.jpg",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 360, price: 360 }
    ]
  },
  {
    baseId: "kolhapuri-mutton-biryani",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी मटण बिर्याणी मसाला",
    englishName: "Sawai Kolhapuri Mutton Biryani Masala",
    category: "special",
    image: "assets/products/kolhapuri-mutton-biryani-masala.jpg",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 600, price: 600 }
    ]
  },
  {
    baseId: "kolhapuri-mutton-rassa",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी मटण रस्सा मसाला",
    englishName: "Sawai Kolhapuri Mutton Rassa Masala",
    category: "special",
    image: "assets/products/kolhapuri-mutton-rassa-masala.jpg",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 500, price: 500 },
      { size: "200 GM", mrp: 200, price: 200 }
    ]
  },
  {
    baseId: "kolhapuri-mutton-sukka",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी मटण सुक्का मसाला",
    englishName: "Sawai Kolhapuri Mutton Sukka Masala",
    category: "special",
    image: "assets/products/kolhapuri-mutton-sukka-masala.jpg",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 473, price: 473 }
    ]
  },
  {
    baseId: "kolhapuri-pandhra-rassa",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी पांढरा रस्सा मसाला",
    englishName: "Sawai Kolhapuri Pandhara Rassa Masala",
    category: "special",
    image: "assets/products/kolhapuri-pandhara-rassa-masala.jpg",
    available: true,
    variants: [{ size: "30 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "kolhapuri-tambda-rassa",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी तांबडा रस्सा मसाला",
    englishName: "Sawai Kolhapuri Tambada Rassa Masala",
    category: "special",
    image: "assets/products/kolhapuri-tambada-rassa-masala.png",
    available: true,
    variants: [{ size: "25 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "malvani-chicken-rassa",
    brand: "Sawai",
    name: "सवाई मालवणी चिकन रस्सा मसाला",
    englishName: "Sawai Malvani Chicken Rassa Masala",
    category: "special",
    image: "assets/products/malvani-chicken-rassa-masala.png",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 640, price: 640 }
    ]
  },
  {
    baseId: "malvani-fish-fry",
    brand: "Sawai",
    name: "सवाई मालवणी फिश फ्राय मसाला",
    englishName: "Sawai Malvani Fish Fry Masala",
    category: "special",
    image: "assets/products/malvani-fish-fry-masala.png",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 573, price: 573 }
    ]
  },
  {
    baseId: "malvani-fish-rassa",
    brand: "Sawai",
    name: "सवाई मालवणी फिश रस्सा मसाला",
    englishName: "Sawai Malvani Fish Rassa Masala",
    category: "special",
    image: "assets/products/malvani-fish-rassa-masala.jpg",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 420, price: 420 }
    ]
  },
  {
    baseId: "mumbai-prawn-rassa",
    brand: "Sawai",
    name: "सवाई मुंबई कोळंबी रस्सा मसाला",
    englishName: "Sawai Mumbai Kolambi Rassa Masala",
    category: "special",
    image: "assets/products/mumbai-kolambi-rassa-masala.jpg",
    available: true,
    variants: [{ size: "25GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "mumbai-pavbhaji-masala",
    brand: "Sawai",
    name: "सवाई मुंबई पावभाजी मसाला",
    englishName: "Sawai Mumbai Pavbhaji Masala",
    category: "special",
    image: "assets/products/mumbai-pav-bhaji-masala.jpg",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 510, price: 510 }
    ]
  },
  {
    baseId: "nashik-misal",
    brand: "Sawai",
    name: "सवाई नाशिक मिसळ मसाला",
    englishName: "Sawai Nashik Misal Rassa Masala",
    category: "special",
    image: "assets/products/nashik-misal-rassa-masala.jpg",
    available: true,
    variants: [{ size: "25 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "puneri-misal",
    brand: "Sawai",
    name: "सवाई पुणेरी मिसळ मसाला",
    englishName: "Sawai Puneri Misal Rassa Masala",
    category: "special",
    image: "assets/products/puneri-misal-rassa-masala.jpg",
    available: true,
    variants: [{ size: "25 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "savji-chicken-rassa",
    brand: "Sawai",
    name: "सवाई सावजी चिकन रस्सा मसाला",
    englishName: "Sawai Saoji Chicken Rassa Masala",
    category: "special",
    image: "assets/products/saoji-chicken-rassa-masala.jpg",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500GM", mrp: 450, price: 450 }
    ]
  },
  {
    baseId: "savji-mutton-rassa",
    brand: "Sawai",
    name: "सवाई सावजी मटण रस्सा मसाला",
    englishName: "Sawai Saoji Mutton Rassa Masala",
    category: "special",
    image: "assets/products/saoji-mutton-rassa-masala.jpg",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 473, price: 473 }
    ]
  },
  {
    baseId: "varhadi-chicken-rassa",
    brand: "Sawai",
    name: "सवाई वऱ्हाडी चिकन रस्सा मसाला",
    englishName: "Sawai Varhadi Chicken Rassa Masala",
    category: "special",
    image: "assets/products/varhadi-chicken-rassa-masala.jpg",
    available: true,
    variants: [{ size: "25 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "varhadi-mutton-rassa",
    brand: "Sawai",
    name: "सवाई वऱ्हाडी मटण रस्सा",
    englishName: "Sawai Varhadi Mutton Rassa Masala",
    category: "special",
    image: "assets/products/varhadi-mutton-rassa-masala.jpg",
    available: true,
    variants: [
      { size: "25 GM", mrp: 35, price: 35 },
      { size: "500GM", mrp: 420, price: 420 }
    ]
  },
  {
    baseId: "vegetable-biryani-masala",
    brand: "Sawai",
    name: "सवाई व्हेज बिर्याणी मसाला",
    englishName: "Sawai Veg Biryani Masala",
    category: "special",
    image: "assets/products/veg-biryani-masala.jpg",
    available: true,
    variants: [{ size: "25 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "kolhapuri-thecha",
    brand: "Sawai",
    name: "सवाई कोल्हापूरी ठेचा",
    englishName: "Sawai Thecha Kolhapuri",
    category: "kitchen",
    image: "assets/products/kolhapuri-thecha.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 40, price: 40 }]
  },
  {
    baseId: "maharashtrian-kala-vatan",
    brand: "Sawai",
    name: "सवाई महाराष्ट्रीयन काळं वाटण",
    englishName: "Sawai Maharashtrian Kal Watan",
    category: "kitchen",
    image: "assets/products/maharashtrian-black-watan.png",
    available: true,
    variants: [{ size: "50 GM", mrp: 25, price: 25 }]
  },
  {
    baseId: "maharashtrian-lal-vatan",
    brand: "Sawai",
    name: "सवाई महाराष्ट्रीयन लाल वाटण",
    englishName: "Sawai Maharashtrian Lal Watan",
    category: "kitchen",
    image: "assets/products/maharashtrian-red-watan.png",
    available: true,
    variants: [{ size: "50 GM", mrp: 25, price: 25 }]
  },
  {
    baseId: "sawai-mango-pickle-masala",
    brand: "Sawai",
    name: "सवाई आंबा लोणचे मसाला",
    englishName: "Sawai Mango Pickle Masala",
    category: "kitchen",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 81, price: 81 }]
  },
  {
    baseId: "chatpat-masala",
    brand: "Sawai",
    name: "सवाई प्रीमियम चटपट मसाला",
    englishName: "Sawai Premium Chatpat Masala",
    category: "basic",
    image: "assets/products/premium-chatpat-masala.png",
    available: true,
    variants: [
      { size: "200 GM", mrp: 93, price: 93 },
      { size: "50 GM", mrp: 27, price: 27 },
      { size: "500 GM", mrp: 227, price: 227 }
    ]
  },
  {
    baseId: "goda-masala",
    brand: "Sawai",
    name: "सवाई प्रीमियम गोडा मसाला",
    englishName: "Sawai Premium Goda Masala",
    category: "basic",
    image: "assets/products/premium-goda-masala.png",
    available: true,
    variants: [
      { size: "200GM", mrp: 112, price: 112 },
      { size: "500 GM", mrp: 272, price: 272 },
      { size: "50GM", mrp: 27, price: 27 }
    ]
  },
  {
    baseId: "black-masala",
    brand: "Sawai",
    name: "सवाई प्रीमियम काळा मसाला",
    englishName: "Sawai Premium Kala Masala",
    category: "basic",
    image: "assets/products/premium-kala-masala.png",
    available: true,
    variants: [
      { size: "200 GM", mrp: 180, price: 180 },
      { size: "50 GM", mrp: 47, price: 47 }
    ]
  },
  {
    baseId: "onion-garlic-masala",
    brand: "Sawai",
    name: "सवाई प्रीमियम कांदा लसूण मसाला",
    englishName: "Sawai Premium Kanda Lasun Masala",
    category: "basic",
    image: "assets/products/premium-kanda-lasun-masala.png",
    available: true,
    variants: [
      { size: "200GM", mrp: 93, price: 93 },
      { size: "500GM", mrp: 228, price: 228 },
      { size: "50GM", mrp: 28, price: 28 }
    ]
  },
  {
    baseId: "sunday-special-garam-masala",
    brand: "Sawai",
    name: "सवाई संडे स्पेशल गरम मसाला",
    englishName: "Sawai Sunday Garam Masala",
    category: "basic",
    image: "assets/products/sunday-special-garam-masala.jpg",
    available: true,
    variants: [
      { size: "100 GM", mrp: 68, price: 68 },
      { size: "200 GM", mrp: 129, price: 129 },
      { size: "500 GM", mrp: 310, price: 310 }
    ]
  },
  {
    baseId: "peanut-chutney",
    brand: "Sawai",
    name: "सवाई शेंगदाणा चटणी",
    englishName: "Sawai Chutney Groundnut",
    category: "kitchen",
    image: "assets/products/groundnut-chutney.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 55, price: 55 }]
  },
  {
    baseId: "flaxseed-chutney",
    brand: "Sawai",
    name: "सवाई जवस चटणी",
    englishName: "Sawai Chutney Javas",
    category: "kitchen",
    image: "assets/products/flax-seeds-chutney.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 50, price: 50 }]
  },
  {
    baseId: "curry-leaf-chutney",
    brand: "Sawai",
    name: "सवाई कढीपत्ता चटणी",
    englishName: "Sawai Chutney Kadipatta",
    category: "kitchen",
    image: "assets/products/curry-leaves-chutney.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 50, price: 50 }]
  },
  {
    baseId: "karala-chutney",
    brand: "Sawai",
    name: "सवाई कारळं चटणी",
    englishName: "Sawai Chutney Karala",
    category: "kitchen",
    image: "assets/products/niger-seeds-chutney.png",
    available: true,
    variants: [{ size: "100GM", mrp: 50, price: 50 }]
  },
  {
    baseId: "khobara-lasun-chutney",
    brand: "Sawai",
    name: "सवाई खोबरं लसूण चटणी",
    englishName: "Sawai Chutney Khobara Lasun",
    category: "kitchen",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 60, price: 60 }]
  },
  {
    baseId: "chilli-powder",
    brand: "Sawai",
    name: "सवाई प्रीमियम मिरची पावडर",
    englishName: "Sawai Premium Chilli Powder",
    category: "ground",
    image: "assets/products/premium-chilli-powder.png",
    available: true,
    variants: [
      { size: "200 GM", mrp: 128, price: 128 },
      { size: "50 GM", mrp: 35, price: 35 },
      { size: "500 GM", mrp: 313, price: 313 }
    ]
  },
  {
    baseId: "coriander-powder",
    brand: "Sawai",
    name: "सवाई प्रीमियम धने पावडर",
    englishName: "Sawai Premium Dhana Powder",
    category: "ground",
    image: "assets/products/premium-coriander-powder.png",
    available: true,
    variants: [
      { size: "200 GM", mrp: 125, price: 125 },
      { size: "50 GM", mrp: 32, price: 32 }
    ]
  },
  {
    baseId: "turmeric-powder",
    brand: "Sawai",
    name: "सवाई प्रीमियम हळद पावडर",
    englishName: "Sawai Premium Halad Powder",
    category: "ground",
    image: "assets/products/premium-turmeric-powder.png",
    available: true,
    variants: [
      { size: "200 GM", mrp: 127, price: 127 },
      { size: "50 GM", mrp: 34, price: 34 },
      { size: "500 GM", mrp: 314, price: 314 }
    ]
  },
  {
    baseId: "shreya-anarase-pith",
    brand: "Shreya",
    name: "श्रेया अनारसे पीठ",
    englishName: "Shreya Anarase Pith",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "500 GM", mrp: 125, price: 125 }]
  },
  {
    baseId: "shreya-besan-ladoo-pith",
    brand: "Shreya",
    name: "श्रेया बेसन लाडू पीठ",
    englishName: "Shreya Besan Ladoo Pith",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "500 GM", mrp: 200, price: 200 }]
  },
  {
    baseId: "shreya-chakali-pith",
    brand: "Shreya",
    name: "श्रेया चकली पीठ",
    englishName: "Shreya Chakali Pith",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "500 GM", mrp: 180, price: 180 }]
  },
  {
    baseId: "shreya-green-thecha",
    brand: "Shreya",
    name: "श्रेया हिरवा ठेचा",
    englishName: "Shreya Green Chilli Kharda",
    category: "kitchen",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 30, price: 30 }]
  },
  {
    baseId: "shreya-karanji-pith",
    brand: "Shreya",
    name: "श्रेया करंजी पीठ",
    englishName: "Shreya Karanji Pith",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "500 GM", mrp: 190, price: 190 }]
  },
  {
    baseId: "shreya-amla-pickle",
    brand: "Shreya",
    name: "श्रेया आवळा लोणचे",
    englishName: "Shreya Pickle Awala",
    category: "kitchen",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 30, price: 30 }]
  },
  {
    baseId: "shreya-garlic-pickle",
    brand: "Shreya",
    name: "श्रेया लसूण लोणचे",
    englishName: "Shreya Pickle Garlic",
    category: "kitchen",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 35, price: 35 }]
  },
  {
    baseId: "shreya-turmeric-pickle",
    brand: "Shreya",
    name: "श्रेया हळद लोणचे",
    englishName: "Shreya Pickle Halad",
    category: "kitchen",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 30, price: 30 }]
  },
  {
    baseId: "shreya-karla-pickle",
    brand: "Shreya",
    name: "श्रेया कारले लोणचे",
    englishName: "Shreya Pickle Karla",
    category: "kitchen",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 30, price: 30 }]
  },
  {
    baseId: "shreya-karwand-pickle",
    brand: "Shreya",
    name: "श्रेया करवंद लोणचे",
    englishName: "Shreya Pickle Karwand",
    category: "kitchen",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 30, price: 30 }]
  },
  {
    baseId: "shreya-shankarpali-pith",
    brand: "Shreya",
    name: "श्रेया शंकरपाळी पीठ",
    englishName: "Shreya Shankar Pali Pith",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "500 GM", mrp: 120, price: 120 }]
  },
  {
    baseId: "shreya-shev-pith",
    brand: "Shreya",
    name: "श्रेया शेव पीठ",
    englishName: "Shreya Shev Pith",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "500 GM", mrp: 180, price: 180 }]
  },
  {
    baseId: "soham-potato-mirgund",
    brand: "Sohum",
    name: "सोहम बटाटा मिरगुंड",
    englishName: "Sohum Batata Mirgund",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "200 GM", mrp: 80, price: 80 }]
  },
  {
    baseId: "soham-gharage-flour",
    brand: "Sohum",
    name: "सोहम घारगे पीठ",
    englishName: "Sohum Bhopla Gharge Flour",
    category: "other",
    image: "assets/products/sohum-red-pumpkin-puri-mix.png",
    available: true,
    variants: [{ size: "250 GM", mrp: 120, price: 120 }]
  },
  {
    baseId: "soham-gahu-satva",
    brand: "Sohum",
    name: "सोहम गहू सत्त्व",
    englishName: "Sohum Gahu Satva",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "200 GM", mrp: 110, price: 110 }]
  },
  {
    baseId: "soham-ghavan-flour",
    brand: "Sohum",
    name: "सोहम घावण पीठ",
    englishName: "Sohum Ghavan Flour",
    category: "other",
    image: "assets/products/sohum-ghavan-peeth.jpg",
    available: true,
    variants: [{ size: "500 GM", mrp: 140, price: 140 }]
  },
  {
    baseId: "soham-dry-date-powder",
    brand: "Sohum",
    name: "सोहम खारीक पावडर",
    englishName: "Sohum Kharik Powder",
    category: "other",
    image: "assets/products/sohum-dry-dates-powder.png",
    available: true,
    variants: [{ size: "250 GM", mrp: 175, price: 175 }]
  },
  {
    baseId: "soham-horsegram-flour",
    brand: "Sohum",
    name: "सोहम कुळीथ पीठ",
    englishName: "Sohum Kulith Pith",
    category: "other",
    image: "assets/products/sohum-kulith-peeth.png",
    available: true,
    variants: [{ size: "200 GM", mrp: 65, price: 65 }]
  },
  {
    baseId: "soham-metkoot",
    brand: "Sohum",
    name: "सोहम मेतकूट",
    englishName: "Sohum Metkut",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 40, price: 40 }]
  },
  {
    baseId: "soham-ragi-papad",
    brand: "Sohum",
    name: "सोहम नाचणी पापड",
    englishName: "Sohum Nachani Papad",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 55, price: 55 }]
  },
  {
    baseId: "soham-ragi-satva",
    brand: "Sohum",
    name: "सोहम नाचणी सत्त्व",
    englishName: "Sohum Nachani Satva W",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "200 GM", mrp: 80, price: 80 }]
  },
  {
    baseId: "soham-poha-mirgund",
    brand: "Sohum",
    name: "सोहम पोहा मिरगुंड",
    englishName: "Sohum Poha Mirgund",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "200 GM", mrp: 70, price: 70 }]
  },
  {
    baseId: "soham-rajgira-flour",
    brand: "Sohum",
    name: "सोहम राजगिरा पीठ",
    englishName: "Sohum Rajgira Pith",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "200 GM", mrp: 65, price: 65 }]
  },
  {
    baseId: "soham-sandgi-chilli",
    brand: "Sohum",
    name: "सोहम सांडगी मिरची",
    englishName: "Sohum Sandgi Mirchi",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 100, price: 100 }]
  },
  {
    baseId: "soham-satu-flour",
    brand: "Sohum",
    name: "सोहम सातू पीठ",
    englishName: "Sohum Sattu Pith",
    category: "other",
    image: "assets/products/sohum-satu-peeth.jpg",
    available: true,
    variants: [{ size: "200 GM", mrp: 60, price: 60 }]
  },
  {
    baseId: "soham-shingada-flour",
    brand: "Sohum",
    name: "सोहम शिंगाडा पीठ",
    englishName: "Sohum Shingada Pith",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "200 GM", mrp: 110, price: 110 }]
  },
  {
    baseId: "soham-modak-flour",
    brand: "Sohum",
    name: "सोहम सुवासिक मोदक पीठ",
    englishName: "Sohum Suvasik Modak Pith",
    category: "other",
    image: "assets/products/sohum-modak-pithi.jpg",
    available: true,
    variants: [{ size: "500 GM", mrp: 120, price: 120 }]
  },
  {
    baseId: "soham-thalipeeth-bhajani",
    brand: "Sohum",
    name: "सोहम थालीपीठ भाजणी",
    englishName: "Sohum Thalipeeth Flour",
    category: "other",
    image: "assets/products/sohum-thalipeeth-bhajani.jpg",
    available: true,
    variants: [{ size: "500 GM", mrp: 140, price: 140 }]
  },
  {
    baseId: "soham-upwas-dosa",
    brand: "Sohum",
    name: "सोहम उपवास डोसा",
    englishName: "Sohum Upwas Dosa",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "250 GM", mrp: 90, price: 90 }]
  },
  {
    baseId: "soham-upvas-bhajani",
    brand: "Sohum",
    name: "सोहम उपवास भाजणी",
    englishName: "Sohum Upwas Flour",
    category: "other",
    image: "assets/products/sohum-upwas-bhajani.jpg",
    available: true,
    variants: [{ size: "500 GM", mrp: 185, price: 185 }]
  },
  {
    baseId: "soham-upwas-idli",
    brand: "Sohum",
    name: "सोहम उपवास इडली",
    englishName: "Sohum Upwas Idli",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "250 GM", mrp: 90, price: 90 }]
  },
  {
    baseId: "soham-warai-flour",
    brand: "Sohum",
    name: "सोहम वरई पीठ",
    englishName: "Sohum Warai Pith",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "200 GM", mrp: 75, price: 75 }]
  },
  {
    baseId: "gajraj-market-amti",
    brand: "Gajraj",
    name: "गजराज बाजार आमटी",
    englishName: "Gajraj Bazaar Aamti",
    category: "other",
    image: "assets/products/gajraj-bazaar-aamti.jpg",
    available: true,
    variants: [{ size: "100 GM", mrp: 90, price: 90 }]
  },
  {
    baseId: "gajraj-gulab-jamun",
    brand: "Gajraj",
    name: "गजराज गुलाब जामुन",
    englishName: "Gajraj Gulab Jamun Mix",
    category: "other",
    image: "assets/products/gajraj-gulab-jamun-mix.jpg",
    available: true,
    variants: [{ size: "200GM", mrp: 100, price: 100 }]
  },
  {
    baseId: "gajraj-kashmiri-chilli",
    brand: "Gajraj",
    name: "गजराज काश्मिरी मिरची पावडर",
    englishName: "Gajraj Tarrilal Chilli Powder",
    category: "other",
    image: "assets/products/gajraj-tarrilal-chilli-powder.jpg",
    available: true,
    variants: [
      { size: "100 GM", mrp: 150, price: 150 },
      { size: "200 GM", mrp: 300, price: 300 }
    ]
  },
  {
    baseId: "rasoi-magic-matar-paneer",
    brand: "Rasoi",
    name: "रसोई मॅजिक मटर पनीर",
    englishName: "Rasoi Mutter Paneer Mix",
    category: "other",
    image: "assets/products/rasoi-magic-mutter-paneer.png",
    available: true,
    variants: [{ size: "45 GM", mrp: 52, price: 52 }]
  },
  {
    baseId: "rasoi-magic-paneer-butter",
    brand: "Rasoi",
    name: "रसोई मॅजिक पनीर बटर",
    englishName: "Rasoi Paneer Butter Masala",
    category: "other",
    image: "assets/products/rasoi-magic-paneer-butter-masala.jpg",
    available: true,
    variants: [{ size: "45 GM", mrp: 52, price: 52 }]
  },
  {
    baseId: "rasoi-magic-paneer-tikka",
    brand: "Rasoi",
    name: "रसोई मॅजिक पनीर टिक्का",
    englishName: "Rasoi Paneer Tikka Mix",
    category: "other",
    image: "assets/products/rasoi-magic-paneer-tikka-masala.png",
    available: true,
    variants: [{ size: "45 GM", mrp: 52, price: 52 }]
  },
  {
    baseId: "konkani-amboli-flour",
    brand: "Assal Kokani",
    name: "अस्सल कोकणी आंबोळी पीठ",
    englishName: "Assal Kokani Amboli Pith",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "500 GM", mrp: 170, price: 170 }]
  },
  {
    baseId: "konkani-vade-flour",
    brand: "Assal Kokani",
    name: "अस्सल कोकणी वडे पीठ",
    englishName: "Assal Kokani Vade Pith",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "500 GM", mrp: 170, price: 170 }]
  },
  {
    baseId: "dedhiya-asafoetida-powder",
    brand: "Dedhia",
    name: "देढिया हिंग पावडर",
    englishName: "Dedhia Hing Powder Brown",
    category: "other",
    image: "assets/products/dedhia-hing-brown-powder.jpg",
    available: true,
    variants: [{ size: "50 GM", mrp: 90, price: 90 }]
  },
  {
    baseId: "kairi-panhe",
    brand: "Kairi",
    name: "कैरी पन्हे",
    englishName: "Kairi Panhe",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [
      { size: "500 ML.", mrp: 110, price: 110 },
      { size: "1 Ltr.", mrp: 180, price: 180 }
    ]
  },
  {
    baseId: "khajur-black",
    brand: "Khajur",
    name: "काळा खजूर",
    englishName: "Khajur Black",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "500 GM Crown Buman", mrp: 155, price: 155 }]
  },
  {
    baseId: "kokum-agal",
    brand: "Kokum",
    name: "कोकम आगळ",
    englishName: "Kokum Agal",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [
      { size: "500 ML", mrp: 110, price: 110 },
      { size: "1 Ltr", mrp: 180, price: 180 }
    ]
  },
  {
    baseId: "mtr-sambar-powder",
    brand: "MTR",
    name: "एमटीआर सांबार पावडर",
    englishName: "MTR Sambar Powder",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "100 GM", mrp: 95, price: 95 }]
  },
  {
    baseId: "garlic-chilli-papad",
    brand: "Papad",
    name: "लसूण उडीद पापड",
    englishName: "Papad Lasun",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "200 GM", mrp: 100, price: 100 }]
  },
  {
    baseId: "black-pepper-papad",
    brand: "Papad",
    name: "उडीद पापड",
    englishName: "Papad Udid",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [{ size: "200 GM", mrp: 100, price: 100 }]
  },
  {
    baseId: "syrup-awala",
    brand: "Syrup",
    name: "आवळा सरबत",
    englishName: "Syrup Awala",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [
      { size: "1 Ltr Nos", mrp: 180, price: 180 },
      { size: "500 ML", mrp: 110, price: 110 }
    ]
  },
  {
    baseId: "syrup-kokum",
    brand: "Syrup",
    name: "कोकम सरबत",
    englishName: "Syrup Kokum",
    category: "other",
    image: "assets/sawai-logo.png",
    available: true,
    variants: [
      { size: "1 Ltr", mrp: 180, price: 180 },
      { size: "500 ML", mrp: 110, price: 110 }
    ]
  }
];

window.getMenuSectionId = getMenuSectionId;
window.SAWAI_CATEGORY_DESCRIPTIONS = Object.freeze(categoryDescriptions);

window.SAWAI_CATALOG_PRODUCTS = Object.freeze(mrpCatalogEntries.map((entry) => {
  const menuSection = getMenuSectionId(entry.baseId, entry.category);
  const description = categoryDescriptions[entry.category] || "";
  return {
    baseId: entry.baseId,
    brand: entry.brand,
    name: entry.name,
    englishName: entry.englishName,
    category: entry.category,
    menuSection,
    image: entry.image || "assets/sawai-logo.png",
    description,
    available: entry.available !== false,
    variants: entry.variants.map((variant, index) => {
      const size = String(variant.size).trim();
      const unitSlug = size.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const id = `${entry.baseId}-${unitSlug || `variant-${index + 1}`}`;
      const mrp = Number(variant.mrp);
      return {
        id,
        size,
        unit: size,
        mrp,
        price: mrp
      };
    })
  };
}));

window.SAWAI_PRODUCTS = Object.freeze(window.SAWAI_CATALOG_PRODUCTS.flatMap((product) => {
  return product.variants.map((variant) => ({
    id: variant.id,
    baseId: product.baseId,
    brand: product.brand,
    name: product.name,
    englishName: product.englishName,
    category: product.category,
    menuSection: product.menuSection,
    image: product.image,
    description: product.description,
    size: variant.size,
    unit: variant.unit,
    mrp: variant.mrp,
    price: variant.mrp,
    available: product.available
  }));
}));
