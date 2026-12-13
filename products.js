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
  { id: "whole", label: "अख्खे मसाले" },
  { id: "ground", label: "पावडर मसाले" },
  { id: "kitchen", label: "चटण्या व स्वयंपाक साहित्य" },
  { id: "other", label: "इतर उत्पादने" }
]);

window.SAWAI_MENU_SECTIONS = Object.freeze([
  { id: "premium", label: "प्रीमियम मसाले" },
  { id: "kolhapuri", label: "कोल्हापुरी मसाले" },
  { id: "malvani", label: "मालवणी मसाले" },
  { id: "khandeshi", label: "खान्देशी मसाले" },
  { id: "savji-varhadi", label: "सावजी व वऱ्हाडी" },
  { id: "mumbai", label: "मुंबई मसाले" },
  { id: "dhangari", label: "धनगरी मसाले" },
  { id: "puneri", label: "पुणेरी मसाले" },
  { id: "nashik", label: "नाशिक मसाले" },
  { id: "agri", label: "आगरी मसाले" },
  { id: "veg-special", label: "व्हेज मसाले" },
  { id: "vatan", label: "वाटण" },
  { id: "chutneys", label: "चटणी व ठेचा" },
  { id: "pickles", label: "लोणची" },
  { id: "papad", label: "उडीद पापड" },
  { id: "gift-boxes", label: "सवाई गिफ्ट बॉक्स" },
  { id: "soham", label: "सोहम" },
  { id: "shreya", label: "श्रेया" },
  { id: "gajraj", label: "गजराज" },
  { id: "rasoi-magic", label: "रसोई मॅजिक" },
  { id: "kokan-vasudha", label: "कोकण वसुधा" },
  { id: "konkani", label: "कोकणी" },
  { id: "dedhiya", label: "देढिया" },
  { id: "other", label: "इतर उत्पादने" }
]);

function getMenuSectionId(baseId, category) {
  if (category === "basic" || category === "ground" || category === "whole") return "premium";
  if (baseId.startsWith("kolhapuri-") && baseId !== "kolhapuri-thecha") return "kolhapuri";
  if (baseId.startsWith("malvani-")) return "malvani";
  if (baseId.startsWith("khandeshi-")) return "khandeshi";
  if (baseId.startsWith("savji-") || baseId.startsWith("varhadi-")) return "savji-varhadi";
  if (baseId.startsWith("mumbai-")) return "mumbai";
  if (baseId.startsWith("dhangari-")) return "dhangari";
  if (baseId.startsWith("puneri-")) return "puneri";
  if (baseId.startsWith("nashik-")) return "nashik";
  if (baseId.startsWith("agri-")) return "agri";
  if (baseId === "vegetable-biryani-masala") return "veg-special";
  if (baseId.startsWith("maharashtrian-")) return "vatan";
  if (baseId.endsWith("-chutney") || baseId === "kolhapuri-thecha") return "chutneys";
  if (baseId.startsWith("shreya-")) return "shreya";
  if (baseId.endsWith("-pickle")) return "pickles";
  if (baseId.startsWith("sawai-")) return "gift-boxes";
  if (baseId.startsWith("soham-")) return "soham";
  if (baseId.endsWith("-papad")) return "papad";
  if (baseId.startsWith("gajraj-")) return "gajraj";
  if (baseId.startsWith("rasoi-magic-")) return "rasoi-magic";
  if (baseId.startsWith("kokan-vasudha-")) return "kokan-vasudha";
  if (baseId.startsWith("konkani-")) return "konkani";
  if (baseId.startsWith("dedhiya-")) return "dedhiya";
  return "other";
}

const productDefinitions = [
  ["chatpat-masala", "सवाई प्रीमियम चटपट मसाला", "basic", ["500gm", "200gm"]],
  ["onion-garlic-masala", "सवाई प्रीमियम कांदा लसूण मसाला", "basic", ["500gm", "200gm"]],
  ["chilli-powder", "सवाई प्रीमियम मिरची पावडर", "ground", ["500gm", "200gm"]],
  ["turmeric-powder", "सवाई प्रीमियम हळद पावडर", "ground", ["500gm", "200gm"]],
  ["goda-masala", "सवाई प्रीमियम गोडा मसाला", "basic", ["500gm", "200gm"]],
  ["sunday-special-garam-masala", "सवाई संडे स्पेशल गरम मसाला", "basic", ["500gm", "200gm"]],
  ["coriander-powder", "सवाई प्रीमियम धने पावडर", "ground", ["200gm"]],
  ["black-masala", "सवाई प्रीमियम काळा मसाला", "basic", ["200gm"]],
  ["cumin-powder", "जीरे पावडर", "ground", ["100gm"]],
  ["cumin-whole", "जीरे", "whole", ["100gm"]],
  ["mustard-seeds", "मोहरी", "whole", ["100gm"]],

  ["kolhapuri-mutton-rassa", "सवाई कोल्हापूरी मटण रस्सा मसाला", "special", ["500gm", "200gm", "25gm"]],
  ["kolhapuri-chicken-rassa", "सवाई कोल्हापूरी चिकन रस्सा मसाला", "special", ["500gm", "200gm", "25gm"]],
  ["kolhapuri-misal", "सवाई कोल्हापूरी मिसळ मसाला", "special", ["500gm", "25gm"]],
  ["kolhapuri-mutton-sukka", "सवाई कोल्हापूरी मटण सुक्का मसाला", "special", ["500gm", "25gm"]],
  ["kolhapuri-chicken-sukka", "सवाई कोल्हापूरी चिकन सुक्का मसाला", "special", ["500gm", "25gm"]],
  ["kolhapuri-mutton-biryani", "सवाई कोल्हापूरी मटण बिर्याणी मसाला", "special", ["500gm", "25gm"]],
  ["kolhapuri-chicken-biryani", "सवाई कोल्हापूरी चिकन बिर्याणी मसाला", "special", ["500gm", "25gm"]],
  ["kolhapuri-bharli-vangi", "सवाई कोल्हापूरी भरली वांगी मसाला", "special", ["500gm", "25gm"]],
  ["kolhapuri-akha-masur", "सवाई कोल्हापूरी अख्खा मसूर मसाला", "special", ["25gm"]],
  ["kolhapuri-anda-rassa", "सवाई कोल्हापूरी अंडा रस्सा मसाला", "special", ["25gm"]],
  ["kolhapuri-pandhra-rassa", "सवाई कोल्हापूरी पांढरा रस्सा मसाला", "special", ["25gm"]],
  ["kolhapuri-tambda-rassa", "सवाई कोल्हापूरी तांबडा रस्सा मसाला", "special", ["25gm"]],

  ["malvani-fish-rassa", "सवाई मालवणी फिश रस्सा मसाला", "special", ["500gm", "25gm"]],
  ["malvani-fish-fry", "सवाई मालवणी फिश फ्राय मसाला", "special", ["500gm", "25gm"]],
  ["malvani-chicken-rassa", "सवाई मालवणी चिकन रस्सा मसाला", "special", ["500gm", "25gm"]],
  ["khandeshi-shevbhaji", "सवाई खान्देशी शेवभाजी मसाला", "special", ["500gm", "25gm"]],
  ["khandeshi-mutton-rassa", "सवाई खान्देशी मटण रस्सा मसाला", "special", ["500gm", "25gm"]],
  ["khandeshi-chicken-rassa", "सवाई खान्देशी चिकन रस्सा मसाला", "special", ["25gm"]],
  ["savji-mutton-rassa", "सवाई सावजी मटण रस्सा मसाला", "special", ["500gm", "25gm"]],
  ["savji-chicken-rassa", "सवाई सावजी चिकन रस्सा मसाला", "special", ["500gm", "25gm"]],
  ["varhadi-mutton-rassa", "सवाई वर्हाडी मटण रस्सा", "special", ["500gm", "25gm"]],
  ["varhadi-chicken-rassa", "सवाई वर्हाडी चिकन रस्सा मसाला", "special", ["25gm"]],

  ["mumbai-pavbhaji-masala", "सवाई मुंबई पावभाजी मसाला", "special", ["500gm", "25gm"]],
  ["dhangari-mutton-kalvan", "सवाई धनगरी मटण कालवण मसाला", "special", ["500gm", "25gm"]],
  ["puneri-misal", "सवाई पुणेरी मिसळ मसाला", "special", ["25gm"]],
  ["nashik-misal", "सवाई नाशिक मिसळ मसाला", "special", ["25gm"]],
  ["mumbai-prawn-rassa", "सवाई मुंबई कोळंबी रस्सा मसाला", "special", ["25gm"]],
  ["agri-mutton-rassa", "सवाई आगरी मटण रस्सा मसाला", "special", ["25gm"]],
  ["vegetable-biryani-masala", "सवाई व्हेज बिर्याणी मसाला", "special", ["25gm"]],
  ["maharashtrian-lal-vatan", "सवाई महाराष्ट्रीयन लाल वाटण", "kitchen", ["50gm"]],
  ["maharashtrian-kala-vatan", "सवाई महाराष्ट्रीयन काळं वाटण", "kitchen", ["50gm"]],

  ["garlic-chutney", "सवाई लसूण चटणी", "kitchen", ["100gm"]],
  ["peanut-chutney", "सवाई शेंगदाणा चटणी", "kitchen", ["100gm"]],
  ["curry-leaf-chutney", "सवाई कढीपत्ता चटणी", "kitchen", ["100gm"]],
  ["karala-chutney", "सवाई कारळं चटणी", "kitchen", ["100gm"]],
  ["flaxseed-chutney", "सवाई जवस चटणी", "kitchen", ["100gm"]],
  ["kolhapuri-thecha", "सवाई कोल्हापूरी ठेचा", "kitchen", ["100gm"]],
  ["mango-pickle", "सवाई आंबा लोणचे", "kitchen", ["1Kg", "500gm", "350gm", "200gm"]],
  ["sweet-mango-pickle", "सवाई गोड आंबा लोणचे", "kitchen", ["500gm", "350gm", "200gm"]],
  ["lemon-pickle", "सवाई लिंबू लोणचे", "kitchen", ["500gm", "350gm", "200gm"]],
  ["sweet-lemon-pickle", "सवाई गोड लिंबू लोणचे", "kitchen", ["500gm", "350gm", "200gm"]],
  ["chilli-lemon-pickle", "सवाई मिरची लिंबू लोणचे", "kitchen", ["500gm", "350gm", "200gm"]],
  ["green-chilli-pickle", "सवाई हिरवी मिरची लोणचे", "kitchen", ["200gm"]],
  ["garlic-chilli-papad", "सवाई लसूण मिरची उडीद पापड", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["black-pepper-papad", "सवाई काळीमीरी उडीद पापड", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["sawai-veg-gift-box", "सवाई Veg Gift box", "other", ["Small", "Big"]],
  ["sawai-nonveg-gift-box", "सवाई Non Veg Gift box", "other", ["Small", "Big"]],

  ["soham-thalipeeth-bhajani", "सोहम थालीपीठ भाजणी", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-upvas-bhajani", "सोहम उपवास भाजणी", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-ghavan-flour", "सोहम घावण पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-gharage-flour", "सोहम घारगे पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-modak-flour", "सोहम सुवासिक मोदक पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-satu-flour", "सोहम सातू पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-horsegram-flour", "सोहम कुळीथ पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-ragi-flour", "सोहम नाचणी पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-sorghum-flour", "सोहम ज्वारी पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-pearl-millet-flour", "सोहम बाजरी पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-ragi-satva", "सोहम नाचणी सत्त्व", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-dry-date-powder", "सोहम खारीक पावडर", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-metkoot", "सोहम मेतकूट", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-sandgi-chilli", "सोहम सांडगी मिरची", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-poha-mirgund", "सोहम पोहा मिरगुंड", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-potato-mirgund", "सोहम बटाटा मिरगुंड", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-ragi-mirgund", "सोहम नाचणी मिरगुंड", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-ragi-papad", "सोहम नाचणी पापड", "other", ["पॅक आकार पुष्टी बाकी"]],

  ["shreya-green-thecha", "श्रेया हिरवा ठेचा", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["shreya-amla-pickle", "श्रेया आवळा लोणचे", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["shreya-garlic-pickle", "श्रेया लसूण लोणचे", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["shreya-turmeric-pickle", "श्रेया हळद लोणचे", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["gajraj-market-amti", "गजराज बाजार आमटी", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["gajraj-gulab-jamun", "गजराज गुलाब जामुन", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["gajraj-kashmiri-chilli", "गजराज काश्मिरी मिरची पावडर", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["rasoi-magic-paneer-tikka", "रसोई मॅजिक पनीर टिक्का", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["rasoi-magic-paneer-butter", "रसोई मॅजिक पनीर बटर", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["rasoi-magic-matar-paneer", "रसोई मॅजिक मटर पनीर", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["kokan-vasudha-kokum-sherbet", "कोकण वसुधा कोकम सरबत", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["kokan-vasudha-kokum-agal", "कोकण वसुधा कोकम आगळ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["konkani-amboli-flour", "कोकणी आंबोळी पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["konkani-vade-flour", "कोकणी वडे पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["dedhiya-asafoetida-powder", "देढिया हिंग पावडर", "other", ["पॅक आकार पुष्टी बाकी"]]
];

const englishNames = {
  "chatpat-masala": "Sawai Premium Chatpat Masala",
  "onion-garlic-masala": "Sawai Premium Onion Garlic Masala",
  "chilli-powder": "Sawai Premium Chilli Powder",
  "turmeric-powder": "Sawai Premium Turmeric Powder",
  "goda-masala": "Sawai Premium Goda Masala",
  "sunday-special-garam-masala": "Sawai Sunday Special Garam Masala",
  "coriander-powder": "Sawai Premium Coriander Powder",
  "black-masala": "Sawai Premium Kala Masala",
  "cumin-powder": "Cumin Powder",
  "cumin-whole": "Cumin Seeds",
  "mustard-seeds": "Mustard Seeds",
  "kolhapuri-mutton-rassa": "Sawai Kolhapuri Mutton Rassa Masala",
  "kolhapuri-chicken-rassa": "Sawai Kolhapuri Chicken Rassa Masala",
  "kolhapuri-misal": "Sawai Kolhapuri Misal Masala",
  "kolhapuri-mutton-sukka": "Sawai Kolhapuri Mutton Sukka Masala",
  "kolhapuri-chicken-sukka": "Sawai Kolhapuri Chicken Sukka Masala",
  "kolhapuri-mutton-biryani": "Sawai Kolhapuri Mutton Biryani Masala",
  "kolhapuri-chicken-biryani": "Sawai Kolhapuri Chicken Biryani Masala",
  "kolhapuri-bharli-vangi": "Sawai Kolhapuri Bharli Vangi Masala",
  "kolhapuri-akha-masur": "Sawai Kolhapuri Akkha Masoor Masala",
  "kolhapuri-anda-rassa": "Sawai Kolhapuri Anda Rassa Masala",
  "kolhapuri-pandhra-rassa": "Sawai Kolhapuri Pandhra Rassa Masala",
  "kolhapuri-tambda-rassa": "Sawai Kolhapuri Tambda Rassa Masala",
  "malvani-fish-rassa": "Sawai Malvani Fish Rassa Masala",
  "malvani-fish-fry": "Sawai Malvani Fish Fry Masala",
  "malvani-chicken-rassa": "Sawai Malvani Chicken Rassa Masala",
  "khandeshi-shevbhaji": "Sawai Khandeshi Shevbhaji Masala",
  "khandeshi-mutton-rassa": "Sawai Khandeshi Mutton Rassa Masala",
  "khandeshi-chicken-rassa": "Sawai Khandeshi Chicken Rassa Masala",
  "savji-mutton-rassa": "Sawai Savji Mutton Rassa Masala",
  "savji-chicken-rassa": "Sawai Savji Chicken Rassa Masala",
  "varhadi-mutton-rassa": "Sawai Varhadi Mutton Rassa Masala",
  "varhadi-chicken-rassa": "Sawai Varhadi Chicken Rassa Masala",
  "mumbai-pavbhaji-masala": "Sawai Mumbai Pav Bhaji Masala",
  "dhangari-mutton-kalvan": "Sawai Dhangari Mutton Kalvan Masala",
  "puneri-misal": "Sawai Puneri Misal Masala",
  "nashik-misal": "Sawai Nashik Misal Masala",
  "mumbai-prawn-rassa": "Sawai Mumbai Prawn Rassa Masala",
  "agri-mutton-rassa": "Sawai Agri Mutton Rassa Masala",
  "vegetable-biryani-masala": "Sawai Veg Biryani Masala",
  "maharashtrian-lal-vatan": "Sawai Maharashtrian Red Vatan",
  "maharashtrian-kala-vatan": "Sawai Maharashtrian Black Vatan",
  "garlic-chutney": "Sawai Garlic Chutney",
  "peanut-chutney": "Sawai Peanut Chutney",
  "curry-leaf-chutney": "Sawai Curry Leaf Chutney",
  "karala-chutney": "Sawai Niger Seed (Karala) Chutney",
  "flaxseed-chutney": "Sawai Flaxseed Chutney",
  "kolhapuri-thecha": "Sawai Kolhapuri Thecha",
  "mango-pickle": "Sawai Mango Pickle",
  "sweet-mango-pickle": "Sawai Sweet Mango Pickle",
  "lemon-pickle": "Sawai Lemon Pickle",
  "sweet-lemon-pickle": "Sawai Sweet Lemon Pickle",
  "chilli-lemon-pickle": "Sawai Chilli Lemon Pickle",
  "green-chilli-pickle": "Sawai Green Chilli Pickle",
  "garlic-chilli-papad": "Sawai Garlic Chilli Urad Papad",
  "black-pepper-papad": "Sawai Black Pepper Urad Papad",
  "sawai-veg-gift-box": "Sawai Veg Gift Box",
  "sawai-nonveg-gift-box": "Sawai Non-Veg Gift Box",
  "soham-thalipeeth-bhajani": "Soham Thalipeeth Bhajani",
  "soham-upvas-bhajani": "Soham Upvas Bhajani",
  "soham-ghavan-flour": "Soham Ghavan Flour",
  "soham-gharage-flour": "Soham Gharage Flour",
  "soham-modak-flour": "Soham Aromatic Modak Flour",
  "soham-dry-date-powder": "Soham Dry Date Powder",
  "soham-metkoot": "Soham Metkoot",
  "soham-sandgi-chilli": "Soham Sandgi Chilli",
  "soham-ragi-satva": "Soham Ragi Satva",
  "soham-satu-flour": "Soham Satu Flour",
  "soham-horsegram-flour": "Soham Horsegram (Kulith) Flour",
  "soham-ragi-flour": "Soham Ragi (Nachni) Flour",
  "soham-sorghum-flour": "Soham Jowar Flour",
  "soham-pearl-millet-flour": "Soham Bajra Flour",
  "soham-poha-mirgund": "Soham Poha Mirgund",
  "soham-potato-mirgund": "Soham Potato Mirgund",
  "soham-ragi-mirgund": "Soham Ragi Mirgund",
  "soham-ragi-papad": "Soham Ragi Papad",
  "shreya-green-thecha": "Shreya Green Thecha",
  "shreya-amla-pickle": "Shreya Amla Pickle",
  "shreya-garlic-pickle": "Shreya Garlic Pickle",
  "shreya-turmeric-pickle": "Shreya Turmeric Pickle",
  "gajraj-market-amti": "Gajraj Bazar Amti",
  "gajraj-gulab-jamun": "Gajraj Gulab Jamun Mix",
  "gajraj-kashmiri-chilli": "Gajraj Kashmiri Chilli Powder",
  "rasoi-magic-paneer-tikka": "Rasoi Magic Paneer Tikka",
  "rasoi-magic-paneer-butter": "Rasoi Magic Paneer Butter",
  "rasoi-magic-matar-paneer": "Rasoi Magic Matar Paneer",
  "kokan-vasudha-kokum-sherbet": "Kokan Vasudha Kokum Sherbet",
  "kokan-vasudha-kokum-agal": "Kokan Vasudha Kokum Agal",
  "konkani-amboli-flour": "Konkani Amboli Flour",
  "konkani-vade-flour": "Konkani Vade Flour",
  "dedhiya-asafoetida-powder": "Dedhiya Hing (Asafoetida) Powder"
};

const categoryDescriptions = {
  basic: "सवाई मेनूमधील मूलभूत मसाला.",
  special: "सवाई मेनूमधील प्रादेशिक मसाला.",
  whole: "सवाई मेनूमध्ये नमूद केलेला अख्खा मसाला.",
  ground: "सवाई मेनूमध्ये नमूद केलेला पावडर मसाला.",
  kitchen: "सवाई मेनूमधील चटणी, लोणचे किंवा स्वयंपाक साहित्य.",
  other: "सवाई मेनूमधील इतर ब्रँड किंवा उत्पादन."
};

const productSettings = {
  // Configure confirmed availability by generated product ID; false hides that pack size.
  "sunday-special-garam-masala-200gm": { price: 129 }
};

const productDetails = {
  // Add image and description overrides by base product ID or generated product ID.
  "dhangari-mutton-kalvan": { image: "assets/products/dhangari-mutton-kalwan-masala.jpg" },
  "agri-mutton-rassa": { image: "assets/products/agri-mutton-rassa-masala.png" },
  "khandeshi-chicken-rassa": { image: "assets/products/khandeshi-chicken-rassa-masala.png" },
  "khandeshi-shevbhaji": { image: "assets/products/khandeshi-shev-bhaji-masala.png" },
  "khandeshi-mutton-rassa": { image: "assets/products/khandeshi-mutton-rassa-masala.png" },
  "malvani-chicken-rassa": { image: "assets/products/malvani-chicken-rassa-masala.png" },
  "malvani-fish-fry": { image: "assets/products/malvani-fish-fry-masala.png" },
  "malvani-fish-rassa": { image: "assets/products/malvani-fish-rassa-masala.jpg" },
  "savji-chicken-rassa": { image: "assets/products/saoji-chicken-rassa-masala.jpg" },
  "savji-mutton-rassa": { image: "assets/products/saoji-mutton-rassa-masala.jpg" },
  "sweet-lemon-pickle": { image: "assets/products/sweet-lime-pickle.png" },
  "varhadi-chicken-rassa": { image: "assets/products/varhadi-chicken-rassa-masala.jpg" },
  "varhadi-mutton-rassa": { image: "assets/products/varhadi-mutton-rassa-masala.jpg" },
  "kolhapuri-thecha": { image: "assets/products/kolhapuri-thecha.png" },
  "peanut-chutney": { image: "assets/products/groundnut-chutney.png" },
  "garlic-chutney": { image: "assets/products/garlic-chutney.png" },
  "karala-chutney": { image: "assets/products/niger-seeds-chutney.png" },
  "flaxseed-chutney": { image: "assets/products/flax-seeds-chutney.png" },
  "curry-leaf-chutney": { image: "assets/products/curry-leaves-chutney.png" },
  "vegetable-biryani-masala": { image: "assets/products/veg-biryani-masala.jpg" },
  "mango-pickle": { image: "assets/products/mango-pickle.png" },
  "coriander-powder": { image: "assets/products/premium-coriander-powder.png" },
  "lemon-pickle": { image: "assets/products/lime-pickle.png" },
  "sweet-mango-pickle": { image: "assets/products/sweet-mango-pickle.png" },
  "goda-masala": { image: "assets/products/premium-goda-masala.png" },
  "chatpat-masala": { image: "assets/products/premium-chatpat-masala.png" },
  "onion-garlic-masala": { image: "assets/products/premium-kanda-lasun-masala.png" },
  "black-masala": { image: "assets/products/premium-kala-masala.png" },
  "mumbai-prawn-rassa": { image: "assets/products/mumbai-kolambi-rassa-masala.jpg" },
  "mumbai-pavbhaji-masala": { image: "assets/products/mumbai-pav-bhaji-masala.jpg" },
  "maharashtrian-lal-vatan": { image: "assets/products/maharashtrian-red-watan.png" },
  "chilli-powder": { image: "assets/products/premium-chilli-powder.png" },
  "maharashtrian-kala-vatan": { image: "assets/products/maharashtrian-black-watan.png" },
  "turmeric-powder": { image: "assets/products/premium-turmeric-powder.png" },
  "soham-thalipeeth-bhajani": { image: "assets/products/sohum-thalipeeth-bhajani.jpg" },
  "puneri-misal": { image: "assets/products/puneri-misal-rassa-masala.jpg" },
  "nashik-misal": { image: "assets/products/nashik-misal-rassa-masala.jpg" },
  "kolhapuri-mutton-biryani": { image: "assets/products/kolhapuri-mutton-biryani-masala.jpg" },
  "kolhapuri-chicken-rassa": { image: "assets/products/kolhapuri-chicken-rassa-masala.jpg" },
  "kolhapuri-chicken-sukka": { image: "assets/products/kolhapuri-chicken-sukka-masala.jpg" },
  "kolhapuri-chicken-biryani": { image: "assets/products/kolhapuri-chicken-biryani-masala.jpg" },
  "kolhapuri-misal": { image: "assets/products/kolhapuri-misal-rassa-masala.jpg" },
  "kolhapuri-bharli-vangi": { image: "assets/products/kolhapuri-bharali-wangi-masala.jpg" },
  "kolhapuri-anda-rassa": { image: "assets/products/kolhapuri-anda-rassa-masala.jpg" },
  "soham-ghavan-flour": { image: "assets/products/sohum-ghavan-peeth.jpg" },
  "soham-gharage-flour": { image: "assets/products/sohum-red-pumpkin-puri-mix.png" },
  "soham-modak-flour": { image: "assets/products/sohum-modak-pithi.jpg" },
  "soham-satu-flour": { image: "assets/products/sohum-satu-peeth.jpg" },
  "soham-horsegram-flour": { image: "assets/products/sohum-kulith-peeth.png" },
  "soham-sorghum-flour": { image: "assets/products/sohum-jowar-flour.jpg" },
  "soham-pearl-millet-flour": { image: "assets/products/sohum-bajara-flour.jpg" },
  "soham-dry-date-powder": { image: "assets/products/sohum-dry-dates-powder.png" },
  "soham-upvas-bhajani": { image: "assets/products/sohum-upwas-bhajani.jpg" },
  "rasoi-magic-paneer-tikka": { image: "assets/products/rasoi-magic-paneer-tikka-masala.png" },
  "rasoi-magic-paneer-butter": { image: "assets/products/rasoi-magic-paneer-butter-masala.jpg" },
  "rasoi-magic-matar-paneer": { image: "assets/products/rasoi-magic-mutter-paneer.png" },
  "kolhapuri-pandhra-rassa": { image: "assets/products/kolhapuri-pandhara-rassa-masala.jpg" },
  "kolhapuri-tambda-rassa": { image: "assets/products/kolhapuri-tambada-rassa-masala.png" },
  "kolhapuri-akha-masur": { image: "assets/products/kolhapuri-akkha-masoor-masala.jpg" },
  "gajraj-kashmiri-chilli": { image: "assets/products/gajraj-tarrilal-chilli-powder.jpg" },
  "gajraj-gulab-jamun": { image: "assets/products/gajraj-gulab-jamun-mix.jpg" },
  "gajraj-market-amti": { image: "assets/products/gajraj-bazaar-aamti.jpg" },
  "kolhapuri-mutton-sukka": { image: "assets/products/kolhapuri-mutton-sukka-masala.jpg" },
  "kolhapuri-mutton-rassa": { image: "assets/products/kolhapuri-mutton-rassa-masala.jpg" },
  "sunday-special-garam-masala": { image: "assets/products/sunday-special-garam-masala.jpg" },
  "dedhiya-asafoetida-powder": { image: "assets/products/dedhia-hing-brown-powder.jpg" }
};

window.getMenuSectionId = getMenuSectionId;
window.SAWAI_CATEGORY_DESCRIPTIONS = Object.freeze(categoryDescriptions);

window.SAWAI_PRODUCTS = Object.freeze(productDefinitions.flatMap(([baseId, name, category, units]) => {
  return units.map((unit, index) => {
    const unitSlug = unit.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const id = `${baseId}-${unitSlug || `variant-${index + 1}`}`;
    const settings = productSettings[id] || {};
    const details = productDetails[id] || productDetails[baseId] || {};
    return {
      id,
      baseId,
      name,
      englishName: englishNames[baseId] || "",
      category,
      menuSection: getMenuSectionId(baseId, category),
      image: details.image || "assets/product-placeholder.svg",
      description: details.description || categoryDescriptions[category],
      price: Object.prototype.hasOwnProperty.call(settings, "price") ? settings.price : null,
      unit,
      available: Object.prototype.hasOwnProperty.call(settings, "available") ? settings.available : null
    };
  });
}));
