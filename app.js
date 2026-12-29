// Sawai Masale Firebase Web App configuration for Owner Login & live Firestore sync.
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBcFx8-F8hiwZme9xQ7L_FRVQZw9UinDMw",
  authDomain: "sawai-masale.firebaseapp.com",
  projectId: "sawai-masale",
  storageBucket: "sawai-masale.firebasestorage.app",
  messagingSenderId: "361978645401",
  appId: "1:361978645401:web:210cd99d6dfb09fc5ea108",
  measurementId: "G-FX9249DCR3"
};

const LIVE_CATALOG_CACHE_KEY = "sawai_live_catalog_v2";
const BRAND_SUBCATEGORIES_CACHE_KEY = "sawai_brand_subcategories_v1";
const SECTION_ORDER_CACHE_KEY = "sawai_section_order_v1";
const SECTION_TITLES_CACHE_KEY = "sawai_section_titles_v1";
const SHOP_HOURS_CACHE_KEY = "sawai_shop_hours_v1";
const SHOP_HOURS_CACHE_VERSION = 2;
const SHOP_NOTE_CACHE_KEY = "sawai_shop_note_v1";
const EXECUTIVE_PHONES_CACHE_KEY = "sawai_executive_phones_v1";
const RECIPES_CACHE_KEY = "sawai_recipes_v3";
const RECIPE_LANG_STORAGE_KEY = "sawai_recipe_lang_v1";
const RECIPE_TRANSLATION_CACHE_KEY = "sawai_recipe_translations_v1";
const CRM_ORDERS_CACHE_KEY = "sawai_crm_orders";
const CRM_DELETED_IDS_CACHE_KEY = "sawai_crm_deleted_ids_v1";
const ORDER_UNLOCK_PIN = "1234";
const FEEDBACKS_CACHE_KEY = "sawai_feedbacks";
const THEME_STORAGE_KEY = "sawai_theme";
const ORDER_WHATSAPP_NUMBER = "918329094957";
const VALID_RECIPE_LANGS = new Set(["mr", "hi", "en"]);
const RECIPE_SECTION_HEADINGS = Object.freeze({
  mr: Object.freeze({
    recipePrefix: "पाककृती",
    requiredMasala: "आवश्यक मसाला",
    ingredients: "साहित्य",
    vatan: "वाटण / पूर्वतयारी",
    steps: "कृती",
    note: "सूचना",
    order: "येथून ऑर्डर करा",
    shareButton: "WhatsApp वर शेअर करा"
  }),
  hi: Object.freeze({
    recipePrefix: "रेसिपी",
    requiredMasala: "आवश्यक मसाला",
    ingredients: "सामग्री",
    vatan: "वाटण / पूर्वतैयारी",
    steps: "विधि",
    note: "सूचना",
    order: "यहाँ से ऑर्डर करें",
    shareButton: "WhatsApp पर शेयर करें"
  }),
  en: Object.freeze({
    recipePrefix: "Recipe",
    requiredMasala: "Required Masala",
    ingredients: "Ingredients",
    vatan: "Masala Paste / Prep",
    steps: "Method",
    note: "Note",
    order: "Order here",
    shareButton: "Share on WhatsApp"
  })
});
const DEFAULT_SHOP_NOTE = "Fresh masale, pickles & papad ready daily. Order via WhatsApp or visit our Tulshibaug outlet!";
const DEFAULT_SHOP_HOURS = Object.freeze({
  openTime: "09:00",
  closeTime: "21:00",
  note: "Open All 7 Days • सातही दिवस सुरू",
  closedToday: false
});

const brandFilterBar = document.querySelector("#brand-filters");
const brandSlidingIndicator = document.querySelector("#brand-sliding-indicator");
const brandFilterButtons = document.querySelectorAll(".brand-pill");
const subcategoryFiltersBar = document.querySelector("#subcategory-filters");
const menuSearchInput = document.querySelector("#menu-search-input");
const voiceSearchButton = document.querySelector("#voice-search-button");
const menuGrid = document.querySelector("#menu-grid");
const emptyMessage = document.querySelector("#empty-message");
const resultsMessage = document.querySelector("#results-message");
const menuStatus = document.querySelector("#menu-status");
const cartDialog = document.querySelector("#cart-dialog");
const cartSelectionPill = document.querySelector("#cart-selection-pill");
const cartEmptyState = document.querySelector("#cart-empty-state");
const cartStartShoppingBtn = document.querySelector("#cart-start-shopping-btn");
const cartItems = document.querySelector("#cart-items-list");
const cartTotal = document.querySelector("#cart-total-packets");
const cartCount = document.querySelector("#cart-count");
const openCartButton = document.querySelector("#open-cart");
const themeToggleBtn = document.querySelector("#theme-toggle-btn");
const themeToggleLabel = document.querySelector("#theme-toggle-label");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const headerSearchButton = document.querySelector("#header-search-btn");
const heroSection = document.querySelector("#home");
const heroExploreBtn = document.querySelector("#hero-explore-btn");
const menuRecipesBtn = document.querySelector("#menu-recipes-btn");
const footerRecipesBtn = document.querySelector("#footer-recipes-btn");
const footerFeedbackBtn = document.querySelector("#footer-feedback-btn");
const feedbackDialog = document.querySelector("#feedback-dialog");
const feedbackForm = document.querySelector("#feedback-form");
const feedbackBrandSelect = document.querySelector("#feedback-brand-select");
const feedbackCommentInput = document.querySelector("#feedback-comment-input");
const feedbackRatingStatus = document.querySelector("#feedback-rating-status");
const feedbackStarRow = document.querySelector("#feedback-star-row");
const feedbackSubmitBtn = document.querySelector("#feedback-submit-btn");
const feedbackSubmitStatus = document.querySelector("#feedback-submit-status");
const feedbackSuccessStage = document.querySelector("#feedback-success-stage");
const feedbackGoogleReviewLink = document.querySelector("#feedback-google-review-link");
const mobileCartBar = document.querySelector("#mobile-cart-bar");
const mobileCartBarBtn = document.querySelector("#mobile-cart-bar-btn");
const mobileCartBarLabel = document.querySelector("#mobile-cart-bar-label");
const clearCartButton = document.querySelector("#clear-cart-btn");
const checkoutButton = document.querySelector("#checkout-btn");
const customerForm = document.querySelector("#customer-form");
const checkoutDialog = document.querySelector("#checkout-dialog");
const reviewDialog = document.querySelector("#order-review-dialog");
const whatsappOrderLink = document.querySelector("#whatsapp-order-link");
const whatsappReadyMessage = document.querySelector("#whatsapp-ready-message");
const parcelPackStage = document.querySelector("#parcel-pack-stage");
const parcelFlyingLayer = document.querySelector("#parcel-flying-layer");
const parcelBoxStack = document.querySelector("#parcel-box-stack");
const parcelBoxOpenImg = document.querySelector("#parcel-box-open-img");
const parcelPackCaption = document.querySelector("#parcel-pack-caption");
const airplaneTakeoffStage = document.querySelector("#airplane-takeoff-stage");
const airplaneContrailWrap = document.querySelector("#airplane-contrail-wrap");
const airplaneTakeoffWrap = document.querySelector("#airplane-takeoff-wrap");
const imageZoomOverlay = document.querySelector("#image-zoom-overlay");
const imageZoomModal = document.querySelector("#image-zoom-modal");
const imageZoomImg = document.querySelector("#image-zoom-img");
const imageZoomTitle = document.querySelector("#image-zoom-title");
const ownerToolbar = document.querySelector("#owner-toolbar");
const ownerAddProductBtn = document.querySelector("#owner-add-product-btn");
const ownerEditHoursBtn = document.querySelector("#owner-edit-hours-btn");
const ownerEditNoteBtn = document.querySelector("#owner-edit-note-btn");
const ownerEditNoteInlineBtn = document.querySelector("#owner-edit-note-inline-btn");
const shopNotesCard = document.querySelector("#shop-notes-card");
const shopNotesText = document.querySelector("#shop-notes-text");
const ownerNoteModal = document.querySelector("#owner-note-modal");
const ownerNoteForm = document.querySelector("#owner-note-form");
const ownerNoteTextarea = document.querySelector("#owner-note-textarea");
const ownerNoteClearBtn = document.querySelector("#owner-note-clear-btn");
const ownerNoteError = document.querySelector("#owner-note-error");
const ownerReportBtn = document.querySelector("#owner-report-btn");
const ownerCrmBtn = document.querySelector("#owner-crm-btn");
const ownerReportModal = document.querySelector("#owner-report-modal");
const reportSegmentedToggle = document.querySelector("#report-segmented-toggle");
const reportTabButtons = document.querySelectorAll(".report-tab-btn");
const downloadReportCsvBtn = document.querySelector("#download-report-csv-btn");
const reportStatusMsg = document.querySelector("#report-status-msg");
const reportChartTitle = document.querySelector("#report-chart-title");
const reportChartTooltip = document.querySelector("#report-chart-tooltip");
const reportChartContainer = document.querySelector("#report-chart-container");
const reportTotalVisits = document.querySelector("#report-total-visits");
const reportTotalOrders = document.querySelector("#report-total-orders");
const reportConversionRate = document.querySelector("#report-conversion-rate");
const reportTotalRevenue = document.querySelector("#report-total-revenue");
const ownerSeedCatalogBtn = document.querySelector("#owner-seed-catalog-btn");
const ownerLogoutBtn = document.querySelector("#owner-logout-btn");
const contactShopHours = document.querySelector("#contact-shop-hours");
const contactEditHoursBtn = document.querySelector("#contact-edit-hours-btn");
const shopHoursText = document.querySelector("#shop-hours-text");
const ownerHoursModal = document.querySelector("#owner-hours-modal");
const ownerHoursForm = document.querySelector("#owner-hours-form");
const ownerOpenTimeInput = document.querySelector("#owner-open-time-input");
const ownerCloseTimeInput = document.querySelector("#owner-close-time-input");
const ownerShopNoteInput = document.querySelector("#owner-shop-note-input");
const ownerShopClosedToday = document.querySelector("#owner-shop-closed-today");
const ownerHoursError = document.querySelector("#owner-hours-error");
const ownerAuthModal = document.querySelector("#owner-auth-modal");
const ownerAuthForm = document.querySelector("#owner-auth-form");
const ownerEmailInput = document.querySelector("#owner-email-input");
const ownerPasswordInput = document.querySelector("#owner-password-input");
const ownerAuthError = document.querySelector("#owner-auth-error");
const ownerProductModal = document.querySelector("#owner-product-form-modal");
const ownerProductModalTitle = document.querySelector("#owner-product-modal-title");
const ownerProductForm = document.querySelector("#owner-product-form");
const ownerProdName = document.querySelector("#owner-prod-name");
const ownerProdEnglish = document.querySelector("#owner-prod-english");
const ownerProdCategory = document.querySelector("#owner-prod-category");
const ownerProdSubcategory = document.querySelector("#owner-prod-subcategory");
const ownerNewSubcatInput = document.querySelector("#owner-new-subcat-input");
const ownerAddSubcatBtn = document.querySelector("#owner-add-subcat-btn");
const ownerProdImage = document.querySelector("#owner-product-image");
const ownerProductImageFile = document.querySelector("#owner-product-image-file");
const ownerImagePreview = document.querySelector("#owner-image-preview");
const ownerClearImageBtn = document.querySelector("#owner-clear-image-btn");
const ownerSizesList = document.querySelector("#owner-sizes-list");
const ownerAddSizeRowBtn = document.querySelector("#owner-add-size-row-btn");
const ownerProdAvailable = document.querySelector("#owner-prod-available");
const ownerProductError = document.querySelector("#owner-product-error");
const openRecipesBtn = document.querySelector("#open-recipes-btn");
const recipesOverlay = document.querySelector("#recipes-overlay");
const recipesBackBtn = document.querySelector("#recipes-back-btn");
const recipesAddBtn = document.querySelector("#recipes-add-btn");
const recipesCartBtn = document.querySelector("#recipes-cart-btn");
const recipesSearchInput = document.querySelector("#recipes-search-input");
const recipesSearchClear = document.querySelector("#recipes-search-clear");
const recipesVoiceBtn = document.querySelector("#recipes-voice-btn");
const recipesFilterBar = document.querySelector("#recipes-filter-bar");
const recipesFilterIndicator = document.querySelector("#filter-indicator");
const recipesGrid = document.getElementById("recipes-grid") || document.getElementById("recipe-grid");
const recipesEmptyMsg = document.querySelector("#recipes-empty-msg");
const recipeDetailModal = document.querySelector("#recipe-detail-modal");
const recipeDetailCard = recipeDetailModal ? recipeDetailModal.querySelector(".recipe-detail-card") : null;
const recipeDetailImg = document.querySelector("#recipe-detail-img");
const recipeDetailCategory = document.querySelector("#recipe-detail-category");
const recipeDetailMeta = document.querySelector("#recipe-detail-meta");
const recipeDetailTime = document.querySelector("#recipe-detail-time");
const recipeDetailServings = document.querySelector("#recipe-detail-servings");
const recipeDetailSpice = document.querySelector("#recipe-detail-spice");
const recipeDetailMasalaBadge = document.querySelector("#recipe-detail-masala-badge");
const recipeDetailTitle = document.querySelector("#recipe-detail-title");
const recipeDetailEnTitle = document.querySelector("#recipe-detail-en-title");
const recipeLangSwitch = document.querySelector("#recipe-lang-switch");
const recipeDetailIngredientsHeading = document.querySelector("#recipe-detail-ingredients-heading");
const recipeDetailIngredients = document.querySelector("#recipe-detail-ingredients");
const recipeDetailVatanSection = document.querySelector("#recipe-detail-vatan-section");
const recipeDetailVatanHeading = document.querySelector("#recipe-detail-vatan-heading");
const recipeDetailVatan = document.querySelector("#recipe-detail-vatan");
const recipeDetailStepsHeading = document.querySelector("#recipe-detail-steps-heading");
const recipeDetailSteps = document.querySelector("#recipe-detail-steps");
const recipeDetailNoteBox = document.querySelector("#recipe-detail-note-box");
const recipeDetailNoteHeading = document.querySelector("#recipe-detail-note-heading");
const recipeDetailNote = document.querySelector("#recipe-detail-note");
const recipeAddMasalaBtn = document.querySelector("#recipe-add-masala-btn");
const recipePackStepperWrap = document.querySelector("#recipe-pack-stepper-wrap");
const recipePackDecBtn = document.querySelector("#recipe-pack-dec-btn");
const recipePackQty = document.querySelector("#recipe-pack-qty");
const recipePackIncBtn = document.querySelector("#recipe-pack-inc-btn");
const recipeShareWhatsappBtn = document.querySelector("#recipe-share-whatsapp-btn");
const recipeModalClose = document.querySelector("#recipe-modal-close");
const recipeDetailCloseBtn = document.querySelector("#recipe-detail-close-btn");
const recipeFormModal = document.querySelector("#recipe-form-modal");
const recipeFormTitle = document.querySelector("#recipe-form-title");
const recipeForm = document.querySelector("#recipe-form");
const recipeInputMarathi = document.querySelector("#recipe-input-marathi");
const recipeInputEnglish = document.querySelector("#recipe-input-english");
const recipeInputCategory = document.querySelector("#recipe-input-category");
const recipeInputPreptime = document.querySelector("#recipe-input-preptime");
const recipeInputServings = document.querySelector("#recipe-input-servings");
const recipeInputSpice = document.querySelector("#recipe-input-spice");
const recipeInputProduct = document.querySelector("#recipe-input-product");
const recipeInputImage = document.querySelector("#recipe-input-image");
const recipeInputIngredients = document.querySelector("#recipe-input-ingredients");
const recipeInputVatan = document.querySelector("#recipe-input-vatan");
const recipeInputSteps = document.querySelector("#recipe-input-steps");
const recipeInputNote = document.querySelector("#recipe-input-note");
const recipeFormError = document.querySelector("#recipe-form-error");
const recipeFormCancelBtn = document.querySelector("#recipe-form-cancel-btn");
const recipeFormCloseBtn = document.querySelector("#recipe-form-close-btn");
const recipeFormSubmitBtn = document.querySelector("#recipe-form-submit-btn");
const crmOverlay = document.querySelector("#crm-overlay");
const crmBackBtn = document.querySelector("#crm-back-btn");
const crmSearchInput = document.querySelector("#crm-search-input");
const crmSearchClear = document.querySelector("#crm-search-clear");
const crmFilterBar = document.querySelector("#crm-filter-bar");
const crmFilterIndicator = document.querySelector("#crm-filter-indicator");
const crmOrdersListContainer = document.querySelector("#crm-orders-list");
const crmEmptyMsg = document.querySelector("#crm-empty-msg");
const crmSectionTabs = document.querySelector("#crm-section-tabs");
const crmOrdersPane = document.querySelector("#crm-orders-pane");
const crmFeedbackPane = document.querySelector("#crm-feedback-pane");
const crmFeedbackSummary = document.querySelector("#crm-feedback-summary");
const crmFeedbackList = document.querySelector("#crm-feedback-list");
const crmFeedbackEmptyMsg = document.querySelector("#crm-feedback-empty-msg");
const crmChecklistModal = document.querySelector("#crm-checklist-modal");
const crmChecklistOrderId = document.querySelector("#crm-checklist-order-id");
const crmChecklistTotal = document.querySelector("#crm-checklist-total");
const crmChecklistTitle = document.querySelector("#crm-checklist-title");
const crmChecklistPhone = document.querySelector("#crm-checklist-phone");
const crmChecklistAddress = document.querySelector("#crm-checklist-address");
const crmChecklistCloseBtn = document.querySelector("#crm-checklist-close-btn");
const crmChecklistProgressCount = document.querySelector("#crm-checklist-progress-count");
const crmChecklistProgressFill = document.querySelector("#crm-checklist-progress-fill");
const crmChecklistItemsContainer = document.querySelector("#crm-checklist-items");
const crmChecklistLegacyNote = document.querySelector("#crm-checklist-legacy-note");
const crmChecklistEmpty = document.querySelector("#crm-checklist-empty");
const crmChecklistFooterClose = document.querySelector("#crm-checklist-footer-close");
const crmChecklistMarkPackedBtn = document.querySelector("#crm-checklist-mark-packed-btn");
const crmPinModal = document.querySelector("#crm-pin-modal");
const crmPinForm = document.querySelector("#crm-pin-form");
const crmPinInput = document.querySelector("#crm-pin-input");
const crmPinOrderLabel = document.querySelector("#crm-pin-order-label");
const crmPinError = document.querySelector("#crm-pin-error");
const crmPinCancelBtn = document.querySelector("#crm-pin-cancel-btn");
const cartStorageKey = "sawai-masale-cart-v1";

const BASE_MENU_SECTIONS = Array.isArray(window.SAWAI_MENU_SECTIONS)
  ? window.SAWAI_MENU_SECTIONS.map((sec) => ({ ...sec }))
  : [];
let menuSections = BASE_MENU_SECTIONS.map((sec) => ({ ...sec }));
let products = [];
let productById = new Map();
const productSearchIndex = new Map();
let isOwnerMode = false;
let expandedOwnerSizesBaseId = null;
let reorderingSectionKey = null;
let shouldFocusSectionTitleInput = false;
let editingExecutiveKey = null;
let shouldFocusExecutiveInput = false;
let isCheckoutTransitionRunning = false;
let firebaseAuth = null;
let firestoreDb = null;
let editingProductState = null;
let lastReviewedOrder = null;
let currentReportRange = 7;
let currentReportRows = [];
let currentShopHours = { ...DEFAULT_SHOP_HOURS };
let currentShopNote = DEFAULT_SHOP_NOTE;
let recipesList = [];
let activeRecipeCategory = "all";
let recipeSearchQuery = "";
let activeRecipeDetailId = null;
let crmOrdersList = [];
let crmDeletedOrderIds = new Set();
const unlockedOrderIds = new Set();
let pendingPinUnlockOrderId = null;
let pendingPinUnlockAction = null;
let activeCrmFilter = "all";
let crmSearchQuery = "";
let savedCrmScrollY = 0;
let crmUnsubscribe = null;
let crmOrderPatchesMap = {};
let legacyShopInfoCrmMap = new Map();
let lastCrmSnapshotDocs = null;
let feedbacksList = [];
let feedbackUnsubscribe = null;
let feedbackCollectionDocs = [];
let ordersLogFeedbackDocs = [];
let feedbackPatchesMap = {};
let deletedFeedbackIds = new Set();
let activeCrmTab = "orders";
let activeFeedbackFilter = "all";
let editingCrmPhoneOrderId = null;
let shouldFocusCrmPhoneInput = false;
let activeCrmChecklistOrderId = null;
let expandedCrmOrderId = null;
let editingRecipeId = null;
let savedRecipesScrollY = 0;
let recipesCloseTimer = null;
let isRecipesOverlayClosing = false;
let activeRecipeDetailFlip = null;
let recipeDetailCleanupTimer = null;
let currentRecipeLang = loadSavedRecipeLang();
let recipeTranslationCache = loadRecipeTranslationCache();
const recipeTranslationInFlight = new Map();
let activeRecipeTranslationToken = 0;

function loadSavedRecipeLang() {
  try {
    const saved = String(localStorage.getItem(RECIPE_LANG_STORAGE_KEY) || "").trim();
    if (VALID_RECIPE_LANGS.has(saved)) {
      return saved;
    }
  } catch (error) {
    // Ignore storage read errors
  }
  return "mr";
}

function saveRecipeLang(lang) {
  if (!VALID_RECIPE_LANGS.has(lang)) return;
  try {
    localStorage.setItem(RECIPE_LANG_STORAGE_KEY, lang);
  } catch (error) {
    // Ignore storage write errors
  }
}

function loadRecipeTranslationCache() {
  try {
    const raw = localStorage.getItem(RECIPE_TRANSLATION_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (error) {
    return {};
  }
}

function persistRecipeTranslationCache() {
  try {
    localStorage.setItem(RECIPE_TRANSLATION_CACHE_KEY, JSON.stringify(recipeTranslationCache));
  } catch (error) {
    // Ignore storage write errors
  }
}

const SEARCH_SYNONYMS = {
  "कांदा": "kanda",
  "लसूण": "lasun",
  "लसून": "lasun",
  "lahsun": "lasun",
  "lasoon": "lasun",
  "lassun": "lasun",
  "चिकन": "chicken",
  "मटण": "mutton",
  "मटन": "mutton",
  "मिसळ": "misal",
  "misal": "misal",
  "रस्सा": "rassa",
  "सुक्का": "sukka",
  "suka": "sukka",
  "बिर्याणी": "biryani",
  "कोल्हापुरी": "kolhapuri",
  "कोल्हापूरी": "kolhapuri",
  "kolhapuri": "kolhapuri",
  "सावजी": "saoji",
  "savji": "saoji",
  "वऱ्हाडी": "varhadi",
  "वर्हाडी": "varhadi",
  "खानदेशी": "khandeshi",
  "खान्देशी": "khandeshi",
  "चटणी": "chutney",
  "लोणचे": "pickle",
  "lonche": "pickle",
  "हळद": "turmeric",
  "halad": "turmeric",
  "मिरची": "chilli",
  "mirchi": "chilli",
  "धने": "coriander",
  "जिरे": "cumin",
  "जीरे": "cumin",
  "jeera": "cumin",
  "गरम": "garam",
  "संडे": "sunday",
  "स्पेशल": "special",
  "गोडा": "goda",
  "काळा": "kala",
  "kala": "kala",
  "सवाई": "sawai",
  "सोहम": "soham",
  "हिंग": "hing",
  "हींग": "hing",
  "hing": "hing",
  "asafoetida": "hing",
  "dedhia": "dedhia",
  "dedhiya": "dedhia",
  "देधिया": "dedhia",
  "shreya": "shreya",
  "श्रेया": "shreya",
  "gajraj": "gajraj",
  "गजराज": "gajraj",
  "rasoi": "rasoi",
  "रसोई": "rasoi",
  "kokum": "kokum",
  "कोकम": "kokum",
  "kokani": "kokani",
  "कोकणी": "kokani",
  "papad": "papad",
  "पापड": "papad",
  "kairi": "kairi",
  "कैरी": "kairi",
  "khajur": "khajur",
  "खजूर": "khajur",
  "mtr": "mtr",
  "syrup": "syrup",
  "सरबत": "syrup",
  "gift": "gift",
  "गिफ्ट": "gift",
  "मसाला": "masala",
  "मसाले": "masala",
  "masale": "masala"
};

const STOP_WORDS = new Set([
  "show", "me", "give", "find", "search", "for", "all", "the", "a", "an",
  "want", "need", "i", "please", "kind", "of", "about", "with", "masala",
  "दखा", "दाखवा", "मला", "हवे", "पाहिजे"
]);

function normalizeSearchTokens(rawQuery, { stripGenericMasala = true } = {}) {
  if (!rawQuery) return [];
  const rawTokens = rawQuery
    .toLowerCase()
    .replace(/[.,!?/\\-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => SEARCH_SYNONYMS[word] || word);

  const withoutFillers = rawTokens.filter((word) => word === "masala" || !STOP_WORDS.has(word));
  if (stripGenericMasala && withoutFillers.some((word) => word !== "masala")) {
    return withoutFillers.filter((word) => word !== "masala");
  }
  return withoutFillers;
}

function parseOptionalPrice(rawPrice) {
  if (rawPrice === null || rawPrice === undefined || rawPrice === "") return null;
  const numeric = typeof rawPrice === "number" ? rawPrice : Number(String(rawPrice).trim());
  return Number.isFinite(numeric) && numeric >= 0 ? numeric : null;
}

function getProductUnitPrice(product) {
  if (!product) return 0;
  const price = parseOptionalPrice(product.price);
  return price !== null && price > 0 ? price : 0;
}

function formatPriceLabel(price) {
  const numeric = parseOptionalPrice(price);
  return numeric !== null && numeric > 0 ? `₹${numeric}` : "";
}

function formatPacketSizeChipLabel(rawSize) {
  const clean = String(rawSize || "").trim().replace(/\s+/g, " ");
  if (!clean) return "";
  return clean
    .replace(/(\d+(?:\.\d+)?)\s*(?:gm|grams?)\.?(?=\s|$)/gi, "$1g")
    .replace(/(\d+(?:\.\d+)?)\s*(?:kg|kgs?)\.?(?=\s|$)/gi, "$1kg")
    .replace(/(\d+(?:\.\d+)?)\s*(?:ml)\.?(?=\s|$)/gi, "$1ml")
    .replace(/(\d+(?:\.\d+)?)\s*(?:ltr|ltrs|liter|liters|l)\.?(?=\s|$)/gi, "$1L");
}

const ASSIGNABLE_BRAND_KEYS = ["Sawai", "Sohum", "Shreya", "Gajraj", "Rasoi", "Other Brands"];
const DEFAULT_BRAND_SUBCATEGORIES = Object.freeze({
  Sawai: [
    "प्रीमियम मसाले",
    "कोल्हापुरी मसाले",
    "मालवणी मसाले",
    "खान्देशी मसाले",
    "सावजी मसाले",
    "वऱ्हाडी मसाले",
    "मुंबई मसाले",
    "धनगरी मसाले",
    "मिसळ मसाला",
    "आगरी मसाले",
    "व्हेज मसाला",
    "वाटण",
    "चटणी व ठेचा",
    "लोणची",
    "उडीद पापड",
    "सवाई गिफ्ट बॉक्स"
  ],
  Sohum: [],
  Shreya: [],
  Gajraj: [],
  Rasoi: [],
  "Other Brands": []
});

function getBrandCategoryKey(brandValue) {
  const b = String(brandValue || "").trim();
  if (b === "Sawai" || b === "Sohum" || b === "Shreya" || b === "Gajraj" || b === "Rasoi") {
    return b;
  }
  return "Other Brands";
}

function normalizeBrandSubcategoriesMap(rawMap) {
  const next = {};
  ASSIGNABLE_BRAND_KEYS.forEach((key) => {
    const sourceList = rawMap && Array.isArray(rawMap[key])
      ? rawMap[key]
      : DEFAULT_BRAND_SUBCATEGORIES[key];
    const seen = new Set();
    const cleaned = [];
    sourceList.forEach((entry) => {
      const label = String(entry || "").trim();
      const lower = label.toLowerCase();
      if (label && !seen.has(lower)) {
        seen.add(lower);
        cleaned.push(label);
      }
    });
    next[key] = cleaned;
  });
  return next;
}

function loadInitialBrandSubcategories() {
  try {
    const cached = localStorage.getItem(BRAND_SUBCATEGORIES_CACHE_KEY);
    if (cached) {
      return normalizeBrandSubcategoriesMap(JSON.parse(cached));
    }
  } catch (error) {
    console.warn("Could not read cached sub-categories.", error);
  }
  return normalizeBrandSubcategoriesMap(DEFAULT_BRAND_SUBCATEGORIES);
}

let brandSubcategories = loadInitialBrandSubcategories();

function loadInitialSectionOrder() {
  try {
    const cached = localStorage.getItem(SECTION_ORDER_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.warn("Could not read cached section order.", error);
  }
  return {};
}

let sectionProductOrder = loadInitialSectionOrder();

function normalizeSectionTitlesMap(rawMap) {
  const next = {};
  if (!rawMap || typeof rawMap !== "object" || Array.isArray(rawMap)) return next;
  Object.entries(rawMap).forEach(([secId, title]) => {
    const cleanId = String(secId || "").trim();
    const cleanTitle = String(title || "").trim();
    if (cleanId && cleanTitle) {
      next[cleanId] = cleanTitle;
    }
  });
  return next;
}

function loadInitialSectionTitles() {
  try {
    const cached = localStorage.getItem(SECTION_TITLES_CACHE_KEY);
    if (cached) {
      return normalizeSectionTitlesMap(JSON.parse(cached));
    }
  } catch (error) {
    console.warn("Could not read cached section titles.", error);
  }
  return {};
}

function applySectionTitleOverrides(baseSections, overrides) {
  const safeOverrides = normalizeSectionTitlesMap(overrides);
  return (Array.isArray(baseSections) ? baseSections : []).map((sec) => ({
    ...sec,
    label: safeOverrides[sec.id] || sec.label
  }));
}

let sectionTitleOverrides = loadInitialSectionTitles();
menuSections = applySectionTitleOverrides(BASE_MENU_SECTIONS, sectionTitleOverrides);

async function persistBrandSubcategories(nextMap) {
  brandSubcategories = normalizeBrandSubcategoriesMap(nextMap);
  try {
    localStorage.setItem(BRAND_SUBCATEGORIES_CACHE_KEY, JSON.stringify(brandSubcategories));
  } catch (error) {
    console.warn("Could not cache sub-categories locally.", error);
  }
  if (firestoreDb) {
    await firestoreDb
      .collection("settings")
      .doc("shopInfo")
      .set({ brandSubcategories }, { merge: true });
  }
}

function resolveDefaultSubcategoryForProduct(brand, menuSection) {
  const brandKey = getBrandCategoryKey(brand);
  if (brandKey !== "Sawai") return "";
  const baseObj = BASE_MENU_SECTIONS.find((s) => s.id === menuSection);
  const liveObj = Array.isArray(menuSections)
    ? menuSections.find((s) => s.id === menuSection)
    : null;
  if (!baseObj || !liveObj) return "";
  return DEFAULT_BRAND_SUBCATEGORIES.Sawai.includes(baseObj.label) ? liveObj.label : "";
}

function inferBrandFromLegacy(raw, normalizedBaseId, normalizedName, normalizedEnglishName) {
  const explicitBrand = raw.brand ? String(raw.brand).trim() : "";
  const rawCategory = raw.category ? String(raw.category).trim() : "";
  if (PRIMARY_BRAND_FILTERS.has(rawCategory)) return rawCategory;
  if (rawCategory === "Other Brands") return explicitBrand || "Other Brands";
  if (explicitBrand) return explicitBrand;

  const haystack = `${normalizedBaseId} ${normalizedName} ${normalizedEnglishName}`.toLowerCase();
  if (haystack.includes("sohum") || haystack.includes("soham") || haystack.includes("सोहम")) return "Sohum";
  if (haystack.includes("shreya") || haystack.includes("श्रेया")) return "Shreya";
  if (haystack.includes("gajraj") || haystack.includes("गजराज")) return "Gajraj";
  if (haystack.includes("rasoi") || haystack.includes("रसोई")) return "Rasoi";
  if (
    haystack.includes("kokani") ||
    haystack.includes("dedhia") ||
    haystack.includes("kairi") ||
    haystack.includes("khajur") ||
    haystack.includes("kokum") ||
    haystack.includes("mtr") ||
    haystack.includes("papad") && !haystack.includes("sawai") && !haystack.includes("udid") ||
    haystack.includes("syrup") ||
    haystack.includes("कोकणी") ||
    haystack.includes("देढिया") ||
    haystack.includes("कैरी") ||
    haystack.includes("खजूर") ||
    haystack.includes("कोकम")
  ) {
    return "Other Brands";
  }
  return "Sawai";
}

function normalizeCatalogProduct(raw, fallbackId) {
  if (!raw || !raw.baseId || !raw.name) return null;
  if (
    raw.baseId === "mango-pickle-sp" ||
    raw.name === "सवाई आंबा लोणचे (स्पेशल)" ||
    (raw.englishName && String(raw.englishName).trim().toLowerCase() === "sawai pickle mango sp")
  ) {
    return null;
  }
  const rawCategory = raw.category || "other";
  const isLegacyVegMasale = (
    rawCategory === "व्हेज मसाले" ||
    rawCategory === "Veg Masale" ||
    rawCategory === "व्हेज बिर्याणी मसाला" ||
    rawCategory === "Veg Biryani Masala" ||
    rawCategory === "व्हेज मसाला" ||
    rawCategory === "veg-masala"
  );
  const isLegacyMisalCategory = (
    rawCategory === "पुणेरी मसाले" ||
    rawCategory === "नाशिक मसाले" ||
    rawCategory === "Puneri Masale" ||
    rawCategory === "Nashik Masale" ||
    rawCategory === "मिसळ मसाला"
  );
  const isVegMasalaItem = (
    isLegacyVegMasale ||
    raw.baseId === "vegetable-biryani-masala" ||
    raw.baseId === "kolhapuri-akha-masur" ||
    raw.baseId === "kolhapuri-akkha-masoor" ||
    raw.baseId === "kolhapuri-bharli-vangi" ||
    raw.baseId === "khandeshi-shevbhaji" ||
    raw.baseId === "mumbai-pavbhaji-masala" ||
    [
      "सवाई व्हेज बिर्याणी मसाला",
      "सवाई कोल्हापूरी अख्खा मसूर मसाला",
      "सवाई कोल्हापूरी भरली वांगी मसाला",
      "सवाई खान्देशी शेवभाजी मसाला",
      "सवाई मुंबई पावभाजी मसाला"
    ].includes(String(raw.name || "").trim())
  );
  const isLegacySavji = rawCategory === "सावजी" || rawCategory === "सावजी मसाले" || rawCategory === "Saoji" || rawCategory === "Saoji Masale" || rawCategory === "savji";
  const isLegacyVarhadi = rawCategory === "वऱ्हाडी" || rawCategory === "वर्हाडी" || rawCategory === "वऱ्हाडी मसाले" || rawCategory === "Varhadi" || rawCategory === "Varhadi Masale" || rawCategory === "varhadi";
  const category = isLegacyMisalCategory
    ? "misal"
    : (isLegacyVegMasale
      ? "veg-masala"
      : (isLegacySavji
        ? "savji"
        : (isLegacyVarhadi
          ? "varhadi"
          : (rawCategory === "सावजी व वऱ्हाडी" ? "special" : rawCategory))));
  const isLegacyKairi500 = (
    raw.baseId === "kairi-panhe-500ml" ||
    raw.name === "कैरी पन्हे (५०० मि.ली.)" ||
    (raw.englishName && String(raw.englishName).trim().toLowerCase() === "kairi panhe 500 ml.")
  );
  const normalizedBaseId = isLegacyKairi500 ? "kairi-panhe" : String(raw.baseId);
  const normalizedName = isLegacyKairi500 ? "कैरी पन्हे" : String(raw.name);
  const normalizedEnglishName = isLegacyKairi500
    ? "Kairi Panhe"
    : (raw.englishName ? String(raw.englishName) : "");
  const unit = isLegacyKairi500
    ? "500 ML."
    : (String(raw.unit || raw.size || raw.packSize || "").trim() || "Standard");
  const id = String(raw.id || fallbackId || "").trim();
  if (!id) return null;
  const brand = inferBrandFromLegacy(raw, normalizedBaseId, normalizedName, normalizedEnglishName);
  const resolvedPrice = parseOptionalPrice(raw.price !== undefined ? raw.price : raw.mrp);
  const resolvedMrp = parseOptionalPrice(raw.mrp !== undefined ? raw.mrp : raw.price);
  let menuSection = raw.menuSection || (typeof window.getMenuSectionId === "function"
    ? window.getMenuSectionId(normalizedBaseId, category)
    : "other");
  if (isLegacyKairi500) {
    menuSection = "syrups-beverages";
  }
  const misalHaystack = `${normalizedBaseId} ${normalizedName} ${normalizedEnglishName}`.toLowerCase();
  if (
    isLegacyMisalCategory ||
    menuSection === "puneri" ||
    menuSection === "nashik" ||
    menuSection === "पुणेरी मसाले" ||
    menuSection === "नाशिक मसाले" ||
    menuSection === "मिसळ मसाला" ||
    misalHaystack.includes("मिसळ") ||
    misalHaystack.includes("misal")
  ) {
    menuSection = "misal";
  }
  if (
    isVegMasalaItem ||
    menuSection === "व्हेज मसाले" ||
    menuSection === "Veg Masale" ||
    menuSection === "व्हेज बिर्याणी मसाला" ||
    menuSection === "Veg Biryani Masala" ||
    menuSection === "व्हेज मसाला" ||
    menuSection === "veg-masala"
  ) {
    menuSection = "veg-special";
  }
  if (isLegacySavji || menuSection === "सावजी" || menuSection === "सावजी मसाले") {
    menuSection = "savji";
  }
  if (isLegacyVarhadi || menuSection === "वऱ्हाडी" || menuSection === "वर्हाडी" || menuSection === "वऱ्हाडी मसाले") {
    menuSection = "varhadi";
  }
  if (menuSection === "savji-varhadi" || menuSection === "सावजी व वऱ्हाडी" || rawCategory === "सावजी व वऱ्हाडी") {
    const haystack = `${normalizedBaseId} ${normalizedName} ${normalizedEnglishName}`.toLowerCase();
    if (haystack.includes("सावजी") || haystack.includes("saoji") || haystack.includes("savji")) {
      menuSection = "savji";
    } else if (haystack.includes("वऱ्हाडी") || haystack.includes("वर्हाडी") || haystack.includes("varhadi")) {
      menuSection = "varhadi";
    }
  }
  const hasExplicitSubcat = Object.prototype.hasOwnProperty.call(raw, "subcategory");
  const subcategory = hasExplicitSubcat
    ? String(raw.subcategory || "").trim()
    : resolveDefaultSubcategoryForProduct(brand, menuSection);
  const descriptions = window.SAWAI_CATEGORY_DESCRIPTIONS || {};
  return {
    id,
    baseId: normalizedBaseId,
    brand,
    name: normalizedName,
    englishName: normalizedEnglishName,
    category,
    subcategory,
    menuSection,
    image: raw.image ? String(raw.image) : "assets/sawai-logo.png",
    description: raw.description ? String(raw.description) : (descriptions[category] || ""),
    price: resolvedPrice,
    mrp: resolvedMrp,
    size: isLegacyKairi500 ? "500 ML." : String(raw.size || unit),
    unit,
    available: raw.available === false ? false : true,
    sortOrder: typeof raw.sortOrder === "number" ? raw.sortOrder : Number.MAX_SAFE_INTEGER
  };
}

function postNormalizeCatalog(items) {
  const kairiVariants = items.filter((item) => item.baseId === "kairi-panhe");
  if (kairiVariants.length <= 1) return items;

  const nonKairi = items.filter((item) => item.baseId !== "kairi-panhe");
  const seenUnits = new Set();
  const dedupedKairi = [];

  kairiVariants
    .slice()
    .sort((a, b) => {
      const a500 = /500\s*ml/i.test(a.unit) ? 0 : 1;
      const b500 = /500\s*ml/i.test(b.unit) ? 0 : 1;
      return a500 - b500;
    })
    .forEach((variant) => {
      const unitKey = variant.unit.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (seenUnits.has(unitKey)) return;
      seenUnits.add(unitKey);
      dedupedKairi.push(variant);
    });

  const minSortOrder = Math.min(
    ...kairiVariants.map((item) => (Number.isFinite(item.sortOrder) ? item.sortOrder : Number.MAX_SAFE_INTEGER))
  );
  dedupedKairi.forEach((variant, index) => {
    variant.sortOrder = minSortOrder + index * 0.001;
  });

  const combined = [...nonKairi, ...dedupedKairi];
  combined.sort((a, b) => (a.sortOrder - b.sortOrder) || a.id.localeCompare(b.id));
  return combined;
}

function loadInitialCatalog() {
  try {
    const cached = localStorage.getItem(LIVE_CATALOG_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const normalized = postNormalizeCatalog(
          parsed.map((item) => normalizeCatalogProduct(item, item && item.id)).filter(Boolean)
        );
        if (normalized.length > 0) return normalized;
      }
    }
  } catch (error) {
    console.warn("Could not read cached live catalog; using bundled catalog.", error);
  }
  return window.SAWAI_PRODUCTS.map((item, index) => ({ ...item, sortOrder: index }));
}

const PRIMARY_BRAND_FILTERS = new Set(["Sawai", "Shreya", "Sohum", "Gajraj", "Rasoi"]);

function matchesBrandFilter(product, brandValue) {
  if (!brandValue || brandValue === "all") return true;
  const productBrand = product.brand || "Sawai";
  if (brandValue === "other") {
    return !PRIMARY_BRAND_FILTERS.has(productBrand);
  }
  return productBrand === brandValue;
}

function rebuildCatalogIndexes(nextProducts) {
  products = nextProducts;
  productById = new Map(products.map((product) => [product.id, product]));
  productSearchIndex.clear();
  products.forEach((product) => {
    const rawFields = [
      product.brand,
      product.subcategory,
      product.name,
      product.englishName,
      product.baseId.replace(/-/g, " "),
      product.category
    ].filter(Boolean).join(" ");
    const normalizedTokens = normalizeSearchTokens(rawFields, { stripGenericMasala: false });
    productSearchIndex.set(product.id, `${rawFields.toLowerCase()} ${normalizedTokens.join(" ")}`);
  });
}

rebuildCatalogIndexes(loadInitialCatalog());

function productMatchesTokens(product, queryTokens) {
  if (queryTokens.length === 0) return true;
  const searchableText = productSearchIndex.get(product.id) || "";
  return queryTokens.every((token) => searchableText.includes(token));
}

function getActiveBrandButton() {
  return (
    Array.from(brandFilterButtons).find((button) => button.dataset.brand === activeBrand) ||
    brandFilterButtons[0] ||
    null
  );
}

function moveBrandIndicator(activeButton, instant = false) {
  if (!brandFilterBar || !brandSlidingIndicator || !activeButton) return;
  const left = activeButton.offsetLeft;
  const width = activeButton.offsetWidth;
  const top = activeButton.offsetTop;
  const height = activeButton.offsetHeight;
  if (!width || !height) return;

  if (instant) {
    brandSlidingIndicator.style.transition = "none";
  }
  brandSlidingIndicator.style.top = `${top}px`;
  brandSlidingIndicator.style.height = `${height}px`;
  brandSlidingIndicator.style.width = `${width}px`;
  brandSlidingIndicator.style.transform = `translateX(${left}px)`;

  if (instant) {
    void brandSlidingIndicator.offsetWidth;
    brandSlidingIndicator.style.transition = "";
  } else if (typeof brandFilterBar.scrollTo === "function") {
    const scrollTarget = left - (brandFilterBar.clientWidth / 2) + (width / 2);
    brandFilterBar.scrollTo({
      left: Math.max(0, scrollTarget),
      behavior: "smooth"
    });
  }
}

function setActiveBrand(brandValue, { instant = false } = {}) {
  activeBrand = brandValue;
  activeSubcategory = "all";
  reorderingSectionKey = null;
  shouldFocusSectionTitleInput = false;
  let activeBtn = null;
  brandFilterButtons.forEach((button) => {
    const isActive = button.dataset.brand === brandValue;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
    if (isActive) activeBtn = button;
  });
  if (activeBtn) {
    moveBrandIndicator(activeBtn, instant);
  }
  renderSubcategoryFilters();
}

const activeCategory = "all";
let activeBrand = "all";
let activeSubcategory = "all";
let searchQuery = "";
let cart = loadCart();

function showMenuStatus(message) {
  menuStatus.textContent = message;
  menuStatus.hidden = false;
}

function formatPhoneDisplay(number) {
  const cleanDigits = String(number || "").replace(/\D/g, "");
  const nationalNumber = cleanDigits.startsWith("91") && cleanDigits.length === 12
    ? cleanDigits.slice(2)
    : (cleanDigits.length === 10 ? cleanDigits : null);
  return nationalNumber
    ? `+91 ${nationalNumber.slice(0, 5)} ${nationalNumber.slice(5)}`
    : `+${cleanDigits || number}`;
}

function parseExecutiveIndianMobile(value) {
  let digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  if (!/^[6-9]\d{9}$/.test(digits)) return null;
  return {
    national10: digits,
    phone12: `91${digits}`,
    formatted: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`
  };
}

function normalizeExecutivePhonesMap(rawMap) {
  const next = {};
  if (!rawMap || typeof rawMap !== "object" || Array.isArray(rawMap)) return next;
  Object.entries(rawMap).forEach(([execName, rawPhone]) => {
    const cleanName = String(execName || "").trim();
    const parsed = parseExecutiveIndianMobile(rawPhone);
    if (cleanName && parsed) {
      next[cleanName] = parsed.phone12;
    }
  });
  return next;
}

function loadInitialExecutivePhones() {
  try {
    const cached = localStorage.getItem(EXECUTIVE_PHONES_CACHE_KEY);
    if (cached) {
      return normalizeExecutivePhonesMap(JSON.parse(cached));
    }
  } catch (error) {
    console.warn("Could not read cached executive phone numbers.", error);
  }
  return {};
}

let executivePhonesMap = loadInitialExecutivePhones();

function getResolvedExecutivePhone(exec) {
  const override = exec && exec.name ? executivePhonesMap[exec.name] : null;
  if (override) return override;
  const parsed = exec && exec.phone ? parseExecutiveIndianMobile(exec.phone) : null;
  return parsed ? parsed.phone12 : String((exec && exec.phone) || "").replace(/\D/g, "");
}

function syncExecutiveExternalLinks(execName, phone12) {
  const formatted = formatPhoneDisplay(phone12);
  document.querySelectorAll("[data-executive-phone]").forEach((el) => {
    if (el.dataset.executivePhone !== execName) return;
    if (el.tagName === "A") {
      el.href = `tel:+${phone12}`;
    }
    el.textContent = formatted;
  });
  document.querySelectorAll("[data-executive-whatsapp]").forEach((el) => {
    if (el.dataset.executiveWhatsapp !== execName) return;
    if (el.tagName === "A") {
      el.href = `https://wa.me/${phone12}`;
    }
  });
}

async function saveExecutiveMobilePhone(execName, rawValue, saveBtn, errorEl) {
  const parsed = parseExecutiveIndianMobile(rawValue);
  if (!parsed) {
    if (errorEl) {
      errorEl.textContent = "Enter a valid 10-digit Indian mobile number.";
      errorEl.hidden = false;
    }
    const row = saveBtn ? saveBtn.closest(".contact-executive-row") : null;
    const inputEl = row ? row.querySelector(".executive-phone-input") : null;
    if (inputEl) inputEl.focus();
    return;
  }

  if (errorEl) {
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  const nextMap = {
    ...executivePhonesMap,
    [execName]: parsed.phone12
  };
  executivePhonesMap = nextMap;

  try {
    localStorage.setItem(EXECUTIVE_PHONES_CACHE_KEY, JSON.stringify(executivePhonesMap));
  } catch (error) {
    console.warn("Could not cache executive phone numbers locally.", error);
  }

  if (saveBtn) saveBtn.disabled = true;
  try {
    if (firestoreDb) {
      await firestoreDb
        .collection("settings")
        .doc("shopInfo")
        .set({ executivePhones: executivePhonesMap }, { merge: true });
    }
  } catch (error) {
    console.error("Failed to save executive mobile number to Firestore.", error);
    if (errorEl) {
      errorEl.textContent = "Could not save to Firestore. Check permissions.";
      errorEl.hidden = false;
    }
    if (saveBtn) saveBtn.disabled = false;
    return;
  }

  editingExecutiveKey = null;
  shouldFocusExecutiveInput = false;
  renderShopExecutives();
  showStoreToast("Mobile number updated! ✓");
}

function renderShopExecutives() {
  const container = document.querySelector("#contact-executives");
  if (!container) return;

  const executives = Array.isArray(window.SAWAI_SHOP_CONFIG.executives)
    ? window.SAWAI_SHOP_CONFIG.executives
      .filter((exec) => exec && exec.name && /^\d{10,15}$/.test(getResolvedExecutivePhone(exec)))
    : [];

  container.replaceChildren();
  if (executives.length === 0) {
    container.hidden = true;
    return;
  }

  container.hidden = false;
  container.append(makeElement("small", "contact-executives-heading", "Shop Executives"));

  executives.forEach((exec) => {
    const resolvedPhone = getResolvedExecutivePhone(exec);
    const parsed = parseExecutiveIndianMobile(resolvedPhone);
    const isEditingThis = Boolean(isOwnerMode && editingExecutiveKey === exec.name);

    const row = makeElement("div", "contact-executive-row");
    const info = makeElement("div", "contact-executive-info");
    info.append(makeElement("strong", "", exec.name));

    if (isEditingThis) {
      const editor = makeElement("div", "executive-phone-editor");
      const input = document.createElement("input");
      input.type = "tel";
      input.className = "executive-phone-input";
      input.inputMode = "numeric";
      input.maxLength = 14;
      input.placeholder = "10-digit mobile";
      input.value = parsed ? parsed.national10 : resolvedPhone;
      input.setAttribute("aria-label", `Mobile number for ${exec.name}`);

      const saveBtn = makeElement("button", "executive-phone-save-btn", "Save ✓");
      saveBtn.type = "button";
      saveBtn.dataset.saveExecutivePhone = exec.name;

      const cancelBtn = makeElement("button", "executive-phone-cancel-btn", "Cancel");
      cancelBtn.type = "button";
      cancelBtn.dataset.cancelExecutivePhone = exec.name;

      const errorEl = makeElement("small", "executive-phone-error", "");
      errorEl.hidden = true;

      input.addEventListener("input", () => {
        if (!errorEl.hidden) {
          errorEl.textContent = "";
          errorEl.hidden = true;
        }
      });
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          saveBtn.click();
        } else if (event.key === "Escape") {
          event.preventDefault();
          cancelBtn.click();
        }
      });

      editor.append(input, saveBtn, cancelBtn);
      row.append(info, editor, errorEl);

      if (shouldFocusExecutiveInput) {
        shouldFocusExecutiveInput = false;
        setTimeout(() => {
          if (document.body.contains(input)) {
            input.focus({ preventScroll: true });
            input.select();
          }
        }, 20);
      }
    } else {
      const actions = makeElement("div", "contact-executive-actions");
      const phoneLink = makeElement("a", "contact-executive-phone", formatPhoneDisplay(resolvedPhone));
      phoneLink.href = `tel:+${resolvedPhone}`;
      phoneLink.dataset.executivePhoneLink = exec.name;
      actions.append(phoneLink);

      if (isOwnerMode) {
        const editBtn = makeElement("button", "executive-edit-phone-btn", "✏️ Edit");
        editBtn.type = "button";
        editBtn.dataset.editExecutivePhone = exec.name;
        editBtn.setAttribute("aria-label", `Edit mobile number for ${exec.name}`);
        actions.append(editBtn);
      }

      row.append(info, actions);
    }

    container.append(row);
    syncExecutiveExternalLinks(exec.name, resolvedPhone);
  });
}

function setupExecutivePhoneListeners() {
  const container = document.querySelector("#contact-executives");
  if (!container) return;

  container.addEventListener("click", (event) => {
    if (!isOwnerMode) return;

    const editBtn = event.target.closest("button[data-edit-executive-phone]");
    if (editBtn) {
      editingExecutiveKey = editBtn.dataset.editExecutivePhone || null;
      shouldFocusExecutiveInput = true;
      renderShopExecutives();
      return;
    }

    const cancelBtn = event.target.closest("button[data-cancel-executive-phone]");
    if (cancelBtn) {
      editingExecutiveKey = null;
      shouldFocusExecutiveInput = false;
      renderShopExecutives();
      return;
    }

    const saveBtn = event.target.closest("button[data-save-executive-phone]");
    if (saveBtn) {
      const execName = saveBtn.dataset.saveExecutivePhone;
      const row = saveBtn.closest(".contact-executive-row");
      const inputEl = row ? row.querySelector(".executive-phone-input") : null;
      const errorEl = row ? row.querySelector(".executive-phone-error") : null;
      if (execName && inputEl) {
        saveExecutiveMobilePhone(execName, inputEl.value, saveBtn, errorEl);
      }
    }
  });
}

setupExecutivePhoneListeners();

function configureShopContact() {
  const number = window.SAWAI_SHOP_CONFIG.whatsappNumber;
  if (!/^\d{10,15}$/.test(number)) {
    showMenuStatus("The shop WhatsApp number is invalid. Check the international number in products.js.");
    renderShopExecutives();
    return;
  }

  const displayNumber = formatPhoneDisplay(number);

  document.querySelectorAll("[data-shop-phone]").forEach((link) => {
    link.href = `tel:+${number}`;
  });
  document.querySelectorAll("[data-shop-whatsapp]").forEach((link) => {
    link.href = `https://wa.me/${number}`;
  });
  document.querySelector(".contact-number").textContent = displayNumber;
  const footerPhoneNumber = document.querySelector(".footer-phone-number");
  if (footerPhoneNumber) {
    footerPhoneNumber.textContent = displayNumber;
  } else {
    const footerPhone = document.querySelector(".footer-phone, .footer-phone-link");
    if (footerPhone) {
      footerPhone.textContent = displayNumber;
    }
  }
  renderShopExecutives();
}

function loadCart() {
  try {
    const storedCart = localStorage.getItem(cartStorageKey);
    if (!storedCart) return [];

    const savedItems = JSON.parse(storedCart);
    if (!Array.isArray(savedItems)) throw new TypeError("Saved cart must be an array.");

    const mergedItems = new Map();
    savedItems.forEach((item) => {
      if (!item
        || !productById.has(item.productId)
        || !Number.isInteger(item.quantity)
        || item.quantity <= 0) return;

      mergedItems.set(item.productId, (mergedItems.get(item.productId) || 0) + item.quantity);
    });
    return [...mergedItems].map(([productId, quantity]) => ({
      productId,
      quantity,
      unitPrice: getProductUnitPrice(productById.get(productId))
    }));
  } catch (error) {
    console.error("Could not read the saved cart.", error);
    showMenuStatus("The saved cart could not be read. A new cart has been started.");
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the cart.", error);
    showMenuStatus("The cart could not be saved in this browser. It may be lost when this page closes.");
  }
}

function makeElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function createCartButtonIconSvg() {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS(svgNS, "path");
  path.setAttribute("d", "M3 4h2l2.2 11.4a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L21 8H6");
  const c1 = document.createElementNS(svgNS, "circle");
  c1.setAttribute("cx", "10");
  c1.setAttribute("cy", "20");
  c1.setAttribute("r", "1.3");
  const c2 = document.createElementNS(svgNS, "circle");
  c2.setAttribute("cx", "18");
  c2.setAttribute("cy", "20");
  c2.setAttribute("r", "1.3");
  svg.append(path, c1, c2);
  return svg;
}

function createMenuProductRow(product, { isReordering = false, isFirst = false, isLast = false } = {}) {
  const row = makeElement("li", `menu-product-row product-card${isReordering ? " is-reordering" : ""}`);
  row.dataset.baseId = product.baseId;

  const summary = makeElement("div", "menu-product-summary");
  const availableVariants = product.variants.filter((variant) => variant.available !== false);
  const isUnavailable = availableVariants.length === 0;
  if (isUnavailable) {
    row.classList.add("is-unavailable");
  }

  const thumbButton = makeElement("button", "menu-product-thumb-btn product-thumb-container");
  thumbButton.type = "button";
  thumbButton.style.cursor = "pointer";
  thumbButton.setAttribute("aria-label", `View ${product.name} image`);

  const thumbImg = makeElement("img", "menu-product-thumb");
  thumbImg.src = product.image || "assets/sawai-logo.png";
  thumbImg.alt = product.name;
  thumbImg.loading = "lazy";
  thumbImg.onerror = () => {
    thumbImg.onerror = null;
    thumbImg.src = "assets/sawai-logo.png";
  };
  thumbButton.append(thumbImg);

  const titleGroup = makeElement("div", "menu-product-title");
  const name = makeElement("span", "menu-product-name", product.name);
  name.title = product.description;
  titleGroup.append(name);
  if (product.englishName) {
    titleGroup.append(makeElement("small", "menu-product-en", product.englishName));
  }
  if (!isUnavailable && availableVariants.length > 0) {
    const chipsRow = makeElement("div", "product-size-chips");
    chipsRow.setAttribute("aria-label", "Available packet sizes");
    const seenChipLabels = new Set();
    availableVariants.forEach((variant) => {
      const chipLabel = formatPacketSizeChipLabel(variant.unit || variant.size);
      if (!chipLabel || seenChipLabels.has(chipLabel)) return;
      seenChipLabels.add(chipLabel);
      chipsRow.append(makeElement("span", "size-chip", chipLabel));
    });
    if (chipsRow.childElementCount > 0) {
      titleGroup.append(chipsRow);
    }
  }
  if (isUnavailable) {
    titleGroup.append(makeElement("span", "menu-unavailable-badge", "Not Available • सध्या उपलब्ध नाही"));
  }
  const openButton = makeElement("button", `menu-open-picker${isUnavailable ? " is-out-of-stock" : ""}`);
  openButton.type = "button";
  openButton.disabled = isUnavailable || isReordering;
  openButton.hidden = isReordering;
  openButton.dataset.openPicker = product.baseId;
  openButton.setAttribute("aria-expanded", "false");
  openButton.setAttribute("aria-controls", `menu-picker-${product.baseId}`);
  if (!isUnavailable) {
    openButton.append(createCartButtonIconSvg());
  }
  openButton.append(makeElement("span", "menu-open-picker-label", isUnavailable ? "Out of Stock" : "Add to Cart"));

  if (isReordering) {
    const dragHandle = makeElement("span", "reorder-drag-handle", "⋮⋮");
    dragHandle.title = "Drag to reorder";
    dragHandle.setAttribute("aria-hidden", "true");

    const arrowGroup = makeElement("div", "reorder-arrow-group");
    const moveUpBtn = makeElement("button", "reorder-arrow-btn", "▲");
    moveUpBtn.type = "button";
    moveUpBtn.dataset.moveDirection = "-1";
    moveUpBtn.disabled = isFirst;
    moveUpBtn.setAttribute("aria-label", `Move ${product.name} up`);

    const moveDownBtn = makeElement("button", "reorder-arrow-btn", "▼");
    moveDownBtn.type = "button";
    moveDownBtn.dataset.moveDirection = "1";
    moveDownBtn.disabled = isLast;
    moveDownBtn.setAttribute("aria-label", `Move ${product.name} down`);

    arrowGroup.append(moveUpBtn, moveDownBtn);
    summary.append(dragHandle, thumbButton, titleGroup, arrowGroup, openButton);
  } else {
    summary.append(thumbButton, titleGroup, openButton);
  }

  const picker = makeElement("div", "menu-product-picker");
  picker.id = `menu-picker-${product.baseId}`;
  picker.hidden = true;
  const sizeSelect = makeElement("select", "menu-size-select");
  sizeSelect.id = `menu-size-${product.baseId}`;
  sizeSelect.dataset.variantSelect = product.baseId;
  sizeSelect.disabled = isUnavailable;
  product.variants.forEach((variant) => {
    const isVariantUnavailable = variant.available === false;
    const variantPriceLabel = formatPriceLabel(variant.price);
    const baseText = variantPriceLabel ? `${variant.unit} (${variantPriceLabel})` : variant.unit;
    const optionText = isVariantUnavailable ? `${baseText} (Out of Stock)` : baseText;
    const option = makeElement("option", "", optionText);
    option.value = variant.id;
    option.disabled = isVariantUnavailable;
    sizeSelect.append(option);
  });
  if (availableVariants.length > 0) {
    sizeSelect.value = availableVariants[0].id;
  }
  const sizeLabel = makeElement("label", "menu-size-field");
  sizeLabel.append(makeElement("span", "", "Packet Size"), sizeSelect);
  picker.append(sizeLabel);

  const quantityRow = makeElement("div", "menu-picker-quantity");
  quantityRow.append(makeElement("span", "", "Packets"));
  const controls = makeElement("div", "quantity-controls");
  const decrease = makeElement("button", "", "−");
  decrease.type = "button";
  decrease.dataset.pickerQuantity = "-1";
  decrease.disabled = true;
  decrease.setAttribute("aria-label", `Decrease ${product.name} packet quantity`);
  const count = makeElement("span", "menu-picker-count", "0");
  count.setAttribute("aria-live", "polite");
  const increase = makeElement("button", "", "+");
  increase.type = "button";
  increase.dataset.pickerQuantity = "1";
  const initialSelectedVariant = productById.get(sizeSelect.value);
  increase.disabled = isUnavailable || !initialSelectedVariant || initialSelectedVariant.available === false;
  increase.setAttribute("aria-label", `Increase ${product.name} packet quantity`);
  controls.append(decrease, count, increase);
  quantityRow.append(controls);
  picker.append(quantityRow);

  row.append(summary);
  if (isOwnerMode && !isReordering) {
    const allInStock = availableVariants.length === product.variants.length;
    const isPartialStock = availableVariants.length > 0 && availableVariants.length < product.variants.length;
    const isDrawerExpanded = expandedOwnerSizesBaseId === product.baseId;
    const drawerId = `owner-sizes-drawer-${product.baseId}`;

    const ownerControls = makeElement("div", "owner-card-controls");
    const toggleBtnClass = `owner-inline-btn owner-toggle-btn${isUnavailable ? " is-unavailable" : (isPartialStock ? " is-partial" : "")}`;
    const toggleLabelText = isUnavailable
      ? "Out of Stock"
      : (isPartialStock ? "Partial Stock" : "Available");

    const toggleBtn = makeElement("button", toggleBtnClass);
    toggleBtn.type = "button";
    toggleBtn.dataset.ownerAction = "toggle-sizes-drawer";
    toggleBtn.dataset.baseId = product.baseId;
    toggleBtn.setAttribute("aria-expanded", String(isDrawerExpanded));
    toggleBtn.setAttribute("aria-controls", drawerId);
    toggleBtn.append(
      makeElement("span", "owner-toggle-text", toggleLabelText),
      makeElement("span", "owner-toggle-chevron", "▾")
    );

    const editBtn = makeElement("button", "owner-inline-btn owner-edit-btn", "Edit");
    editBtn.type = "button";
    editBtn.dataset.ownerAction = "edit";
    editBtn.dataset.baseId = product.baseId;

    const deleteBtn = makeElement("button", "owner-inline-btn owner-delete-btn", "Remove");
    deleteBtn.type = "button";
    deleteBtn.dataset.ownerAction = "delete";
    deleteBtn.dataset.baseId = product.baseId;

    ownerControls.append(toggleBtn, editBtn, deleteBtn);
    row.append(ownerControls);

    const drawer = makeElement("div", `owner-variant-drawer${isDrawerExpanded ? " is-expanded" : ""}`);
    drawer.id = drawerId;
    drawer.setAttribute("aria-hidden", String(!isDrawerExpanded));

    const drawerInner = makeElement("div", "owner-variant-drawer-inner");
    const variantToggles = makeElement("div", "owner-variant-toggles");
    variantToggles.append(makeElement("span", "owner-variant-toggles-label", "Sizes:"));
    product.variants.forEach((variant) => {
      const isSizeAvail = variant.available !== false;
      const sizePill = makeElement(
        "button",
        `owner-size-pill${isSizeAvail ? "" : " is-out"}`,
        `${variant.unit} ${isSizeAvail ? "✓" : "✕"}`
      );
      sizePill.type = "button";
      sizePill.dataset.ownerToggleVariant = variant.id;
      sizePill.setAttribute("aria-pressed", String(isSizeAvail));
      sizePill.title = isSizeAvail
        ? `Mark ${variant.unit} as Out of Stock`
        : `Mark ${variant.unit} as Available`;
      variantToggles.append(sizePill);
    });

    const bulkBtn = makeElement(
      "button",
      "owner-bulk-stock-btn",
      allInStock ? "Mark All Out" : "Mark All In Stock"
    );
    bulkBtn.type = "button";
    bulkBtn.dataset.ownerBulkAvailability = allInStock ? "out" : "in";
    bulkBtn.dataset.baseId = product.baseId;
    variantToggles.append(bulkBtn);

    drawerInner.append(variantToggles);
    drawer.append(drawerInner);
    row.append(drawer);
  }
  row.append(picker);

  const initialProductId = sizeSelect.value;
  const initialCartItem = cart.find((item) => item.productId === initialProductId);
  const initialQuantity = initialCartItem ? initialCartItem.quantity : 0;
  count.textContent = String(initialQuantity);
  decrease.disabled = initialQuantity === 0;
  return row;
}

function renderBrandFilters() {
  const brandCounts = new Map();
  const otherBrandBaseIds = new Set();
  const allBaseIds = new Set();

  products.forEach((product) => {
    allBaseIds.add(product.baseId);
    const productBrand = product.brand || "Sawai";
    if (!brandCounts.has(productBrand)) {
      brandCounts.set(productBrand, new Set());
    }
    brandCounts.get(productBrand).add(product.baseId);
    if (!PRIMARY_BRAND_FILTERS.has(productBrand)) {
      otherBrandBaseIds.add(product.baseId);
    }
  });

  brandFilterButtons.forEach((button) => {
    const brand = button.dataset.brand;
    const baseLabel = button.dataset.label || button.textContent.replace(/\s*\(\d+\)$/, "").trim();
    button.dataset.label = baseLabel;
    let count = 0;
    if (brand === "all") {
      count = allBaseIds.size;
    } else if (brand === "other") {
      count = otherBrandBaseIds.size;
    } else {
      count = brandCounts.get(brand) ? brandCounts.get(brand).size : 0;
    }
    button.textContent = `${baseLabel} (${count})`;
  });

  moveBrandIndicator(getActiveBrandButton(), true);
  renderSubcategoryFilters();
}

function getActiveSubcategoryButton() {
  if (!subcategoryFiltersBar) return null;
  return (
    subcategoryFiltersBar.querySelector(".subcategory-chip.is-active") ||
    subcategoryFiltersBar.querySelector(".subcategory-chip") ||
    null
  );
}

function moveSubcategoryIndicator(activeChip, instant = false) {
  if (!subcategoryFiltersBar || !activeChip || subcategoryFiltersBar.hidden) return;
  const indicator = subcategoryFiltersBar.querySelector(".subcategory-sliding-indicator");
  if (!indicator) return;

  const left = activeChip.offsetLeft;
  const width = activeChip.offsetWidth;
  const top = activeChip.offsetTop;
  const height = activeChip.offsetHeight;
  if (!width || !height) return;

  subcategoryFiltersBar.classList.add("has-sliding-indicator");
  if (instant) {
    indicator.style.transition = "none";
  }
  indicator.style.top = `${top}px`;
  indicator.style.height = `${height}px`;
  indicator.style.width = `${width}px`;
  indicator.style.transform = `translateX(${left}px)`;

  if (instant) {
    void indicator.offsetWidth;
    indicator.style.transition = "";
  } else if (typeof subcategoryFiltersBar.scrollTo === "function") {
    const scrollTarget = left - (subcategoryFiltersBar.clientWidth / 2) + (width / 2);
    subcategoryFiltersBar.scrollTo({
      left: Math.max(0, scrollTarget),
      behavior: "smooth"
    });
  }
}

function renderSubcategoryFilters() {
  if (!subcategoryFiltersBar) return;
  if (activeBrand === "all") {
    activeSubcategory = "all";
    subcategoryFiltersBar.classList.remove("has-sliding-indicator");
    subcategoryFiltersBar.replaceChildren();
    subcategoryFiltersBar.hidden = true;
    return;
  }

  const brandKey = activeBrand === "other" ? "Other Brands" : activeBrand;
  const brandProducts = products.filter((product) => matchesBrandFilter(product, activeBrand));
  const countsBySubcat = new Map();
  brandProducts.forEach((product) => {
    const subcat = String(product.subcategory || "").trim();
    if (!subcat) return;
    if (!countsBySubcat.has(subcat)) {
      countsBySubcat.set(subcat, new Set());
    }
    countsBySubcat.get(subcat).add(product.baseId);
  });

  if (countsBySubcat.size === 0) {
    activeSubcategory = "all";
    subcategoryFiltersBar.classList.remove("has-sliding-indicator");
    subcategoryFiltersBar.replaceChildren();
    subcategoryFiltersBar.hidden = true;
    return;
  }

  const configuredList = brandSubcategories[brandKey] || [];
  const orderedSubcats = [];
  configuredList.forEach((name) => {
    if (countsBySubcat.has(name) && !orderedSubcats.includes(name)) {
      orderedSubcats.push(name);
    }
  });
  countsBySubcat.forEach((_, name) => {
    if (!orderedSubcats.includes(name)) {
      orderedSubcats.push(name);
    }
  });

  if (activeSubcategory !== "all" && !countsBySubcat.has(activeSubcategory)) {
    activeSubcategory = "all";
  }

  subcategoryFiltersBar.classList.remove("has-sliding-indicator");
  subcategoryFiltersBar.replaceChildren();

  const slidingIndicator = makeElement("span", "subcategory-sliding-indicator");
  slidingIndicator.id = "subcategory-sliding-indicator";
  slidingIndicator.setAttribute("aria-hidden", "true");
  subcategoryFiltersBar.append(slidingIndicator);

  const totalBrandBaseIds = new Set(brandProducts.map((product) => product.baseId)).size;
  const allChip = makeElement(
    "button",
    `subcategory-chip${activeSubcategory === "all" ? " is-active" : ""}`,
    `All (${totalBrandBaseIds})`
  );
  allChip.type = "button";
  allChip.dataset.subcategory = "all";
  allChip.setAttribute("aria-pressed", String(activeSubcategory === "all"));
  subcategoryFiltersBar.append(allChip);

  let activeChipEl = activeSubcategory === "all" ? allChip : null;

  orderedSubcats.forEach((subcatName) => {
    const count = countsBySubcat.get(subcatName).size;
    const isActive = activeSubcategory === subcatName;
    const chip = makeElement(
      "button",
      `subcategory-chip${isActive ? " is-active" : ""}`,
      `${subcatName} (${count})`
    );
    chip.type = "button";
    chip.dataset.subcategory = subcatName;
    chip.setAttribute("aria-pressed", String(isActive));
    subcategoryFiltersBar.append(chip);
    if (isActive) {
      activeChipEl = chip;
    }
  });

  subcategoryFiltersBar.hidden = false;
  const targetChip = activeChipEl || allChip;
  moveSubcategoryIndicator(targetChip, true);
  requestAnimationFrame(() => moveSubcategoryIndicator(targetChip, true));
}

function updateFilterCounts() {
  renderBrandFilters();
}

function getSectionOrderKey(labelOrId, brandKey = "all") {
  const matched = Array.isArray(menuSections)
    ? menuSections.find((sec) => sec.id === labelOrId || sec.label === labelOrId)
    : null;
  if (matched) return matched.label;
  if (brandKey && brandKey !== "all" && brandKey !== "Sawai") {
    return `${brandKey}::${labelOrId}`;
  }
  return String(labelOrId);
}

function sortSectionProductsBySpecialOrder(sectionKeyOrLabel, list, orderKey = null) {
  const resolvedOrderKey = orderKey || getSectionOrderKey(sectionKeyOrLabel);
  const customOrder = Array.isArray(sectionProductOrder[resolvedOrderKey])
    ? sectionProductOrder[resolvedOrderKey]
    : null;

  if (customOrder && customOrder.length > 0) {
    list.sort((a, b) => {
      const aIdx = customOrder.indexOf(a.baseId);
      const bIdx = customOrder.indexOf(b.baseId);
      if (aIdx !== -1 || bIdx !== -1) {
        const rankA = aIdx === -1 ? Number.MAX_SAFE_INTEGER : aIdx;
        const rankB = bIdx === -1 ? Number.MAX_SAFE_INTEGER : bIdx;
        if (rankA !== rankB) return rankA - rankB;
      }
      const sortA = Math.min(...a.variants.map((v) => (Number.isFinite(v.sortOrder) ? v.sortOrder : Number.MAX_SAFE_INTEGER)));
      const sortB = Math.min(...b.variants.map((v) => (Number.isFinite(v.sortOrder) ? v.sortOrder : Number.MAX_SAFE_INTEGER)));
      return sortA - sortB;
    });
    return;
  }

  const misalOrder = ["kolhapuri-misal", "puneri-misal", "nashik-misal"];
  const vegMasalaOrder = [
    "vegetable-biryani-masala",
    "kolhapuri-akha-masur",
    "kolhapuri-akkha-masoor",
    "kolhapuri-bharli-vangi",
    "khandeshi-shevbhaji",
    "mumbai-pavbhaji-masala"
  ];
  if (sectionKeyOrLabel === "misal" || sectionKeyOrLabel === "मिसळ मसाला") {
    list.sort((a, b) => {
      const aIdx = misalOrder.indexOf(a.baseId);
      const bIdx = misalOrder.indexOf(b.baseId);
      const rankA = aIdx === -1 ? Number.MAX_SAFE_INTEGER : aIdx;
      const rankB = bIdx === -1 ? Number.MAX_SAFE_INTEGER : bIdx;
      return rankA - rankB;
    });
  } else if (sectionKeyOrLabel === "veg-special" || sectionKeyOrLabel === "व्हेज मसाला") {
    list.sort((a, b) => {
      const aIdx = vegMasalaOrder.indexOf(a.baseId);
      const bIdx = vegMasalaOrder.indexOf(b.baseId);
      const rankA = aIdx === -1 ? Number.MAX_SAFE_INTEGER : aIdx;
      const rankB = bIdx === -1 ? Number.MAX_SAFE_INTEGER : bIdx;
      return rankA - rankB;
    });
  } else {
    list.sort((a, b) => {
      const sortA = Math.min(...a.variants.map((v) => (Number.isFinite(v.sortOrder) ? v.sortOrder : Number.MAX_SAFE_INTEGER)));
      const sortB = Math.min(...b.variants.map((v) => (Number.isFinite(v.sortOrder) ? v.sortOrder : Number.MAX_SAFE_INTEGER)));
      return sortA - sortB;
    });
  }
}

function createSectionMenuCard({ sectionOrderKey, sectionId = "", brandKey = "all", label, productsList, index }) {
  const isReorderingThis = Boolean(isOwnerMode && reorderingSectionKey === sectionOrderKey);
  const isAnotherReordering = Boolean(isOwnerMode && reorderingSectionKey && reorderingSectionKey !== sectionOrderKey);

  const card = makeElement("article", "menu-card");
  if (sectionId) {
    card.id = sectionId;
    card.dataset.menuSection = sectionId;
  } else {
    card.dataset.subcategorySection = label;
  }
  card.dataset.sectionOrderKey = sectionOrderKey;
  card.dataset.sectionLabel = label;
  card.dataset.sectionBrandKey = brandKey || "all";

  const heading = makeElement("div", "card-heading");
  heading.append(makeElement("span", "card-index", String(index + 1).padStart(2, "0")));

  if (isReorderingThis) {
    const titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.className = "section-title-input";
    titleInput.value = label;
    titleInput.draggable = false;
    titleInput.dataset.sectionTitleInput = sectionOrderKey;
    titleInput.setAttribute("aria-label", "Edit section name");
    titleInput.setAttribute("onmousedown", "event.stopPropagation()");
    titleInput.setAttribute("ontouchstart", "event.stopPropagation()");
    titleInput.setAttribute("onclick", "event.stopPropagation()");
    titleInput.addEventListener("dragstart", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });
    titleInput.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "Enter") {
        event.preventDefault();
        const doneBtn = card.querySelector("button[data-section-edit]");
        if (doneBtn && !doneBtn.disabled) {
          doneBtn.click();
        }
      }
    });
    heading.append(titleInput);

    if (shouldFocusSectionTitleInput) {
      shouldFocusSectionTitleInput = false;
      setTimeout(() => {
        if (document.body.contains(titleInput)) {
          titleInput.focus({ preventScroll: true });
          titleInput.select();
        }
      }, 45);
    }
  } else {
    heading.append(makeElement("h3", "", label));
  }

  if (isOwnerMode) {
    const editOrderBtn = makeElement(
      "button",
      `section-edit-btn${isReorderingThis ? " is-done" : (isAnotherReordering ? " is-dimmed" : "")}`,
      isReorderingThis ? "Done" : "Edit"
    );
    editOrderBtn.type = "button";
    editOrderBtn.disabled = isAnotherReordering;
    editOrderBtn.dataset.sectionEdit = sectionOrderKey;
    editOrderBtn.setAttribute("aria-pressed", String(isReorderingThis));
    editOrderBtn.title = isReorderingThis ? "Finish editing section" : `Edit or reorder ${label}`;
    heading.append(editOrderBtn);
  }
  card.append(heading);

  if (isReorderingThis) {
    const hint = makeElement(
      "p",
      "section-reorder-hint",
      "Edit section name above, drag cards using ⋮⋮ or tap ▲ / ▼ to reorder, then click Done"
    );
    card.append(hint);
  }

  const list = makeElement("ul", "menu-product-list");
  productsList.forEach((product, idx) => {
    list.append(createMenuProductRow(product, {
      isReordering: isReorderingThis,
      isFirst: idx === 0,
      isLast: idx === productsList.length - 1
    }));
  });
  card.append(list);
  return card;
}

function renderMenu() {
  const queryTokens = normalizeSearchTokens(searchQuery);
  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    if (!matchesCategory) return false;
    if (!matchesBrandFilter(product, activeBrand)) return false;
    if (activeBrand !== "all" && activeSubcategory !== "all") {
      if (String(product.subcategory || "").trim() !== activeSubcategory) return false;
    }
    return productMatchesTokens(product, queryTokens);
  });
  const groupedProducts = new Map();

  visibleProducts.forEach((product) => {
    if (!groupedProducts.has(product.baseId)) {
      groupedProducts.set(product.baseId, {
        baseId: product.baseId,
        brand: product.brand || "Sawai",
        name: product.name,
        englishName: product.englishName,
        category: product.category,
        subcategory: product.subcategory || "",
        menuSection: product.menuSection,
        image: product.image || "assets/sawai-logo.png",
        description: product.description,
        variants: []
      });
    }
    groupedProducts.get(product.baseId).variants.push(product);
  });

  menuGrid.replaceChildren();
  let visibleSections = 0;

  if (activeBrand !== "all") {
    const brandKey = activeBrand === "other" ? "Other Brands" : activeBrand;
    const brandItems = [...groupedProducts.values()];
    const withSubcat = new Map();
    const uncategorized = [];

    brandItems.forEach((product) => {
      const subcat = String(product.subcategory || "").trim();
      if (subcat) {
        if (!withSubcat.has(subcat)) withSubcat.set(subcat, []);
        withSubcat.get(subcat).push(product);
      } else {
        uncategorized.push(product);
      }
    });

    const configuredOrder = brandSubcategories[brandKey] || [];
    const orderedSubcatNames = [];
    configuredOrder.forEach((subcatName) => {
      if (withSubcat.has(subcatName) && !orderedSubcatNames.includes(subcatName)) {
        orderedSubcatNames.push(subcatName);
      }
    });
    withSubcat.forEach((_, subcatName) => {
      if (!orderedSubcatNames.includes(subcatName)) {
        orderedSubcatNames.push(subcatName);
      }
    });

    orderedSubcatNames.forEach((subcatName, idx) => {
      const listProducts = withSubcat.get(subcatName);
      const orderKey = getSectionOrderKey(subcatName, brandKey);
      const matchingMenuSec = brandKey === "Sawai"
        ? menuSections.find((sec) => sec.label === subcatName)
        : null;
      sortSectionProductsBySpecialOrder(subcatName, listProducts, orderKey);
      menuGrid.append(createSectionMenuCard({
        sectionOrderKey: orderKey,
        sectionId: matchingMenuSec ? matchingMenuSec.id : "",
        brandKey,
        label: subcatName,
        productsList: listProducts,
        index: idx
      }));
      visibleSections += 1;
    });

    if (uncategorized.length > 0) {
      const directCard = makeElement("article", "menu-card menu-card--direct");
      const list = makeElement("ul", "menu-product-list");
      uncategorized.forEach((product) => list.append(createMenuProductRow(product)));
      directCard.append(list);
      menuGrid.append(directCard);
      visibleSections += 1;
    }
  } else {
    const renderedBaseIds = new Set();
    menuSections.forEach((section, index) => {
      const sectionProducts = [...groupedProducts.values()]
        .filter((product) => product.menuSection === section.id);
      if (sectionProducts.length === 0) return;
      const orderKey = getSectionOrderKey(section.id, "all");
      sortSectionProductsBySpecialOrder(section.id, sectionProducts, orderKey);
      sectionProducts.forEach((product) => renderedBaseIds.add(product.baseId));
      menuGrid.append(createSectionMenuCard({
        sectionOrderKey: orderKey,
        sectionId: section.id,
        brandKey: "all",
        label: section.label,
        productsList: sectionProducts,
        index
      }));
      visibleSections += 1;
    });

    const leftoverProducts = [...groupedProducts.values()]
      .filter((product) => !renderedBaseIds.has(product.baseId));
    if (leftoverProducts.length > 0) {
      const directCard = makeElement("article", "menu-card menu-card--direct");
      const list = makeElement("ul", "menu-product-list");
      leftoverProducts.forEach((product) => list.append(createMenuProductRow(product)));
      directCard.append(list);
      menuGrid.append(directCard);
      visibleSections += 1;
    }
  }

  emptyMessage.hidden = visibleSections > 0;
  resultsMessage.textContent = `${visibleProducts.length} packet sizes`;
  syncMenuQuantities();
}

function persistAndRenderCart() {
  saveCart();
  renderCart();
  syncMenuQuantities();
}

function getCartQuantity(productId) {
  const item = cart.find((entry) => entry.productId === productId);
  return item ? item.quantity : 0;
}

function getBaseProductTotal(baseId) {
  return cart.reduce((total, item) => {
    const product = productById.get(item.productId);
    return product && product.baseId === baseId ? total + item.quantity : total;
  }, 0);
}

function syncMenuQuantities() {
  menuGrid.querySelectorAll(".menu-product-row").forEach((row) => {
    const productId = row.querySelector("[data-variant-select]").value;
    const selectedProduct = productById.get(productId);
    const isVariantUnavailable = !selectedProduct || selectedProduct.available === false;
    const quantity = getCartQuantity(productId);
    const totalSelected = getBaseProductTotal(row.dataset.baseId);
    const isUnavailable = row.classList.contains("is-unavailable");
    row.querySelector(".menu-picker-count").textContent = String(quantity);
    row.querySelector('[data-picker-quantity="-1"]').disabled = quantity === 0;
    row.querySelector('[data-picker-quantity="1"]').disabled = isUnavailable || isVariantUnavailable;
    row.classList.toggle("is-selected", !isUnavailable && totalSelected > 0);
    const openBtn = row.querySelector("button[data-open-picker]");
    const openBtnLabel = openBtn ? openBtn.querySelector(".menu-open-picker-label") : null;
    const labelText = isUnavailable
      ? "Out of Stock"
      : (totalSelected > 0 ? `Added (${totalSelected})` : "Add to Cart");
    if (openBtnLabel) {
      openBtnLabel.textContent = labelText;
    } else if (openBtn) {
      openBtn.textContent = labelText;
    }
  });
}

function setCartQuantity(productId, quantity) {
  const product = productById.get(productId);
  const currentQty = getCartQuantity(productId);
  if (!product || !product.unit || !Number.isInteger(quantity) || quantity < 0) return;

  if (product.available === false && quantity > currentQty) {
    showStoreToast(`${product.name} (${product.unit}) is currently Out of Stock.`);
    return;
  }
  if (product.available === false && quantity > 0 && currentQty === 0) return;

  const unitPrice = getProductUnitPrice(product);
  const existingItem = cart.find((item) => item.productId === productId);
  if (quantity === 0) {
    cart = cart.filter((item) => item.productId !== productId);
  } else if (existingItem) {
    existingItem.quantity = quantity;
    existingItem.unitPrice = unitPrice;
  } else {
    cart.push({ productId, quantity, unitPrice });
  }

  persistAndRenderCart();
}

function updateCartQuantity(productId, amount) {
  const item = cart.find((entry) => entry.productId === productId);
  if (!item) return;

  const product = productById.get(productId);
  if (amount > 0 && (!product || product.available === false)) {
    showStoreToast(`${product ? `${product.name} (${product.unit})` : "This packet size"} is Out of Stock and cannot be increased.`);
    return;
  }

  setCartQuantity(productId, Math.max(0, item.quantity + amount));
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.productId !== productId);
  persistAndRenderCart();
}

function createCartItem(item, product) {
  const isItemUnavailable = !product || product.available === false;
  const row = makeElement("article", `cart-item${isItemUnavailable ? " is-cart-unavailable" : ""}`);
  const image = makeElement("img", "cart-item-image");
  image.src = product.image || "assets/sawai-logo.png";
  image.alt = "";
  row.append(image);

  const details = makeElement("div", "cart-item-details");
  details.append(makeElement("h3", "", product.name));
  if (product.englishName) {
    details.append(makeElement("p", "cart-item-en", product.englishName));
  }
  const unitPrice = getProductUnitPrice(product);
  const metaText = unitPrice > 0
    ? `Packet Size: ${product.unit} · ₹${unitPrice} / packet`
    : `Packet Size: ${product.unit}`;
  details.append(makeElement("p", "cart-item-meta", metaText));
  if (isItemUnavailable) {
    details.append(makeElement("p", "cart-item-oos-note", "Out of Stock — remove or switch size"));
  }
  const controls = makeElement("div", "quantity-controls");
  controls.append(makeElement("span", "cart-quantity-label", "Packets:"));

  const decrease = makeElement("button", "", "−");
  decrease.type = "button";
  decrease.dataset.cartAction = "decrease";
  decrease.dataset.productId = product.id;
  decrease.disabled = item.quantity <= 1;
  decrease.setAttribute("aria-label", `Decrease ${product.name} quantity`);
  const quantity = makeElement("span", "", String(item.quantity));
  quantity.setAttribute("aria-live", "polite");
  const increase = makeElement("button", "", "+");
  increase.type = "button";
  increase.dataset.cartAction = "increase";
  increase.dataset.productId = product.id;
  increase.disabled = isItemUnavailable;
  increase.setAttribute("aria-label", `Increase ${product.name} quantity`);
  controls.append(decrease, quantity, increase);
  details.append(controls);
  row.append(details);

  const right = makeElement("div", "cart-item-end");
  if (!isItemUnavailable && unitPrice > 0) {
    right.append(makeElement("strong", "cart-item-subtotal", `₹${unitPrice * item.quantity}`));
  }
  const remove = makeElement("button", "remove-cart-item", "Remove");
  remove.type = "button";
  remove.dataset.cartAction = "remove";
  remove.dataset.productId = product.id;
  right.append(remove);
  row.append(right);
  return row;
}

function getValidCartItems() {
  return cart.filter((item) => {
    const product = productById.get(item.productId);
    return product && product.available !== false;
  });
}

function renderCart() {
  cartItems.replaceChildren();
  const validItems = getValidCartItems();
  const unavailableItems = cart.filter((item) => {
    const product = productById.get(item.productId);
    return product && product.available === false;
  });
  const itemCount = validItems.reduce((total, item) => total + item.quantity, 0);
  const countText = String(itemCount);
  const ariaLabel = `Open cart, ${itemCount} ${itemCount === 1 ? "packet" : "packets"}`;
  if (cartCount) cartCount.textContent = countText;
  if (openCartButton) openCartButton.setAttribute("aria-label", ariaLabel);
  if (mobileCartBar) {
    mobileCartBar.hidden = itemCount === 0;
    document.body.classList.toggle("has-mobile-cart-bar", itemCount > 0);
  }
  if (mobileCartBarLabel) {
    mobileCartBarLabel.textContent = `View Cart (${itemCount} ${itemCount === 1 ? "item" : "items"})`;
  }
  if (mobileCartBarBtn) {
    mobileCartBarBtn.setAttribute("aria-label", ariaLabel);
  }
  const recipesCartBtnEl = document.querySelector("#recipes-cart-btn");
  const recipesCartCountEl = document.querySelector("#recipes-cart-count");
  if (recipesCartCountEl) {
    recipesCartCountEl.textContent = countText;
  }
  if (recipesCartBtnEl) {
    recipesCartBtnEl.setAttribute("aria-label", ariaLabel);
  }
  if (typeof syncRecipeDetailPackControl === "function") {
    syncRecipeDetailPackControl();
  }
  if (typeof syncRecipeCardCartButtons === "function") {
    syncRecipeCardCartButtons();
  }
  if (cartSelectionPill) {
    cartSelectionPill.textContent = `Your selection • ${itemCount} ${itemCount === 1 ? "item" : "items"}`;
  }

  if (validItems.length === 0 && unavailableItems.length === 0) {
    if (cartEmptyState) cartEmptyState.hidden = false;
    if (cartItems) cartItems.hidden = true;
    cartTotal.textContent = "0 packets";
    document.querySelector("#cart-order-notice").hidden = true;
    clearCartButton.disabled = true;
    checkoutButton.disabled = true;
    return;
  }

  if (cartEmptyState) cartEmptyState.hidden = true;
  if (cartItems) cartItems.hidden = false;
  if (unavailableItems.length > 0) {
    const notice = makeElement(
      "p",
      "cart-unavailable-notice",
      "Some packet sizes in your cart were marked Out of Stock by the shop owner and cannot be increased or ordered. Please remove them to continue."
    );
    cartItems.append(notice);
  }
  document.querySelector("#cart-order-notice").hidden = validItems.length === 0;
  clearCartButton.disabled = false;
  let estimatedTotal = 0;
  validItems.forEach((item) => {
    const product = productById.get(item.productId);
    estimatedTotal += getProductUnitPrice(product) * item.quantity;
    cartItems.append(createCartItem(item, product));
  });
  unavailableItems.forEach((item) => {
    const product = productById.get(item.productId);
    if (product) {
      cartItems.append(createCartItem(item, product));
    }
  });

  const packetTotalText = `${itemCount} ${itemCount === 1 ? "packet" : "packets"}`;
  cartTotal.textContent = estimatedTotal > 0 ? `${packetTotalText} · ₹${estimatedTotal}` : packetTotalText;
  checkoutButton.disabled = validItems.length === 0;
}

function normalizeIndianMobile(value) {
  const digits = value.replace(/\D/g, "");
  const nationalNumber = digits.length === 12 && digits.startsWith("91")
    ? digits.slice(2)
    : digits;
  return /^[6-9]\d{9}$/.test(nationalNumber) ? `+91 ${nationalNumber}` : null;
}

function buildWhatsAppMessage(details) {
  const validItems = getValidCartItems();
  const totalPackets = validItems.reduce((total, item) => total + item.quantity, 0);
  const totalProducts = new Set(validItems.map((item) => productById.get(item.productId).baseId)).size;
  let estimatedTotal = 0;
  const orderItems = validItems.map((item, index) => {
    const product = productById.get(item.productId);
    const packetLabel = item.quantity === 1 ? "packet" : "packets";
    const unitPrice = getProductUnitPrice(product);
    if (unitPrice > 0) {
      const subtotal = unitPrice * item.quantity;
      estimatedTotal += subtotal;
      return [
        `${index + 1}. *${product.name}* (${product.unit}) × ${item.quantity} — *₹${subtotal}*`,
        `   (₹${unitPrice} / packet · ${item.quantity} ${packetLabel})`
      ].join("\n");
    }
    return [
      `${index + 1}. *${product.name}*`,
      `Packet Size: ${product.unit}`,
      `*Quantity: ${item.quantity} ${packetLabel}*`
    ].join("\n");
  }).join("\n\n");
  const lines = [
    " *NEW CUSTOMER ORDER*",
    "",
    "━━━━━━━━━━━━━━━━━━",
    "",
    " *CUSTOMER INFORMATION*",
    "",
    `Customer Name: ${details.name}`,
    `Mobile Number: ${details.mobile}`,
    `Delivery Address: ${details.address}`,
    "",
    "━━━━━━━━━━━━━━━━━━",
    "",
    " *ORDER DETAILS*",
    "",
    orderItems,
    "",
    "━━━━━━━━━━━━━━━━━━",
    "",
    " *ORDER SUMMARY*",
    "",
    `Total Different Products: ${totalProducts}`,
    `Total Packets: ${totalPackets}`,
    ...(estimatedTotal > 0 ? [`*एकूण रक्कम / Estimated Total: ₹${estimatedTotal}*`] : []),
    "",
    `Additional Notes: ${details.notes || "None"}`,
    "",
    "━━━━━━━━━━━━━━━━━━",
    "",
    " *Thank you for your order!*"
  ];
  return lines.join("\n");
}

function createSummaryIconSvg(type) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");

  if (type === "pouch") {
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    const body = document.createElementNS(svgNS, "path");
    body.setAttribute("d", "M7 6h10l1.2 13a2 2 0 0 1-2 2H7.8a2 2 0 0 1-2-2L7 6Z");
    const seal = document.createElementNS(svgNS, "path");
    seal.setAttribute("d", "M6.5 9.5h11");
    const emblem = document.createElementNS(svgNS, "circle");
    emblem.setAttribute("cx", "12");
    emblem.setAttribute("cy", "14.5");
    emblem.setAttribute("r", "2.2");
    emblem.setAttribute("fill", "#a92c24");
    emblem.setAttribute("stroke", "none");
    svg.append(body, seal, emblem);
    return svg;
  }

  svg.setAttribute("width", "15");
  svg.setAttribute("height", "15");
  if (type === "user") {
    const p = document.createElementNS(svgNS, "path");
    p.setAttribute("d", "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2");
    const c = document.createElementNS(svgNS, "circle");
    c.setAttribute("cx", "12");
    c.setAttribute("cy", "7");
    c.setAttribute("r", "4");
    svg.append(p, c);
  } else if (type === "phone") {
    const p = document.createElementNS(svgNS, "path");
    p.setAttribute("d", "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z");
    svg.append(p);
  } else if (type === "pin") {
    const p = document.createElementNS(svgNS, "path");
    p.setAttribute("d", "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z");
    const c = document.createElementNS(svgNS, "circle");
    c.setAttribute("cx", "12");
    c.setAttribute("cy", "10");
    c.setAttribute("r", "3");
    svg.append(p, c);
  } else {
    const p1 = document.createElementNS(svgNS, "path");
    p1.setAttribute("d", "M12 20h9");
    const p2 = document.createElementNS(svgNS, "path");
    p2.setAttribute("d", "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z");
    svg.append(p1, p2);
  }
  return svg;
}

function renderReview(details) {
  const reviewCustomer = document.querySelector("#review-customer");
  const reviewItems = document.querySelector("#review-items");
  reviewCustomer.replaceChildren();
  reviewItems.replaceChildren();

  [
    { icon: "user", label: "Name:", value: details.name },
    { icon: "phone", label: "Mobile:", value: details.mobile },
    { icon: "pin", label: "Address:", value: details.address },
    ...(details.notes ? [{ icon: "note", label: "Notes:", value: details.notes }] : [])
  ].forEach((entry) => {
    const line = makeElement("p", "review-customer-line");
    const textWrap = document.createElement("span");
    textWrap.append(makeElement("strong", "", entry.label), document.createTextNode(` ${entry.value}`));
    line.append(createSummaryIconSvg(entry.icon), textWrap);
    reviewCustomer.append(line);
  });

  const validItems = getValidCartItems();
  let estimatedTotal = 0;
  const shortParts = [];
  const crmItemParts = [];
  const crmItemsArray = [];
  validItems.forEach((item, index) => {
    const product = productById.get(item.productId);
    const unitPrice = getProductUnitPrice(product);
    const subtotal = unitPrice * item.quantity;
    estimatedTotal += subtotal;
    if (index < 3) {
      shortParts.push(`${product.name} (${product.unit}) ×${item.quantity}`);
    }
    crmItemParts.push(`${item.quantity}x ${product.name} (${product.unit})`);
    crmItemsArray.push({
      name: product.name,
      size: product.unit || "",
      unit: product.unit || "",
      qty: Number(item.quantity) || 1
    });

    const row = makeElement("div", "review-item");
    const leftGroup = makeElement("div", "review-item-left");
    const iconBadge = makeElement("span", "review-item-icon-badge");
    iconBadge.append(createSummaryIconSvg("pouch"));

    const description = makeElement("div", "review-item-text");
    description.append(makeElement("strong", "", `${index + 1}. ${product.name}`));
    const metaParts = [
      `Packet Size: ${product.unit}`,
      `Quantity: ${item.quantity} ${item.quantity === 1 ? "packet" : "packets"}`
    ];
    if (unitPrice > 0) {
      metaParts.push(`₹${unitPrice} / packet`);
    }
    description.append(makeElement("span", "", metaParts.join(" · ")));

    leftGroup.append(iconBadge, description);
    row.append(leftGroup);
    if (subtotal > 0) {
      row.append(makeElement("strong", "review-item-subtotal", `₹${subtotal}`));
    }
    reviewItems.append(row);
  });

  const totalPackets = validItems.reduce((total, item) => total + item.quantity, 0);
  const shortItemSummary = shortParts.join(", ") + (validItems.length > 3 ? ` +${validItems.length - 3} more` : "");
  const crmItemsSummary = crmItemParts.join(", ") + (details.notes ? ` | Note: ${details.notes}` : "");
  const normalizedCheckoutPhone = typeof extractTenDigitIndianPhone === "function"
    ? (extractTenDigitIndianPhone(details.mobile) || extractIndianMobileFromText(details.mobile, details.address, details.notes))
    : String(details.mobile || "").replace(/\D/g, "").slice(-10);
  lastReviewedOrder = {
    crmOrderId: typeof generateCrmOrderId === "function" ? generateCrmOrderId() : `SM-${String(Date.now()).slice(-4)}`,
    customerName: details.name,
    phone: normalizedCheckoutPhone || details.mobile || "",
    customerPhone: normalizedCheckoutPhone || details.mobile || "",
    deliveryAddress: details.address || "",
    deliveryNotes: details.notes || "",
    totalPackets,
    orderTotal: estimatedTotal,
    shortItemSummary,
    crmItemsSummary,
    items: crmItemsArray,
    logged: false
  };
  const packetTotalText = `${totalPackets} ${totalPackets === 1 ? "packet" : "packets"}`;
  document.querySelector("#review-total").textContent = estimatedTotal > 0
    ? `${packetTotalText} · ₹${estimatedTotal}`
    : packetTotalText;
  const orderWhatsAppNumber = ORDER_WHATSAPP_NUMBER;
  if (!/^\d{10,15}$/.test(orderWhatsAppNumber)) {
    whatsappOrderLink.hidden = true;
    showMenuStatus("The WhatsApp number is invalid. Check the international order recipient number.");
    return;
  }

  const message = buildWhatsAppMessage(details);
  whatsappOrderLink.href = `https://wa.me/${orderWhatsAppNumber}?text=${encodeURIComponent(message)}`;
  whatsappOrderLink.hidden = false;
  whatsappReadyMessage.hidden = true;
}

if (menuSearchInput) {
  menuSearchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value.trim().toLowerCase();
    reorderingSectionKey = null;
    shouldFocusSectionTitleInput = false;
    renderMenu();
  });
}

function setupVoiceSearch() {
  if (!voiceSearchButton || !menuSearchInput) return;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    voiceSearchButton.hidden = true;
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.interimResults = true;
  recognition.maxAlternatives = 3;

  const defaultPlaceholder = menuSearchInput.placeholder;
  let isListening = false;

  function resetVoiceState() {
    isListening = false;
    voiceSearchButton.classList.remove("is-listening");
    voiceSearchButton.setAttribute("aria-pressed", "false");
    menuSearchInput.placeholder = defaultPlaceholder;
  }

  voiceSearchButton.addEventListener("click", (event) => {
    event.preventDefault();
    if (isListening) {
      recognition.stop();
      return;
    }

    if (activeBrand !== "all") {
      setActiveBrand("all");
      renderMenu();
    }

    isListening = true;
    voiceSearchButton.classList.add("is-listening");
    voiceSearchButton.setAttribute("aria-pressed", "true");
    menuSearchInput.placeholder = "Listening... / बोला...";
    try {
      recognition.start();
    } catch {
      resetVoiceState();
    }
  });

  recognition.onresult = (event) => {
    const results = Array.from(event.results);
    const prefix = results.slice(0, -1).map((result) => result[0].transcript).join(" ");
    const lastResult = results[results.length - 1];
    const candidates = lastResult
      ? Array.from(lastResult).map((alternative) =>
          [prefix, alternative.transcript].filter(Boolean).join(" ").replace(/\.+$/, "").trim()
        )
      : [];
    const transcript =
      candidates.find((candidate) => {
        const tokens = normalizeSearchTokens(candidate);
        return tokens.length > 0 && products.some((product) => productMatchesTokens(product, tokens));
      }) || candidates[0] || "";

    menuSearchInput.value = transcript;
    searchQuery = transcript.trim().toLowerCase();
    renderMenu();
  };

  recognition.onend = () => {
    resetVoiceState();
  };

  recognition.onerror = (event) => {
    resetVoiceState();
    if (event.error === "not-allowed") {
      showMenuStatus("Microphone access was denied. Please allow microphone permission to search by voice.");
    }
  };
}

setupVoiceSearch();

brandFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveBrand(button.dataset.brand);
    renderMenu();
  });
});

if (subcategoryFiltersBar) {
  subcategoryFiltersBar.addEventListener("click", (event) => {
    const chip = event.target.closest("button[data-subcategory]");
    if (!chip) return;
    activeSubcategory = chip.dataset.subcategory || "all";
    reorderingSectionKey = null;
    shouldFocusSectionTitleInput = false;
    subcategoryFiltersBar.querySelectorAll("button[data-subcategory]").forEach((btn) => {
      const isSelected = btn === chip;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });
    moveSubcategoryIndicator(chip, false);
    renderMenu();
  });
}

window.addEventListener("resize", () => {
  moveBrandIndicator(getActiveBrandButton(), true);
  moveSubcategoryIndicator(getActiveSubcategoryButton(), true);
});

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    moveBrandIndicator(getActiveBrandButton(), true);
    moveSubcategoryIndicator(getActiveSubcategoryButton(), true);
  });
}

let activeZoomState = null;
let imageZoomCleanupTimer = null;

function finalizeImageZoomClose() {
  if (imageZoomCleanupTimer) {
    clearTimeout(imageZoomCleanupTimer);
    imageZoomCleanupTimer = null;
  }
  if (!imageZoomOverlay || !imageZoomModal) return;
  imageZoomOverlay.classList.remove("active");
  imageZoomOverlay.hidden = true;
  imageZoomModal.style.transition = "";
  imageZoomModal.style.transform = "";

  const trigger = activeZoomState && activeZoomState.triggerButton;
  activeZoomState = null;
  if (trigger && trigger.isConnected) {
    trigger.focus();
  }
}

function openImageZoom(thumbImg, triggerButton) {
  if (!imageZoomOverlay || !imageZoomModal || !imageZoomImg || !imageZoomTitle || !thumbImg) return;

  if (imageZoomCleanupTimer) {
    clearTimeout(imageZoomCleanupTimer);
    imageZoomCleanupTimer = null;
  }

  const startRect = thumbImg.getBoundingClientRect();
  activeZoomState = {
    thumbImg,
    triggerButton: triggerButton || null,
    startRect,
    isClosing: false
  };

  imageZoomImg.src = thumbImg.currentSrc || thumbImg.src;
  imageZoomImg.alt = thumbImg.alt;
  imageZoomTitle.textContent = thumbImg.alt;

  imageZoomModal.style.transition = "none";
  imageZoomModal.style.transform = "";
  imageZoomOverlay.classList.remove("active");
  imageZoomOverlay.hidden = false;

  const endRect = imageZoomModal.getBoundingClientRect();
  const scaleX = endRect.width > 0 ? startRect.width / endRect.width : 0.2;
  const scaleY = endRect.height > 0 ? startRect.height / endRect.height : 0.2;
  const translateX = (startRect.left + startRect.width / 2) - (endRect.left + endRect.width / 2);
  const translateY = (startRect.top + startRect.height / 2) - (endRect.top + endRect.height / 2);

  imageZoomModal.style.transformOrigin = "center";
  imageZoomModal.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})`;
  void imageZoomModal.offsetWidth;

  imageZoomModal.style.transition = "";
  imageZoomModal.style.transform = "translate(0, 0) scale(1)";
  imageZoomOverlay.classList.add("active");
  imageZoomOverlay.focus({ preventScroll: true });
}

function closeImageZoom() {
  if (!imageZoomOverlay || !imageZoomModal || imageZoomOverlay.hidden) return;
  if (activeZoomState && activeZoomState.isClosing) return;

  if (activeZoomState) {
    activeZoomState.isClosing = true;
  }

  let targetRect = activeZoomState ? activeZoomState.startRect : null;
  if (activeZoomState && activeZoomState.thumbImg && activeZoomState.thumbImg.isConnected) {
    const liveRect = activeZoomState.thumbImg.getBoundingClientRect();
    if (liveRect.width > 0 && liveRect.height > 0) {
      targetRect = liveRect;
    }
  }

  imageZoomOverlay.classList.remove("active");

  if (!targetRect) {
    finalizeImageZoomClose();
    return;
  }

  const endRect = imageZoomModal.getBoundingClientRect();
  const scaleX = endRect.width > 0 ? targetRect.width / endRect.width : 0.2;
  const scaleY = endRect.height > 0 ? targetRect.height / endRect.height : 0.2;
  const translateX = (targetRect.left + targetRect.width / 2) - (endRect.left + endRect.width / 2);
  const translateY = (targetRect.top + targetRect.height / 2) - (endRect.top + endRect.height / 2);

  imageZoomModal.style.transition = "transform 0.28s cubic-bezier(0.25, 1, 0.5, 1)";
  imageZoomModal.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})`;

  const onTransitionEnd = (event) => {
    if (event.target !== imageZoomModal || event.propertyName !== "transform") return;
    imageZoomModal.removeEventListener("transitionend", onTransitionEnd);
    finalizeImageZoomClose();
  };

  imageZoomModal.addEventListener("transitionend", onTransitionEnd);
  imageZoomCleanupTimer = setTimeout(() => {
    imageZoomModal.removeEventListener("transitionend", onTransitionEnd);
    finalizeImageZoomClose();
  }, 360);
}

if (imageZoomOverlay) {
  imageZoomOverlay.addEventListener("click", closeImageZoom);
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (imageZoomOverlay && !imageZoomOverlay.hidden) {
    closeImageZoom();
    return;
  }
  const formModalEl = document.querySelector("#recipe-form-modal");
  if (formModalEl && !formModalEl.hidden && typeof closeRecipeFormModal === "function") {
    closeRecipeFormModal();
    return;
  }
  const crmChecklistEl = document.querySelector("#crm-checklist-modal");
  if (crmChecklistEl && !crmChecklistEl.hidden && typeof closeCrmChecklistModal === "function") {
    closeCrmChecklistModal();
    return;
  }
  const crmOverlayEl = document.querySelector("#crm-overlay");
  if (crmOverlayEl && !crmOverlayEl.hidden && typeof closeCrmOverlay === "function") {
    closeCrmOverlay();
    return;
  }
  const detailModalEl = document.querySelector("#recipe-detail-modal");
  if (detailModalEl && !detailModalEl.hidden && typeof closeRecipeDetailModal === "function") {
    closeRecipeDetailModal();
    return;
  }
  const overlayEl = document.querySelector("#recipes-overlay");
  if (overlayEl && !overlayEl.hidden && typeof closeRecipesOverlay === "function") {
    closeRecipesOverlay();
  }
});

function syncReorderArrowButtons(listEl) {
  if (!listEl) return;
  const rows = [...listEl.querySelectorAll(".menu-product-row")];
  rows.forEach((row, idx) => {
    const upBtn = row.querySelector('button[data-move-direction="-1"]');
    const downBtn = row.querySelector('button[data-move-direction="1"]');
    if (upBtn) upBtn.disabled = idx === 0;
    if (downBtn) downBtn.disabled = idx === rows.length - 1;
  });
}

async function saveSectionReorder(sectionOrderKey, listEl, { showToast = false } = {}) {
  if (!sectionOrderKey || !listEl) return;
  const orderedBaseIds = [...listEl.querySelectorAll(".menu-product-row")]
    .map((row) => row.dataset.baseId)
    .filter(Boolean);
  if (orderedBaseIds.length === 0) return;

  sectionProductOrder = {
    ...sectionProductOrder,
    [sectionOrderKey]: orderedBaseIds
  };
  try {
    localStorage.setItem(SECTION_ORDER_CACHE_KEY, JSON.stringify(sectionProductOrder));
  } catch (error) {
    console.warn("Could not cache section order locally.", error);
  }

  const orderedSet = new Set(orderedBaseIds);
  const existingSorts = products
    .filter((item) => orderedSet.has(item.baseId) && Number.isFinite(item.sortOrder))
    .map((item) => item.sortOrder);
  const baseSortStart = existingSorts.length > 0 ? Math.min(...existingSorts) : 0;

  const baseIdRank = new Map(orderedBaseIds.map((id, idx) => [id, idx]));
  const updatedProductSorts = [];
  const nextProducts = products.map((item) => {
    if (!baseIdRank.has(item.baseId)) return item;
    const rank = baseIdRank.get(item.baseId);
    const sameBaseIndex = products
      .filter((p) => p.baseId === item.baseId)
      .findIndex((p) => p.id === item.id);
    const nextSortOrder = baseSortStart + rank + Math.max(0, sameBaseIndex) * 0.001;
    updatedProductSorts.push({ id: item.id, sortOrder: nextSortOrder });
    return { ...item, sortOrder: nextSortOrder };
  });

  nextProducts.sort((a, b) => (a.sortOrder - b.sortOrder) || a.id.localeCompare(b.id));
  rebuildCatalogIndexes(nextProducts);
  try {
    localStorage.setItem(LIVE_CATALOG_CACHE_KEY, JSON.stringify(nextProducts));
  } catch (error) {
    console.warn("Could not cache reordered products.", error);
  }

  try {
    if (firestoreDb) {
      await firestoreDb
        .collection("settings")
        .doc("shopInfo")
        .set({ sectionProductOrder }, { merge: true });

      const collectionRef = firestoreDb.collection("products");
      for (let i = 0; i < updatedProductSorts.length; i += 400) {
        const batch = firestoreDb.batch();
        updatedProductSorts.slice(i, i + 400).forEach(({ id, sortOrder }) => {
          batch.set(collectionRef.doc(id), { sortOrder }, { merge: true });
        });
        await batch.commit();
      }
    }
    if (showToast) {
      showStoreToast("Order saved! ✓");
    }
  } catch (error) {
    console.error("Failed to save section product order.", error);
    showMenuStatus("Could not save order to Firestore. Check permissions.");
  }
}

function triggerReorderedSettleHighlight(row) {
  if (!row) return;
  if (row._reorderSettleTimer) {
    clearTimeout(row._reorderSettleTimer);
  }
  row.classList.remove("just-reordered");
  void row.offsetWidth;
  row.classList.add("just-reordered");
  row._reorderSettleTimer = setTimeout(() => {
    row._reorderSettleTimer = null;
    row.classList.remove("just-reordered");
  }, 650);
}

function animateListSiblingsFlip(listEl, mutator, { excludeEl = null } = {}) {
  if (!listEl || typeof mutator !== "function") return;
  const tracked = [...listEl.children].filter(
    (el) => el !== excludeEl && el.classList.contains("menu-product-row")
  );
  const firstRects = new Map();
  tracked.forEach((el) => {
    firstRects.set(el, el.getBoundingClientRect());
  });

  mutator();

  if (prefersReducedMotion()) return;

  const moved = [];
  tracked.forEach((el) => {
    const first = firstRects.get(el);
    if (!first) return;
    const last = el.getBoundingClientRect();
    const dx = first.left - last.left;
    const dy = first.top - last.top;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
    el.style.transition = "none";
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    moved.push(el);
  });

  if (moved.length === 0) return;
  void listEl.offsetWidth;

  requestAnimationFrame(() => {
    moved.forEach((el) => {
      el.style.transition = "transform 220ms cubic-bezier(0.2, 0, 0, 1)";
      el.style.transform = "translate3d(0, 0, 0)";
      const clearTimer = setTimeout(() => {
        if (el.style.transition.includes("transform")) {
          el.style.transition = "";
          el.style.transform = "";
        }
      }, 240);
      el.addEventListener(
        "transitionend",
        (ev) => {
          if (ev.target !== el || ev.propertyName !== "transform") return;
          clearTimeout(clearTimer);
          el.style.transition = "";
          el.style.transform = "";
        },
        { once: true }
      );
    });
  });
}

function setupSectionReorderDragAndTouch() {
  if (!menuGrid) return;
  let dragState = null;

  function findDropSibling(listEl, draggedRow, placeholder, clientX, clientY) {
    const siblings = [...listEl.children].filter(
      (el) => el !== draggedRow && el !== placeholder && el.classList.contains("menu-product-row")
    );
    if (siblings.length === 0) return null;

    const rowRect = draggedRow.getBoundingClientRect();
    const draggedMidY = rowRect.top + rowRect.height / 2;
    const draggedMidX = rowRect.left + rowRect.width / 2;
    const listRect = listEl.getBoundingClientRect();
    const listTop = listRect.top;
    const listLeft = listRect.left;
    const childrenArr = [...listEl.children];
    const placeholderIndex = childrenArr.indexOf(placeholder);

    // Detect if list is laid out in 2+ columns (e.g., direct desktop grid)
    const firstLeft = Math.round(siblings[0].offsetLeft);
    const isMultiColumn = siblings.some((sib) => Math.abs(sib.offsetLeft - firstLeft) > 20);

    if (isMultiColumn) {
      for (const sib of siblings) {
        const sLeft = listLeft + (sib.offsetLeft - listEl.offsetLeft);
        const sTop = listTop + (sib.offsetTop - listEl.offsetTop);
        const sRight = sLeft + sib.offsetWidth;
        const sBottom = sTop + sib.offsetHeight;
        if (draggedMidX >= sLeft && draggedMidX <= sRight && draggedMidY >= sTop && draggedMidY <= sBottom) {
          const sibIndex = childrenArr.indexOf(sib);
          return {
            sibling: sib,
            insertAfter: placeholderIndex < sibIndex
          };
        }
      }
      return null;
    }

    for (const sib of siblings) {
      const sibIndex = childrenArr.indexOf(sib);
      const sTop = listTop + (sib.offsetTop - listEl.offsetTop);
      const sMidY = sTop + sib.offsetHeight / 2;
      if (placeholderIndex < sibIndex && draggedMidY > sMidY) {
        return { sibling: sib, insertAfter: true };
      }
      if (placeholderIndex > sibIndex && draggedMidY < sMidY) {
        return { sibling: sib, insertAfter: false };
      }
    }
    return null;
  }

  function updateDragPositionAndSlot(state) {
    const dx = state.currentX - state.startX;
    const dy = state.currentY - state.startY;
    const scaleStr = prefersReducedMotion() ? "" : " scale(1.015)";
    state.row.style.transform = `translate3d(${dx}px, ${dy}px, 0)${scaleStr}`;

    const match = findDropSibling(state.listEl, state.row, state.placeholder, state.currentX, state.currentY);
    if (match) {
      const { sibling, insertAfter } = match;
      animateListSiblingsFlip(
        state.listEl,
        () => {
          state.listEl.insertBefore(state.placeholder, insertAfter ? sibling.nextSibling : sibling);
        },
        { excludeEl: state.row }
      );
    }
  }

  function stopAutoScroll(state) {
    if (state && state.autoScrollRaf) {
      cancelAnimationFrame(state.autoScrollRaf);
      state.autoScrollRaf = 0;
    }
  }

  function runAutoScrollLoop() {
    if (!dragState || !dragState.isActive) return;
    const y = dragState.currentY;
    const edge = 70;
    const vh = window.innerHeight;
    let speed = 0;
    if (y < edge) {
      speed = -Math.max(2, Math.round(((edge - y) / edge) * 14));
    } else if (y > vh - edge) {
      speed = Math.max(2, Math.round(((y - (vh - edge)) / edge) * 14));
    }
    if (speed !== 0) {
      window.scrollBy(0, speed);
      updateDragPositionAndSlot(dragState);
    }
    dragState.autoScrollRaf = requestAnimationFrame(runAutoScrollLoop);
  }

  function activateFloatingDrag(state) {
    state.isActive = true;
    const rect = state.row.getBoundingClientRect();
    state.startRect = rect;

    const placeholder = document.createElement("li");
    placeholder.className = "reorder-placeholder";
    placeholder.setAttribute("aria-hidden", "true");
    placeholder.style.height = `${rect.height}px`;
    placeholder.style.width = `${rect.width}px`;
    state.placeholder = placeholder;

    state.listEl.insertBefore(placeholder, state.row.nextSibling);
    state.listEl.classList.add("is-dragging-active");
    document.body.classList.add("is-reorder-dragging");

    state.row.classList.add("is-dragging");
    state.row.style.position = "fixed";
    state.row.style.left = `${rect.left}px`;
    state.row.style.top = `${rect.top}px`;
    state.row.style.width = `${rect.width}px`;
    state.row.style.height = `${rect.height}px`;
    state.row.style.margin = "0";
    state.row.style.zIndex = "1000";
    state.row.style.pointerEvents = "none";
    state.row.style.transition = "none";

    try {
      state.captureEl.setPointerCapture(state.pointerId);
    } catch (err) {
      // Ignore capture fallback if element changed
    }

    updateDragPositionAndSlot(state);
    state.autoScrollRaf = requestAnimationFrame(runAutoScrollLoop);
  }

  function finalizePointerDrag(cancelled = false) {
    const state = dragState;
    if (!state) return;
    dragState = null;

    stopAutoScroll(state);
    try {
      if (state.captureEl && state.captureEl.hasPointerCapture(state.pointerId)) {
        state.captureEl.releasePointerCapture(state.pointerId);
      }
    } catch (err) {
      // Ignore release errors
    }

    document.body.classList.remove("is-reorder-dragging");
    if (state.listEl) {
      state.listEl.classList.remove("is-dragging-active");
    }

    if (!state.isActive) return;

    const { row, listEl, placeholder, orderKey, startRect } = state;

    const commitRestore = () => {
      row.style.position = "";
      row.style.left = "";
      row.style.top = "";
      row.style.width = "";
      row.style.height = "";
      row.style.margin = "";
      row.style.zIndex = "";
      row.style.pointerEvents = "";
      row.style.transition = "";
      row.style.transform = "";
      row.classList.remove("is-dragging");

      if (placeholder && placeholder.parentNode === listEl) {
        listEl.replaceChild(row, placeholder);
      }
      if (!cancelled) {
        syncReorderArrowButtons(listEl);
        saveSectionReorder(orderKey, listEl, { showToast: false });
        triggerReorderedSettleHighlight(row);
      } else if (placeholder && placeholder.parentNode) {
        placeholder.remove();
      }
    };

    if (cancelled || prefersReducedMotion() || !placeholder || !placeholder.isConnected) {
      commitRestore();
      return;
    }

    const destRect = placeholder.getBoundingClientRect();
    const targetDx = destRect.left - startRect.left;
    const targetDy = destRect.top - startRect.top;
    row.style.transition = "transform 200ms cubic-bezier(0.2, 0, 0, 1)";
    row.style.transform = `translate3d(${targetDx}px, ${targetDy}px, 0) scale(1)`;

    let finished = false;
    const onDone = () => {
      if (finished) return;
      finished = true;
      commitRestore();
    };
    const fallbackTimer = setTimeout(onDone, 220);
    row.addEventListener(
      "transitionend",
      (ev) => {
        if (ev.target !== row || ev.propertyName !== "transform") return;
        clearTimeout(fallbackTimer);
        onDone();
      },
      { once: true }
    );
  }

  menuGrid.addEventListener("pointerdown", (event) => {
    if (!isOwnerMode || !reorderingSectionKey) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const row = event.target.closest(".menu-product-row.is-reordering");
    if (!row) return;
    const isGrip = Boolean(event.target.closest(".reorder-drag-handle"));
    if (
      !isGrip &&
      event.target.closest("button, a, input, select, textarea, label, .reorder-arrow-group, .menu-product-picker, .menu-owner-actions")
    ) {
      return;
    }

    const listEl = row.closest(".menu-product-list");
    const card = row.closest(".menu-card");
    if (!listEl || !card || card.dataset.sectionOrderKey !== reorderingSectionKey) return;
    if (dragState) return;

    if (isGrip) {
      event.preventDefault();
    }

    dragState = {
      pointerId: event.pointerId,
      row,
      captureEl: row,
      listEl,
      orderKey: card.dataset.sectionOrderKey,
      isGrip,
      threshold: isGrip ? 0 : 4,
      startX: event.clientX,
      startY: event.clientY,
      currentX: event.clientX,
      currentY: event.clientY,
      startRect: null,
      placeholder: null,
      autoScrollRaf: 0,
      isActive: false
    };

    if (isGrip) {
      activateFloatingDrag(dragState);
    }
  });

  window.addEventListener("pointermove", (event) => {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    dragState.currentX = event.clientX;
    dragState.currentY = event.clientY;

    if (!dragState.isActive) {
      const dist = Math.hypot(dragState.currentX - dragState.startX, dragState.currentY - dragState.startY);
      if (dist < dragState.threshold) return;
      activateFloatingDrag(dragState);
      return;
    }

    event.preventDefault();
    updateDragPositionAndSlot(dragState);
  });

  window.addEventListener("pointerup", (event) => {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    finalizePointerDrag(false);
  });

  window.addEventListener("pointercancel", (event) => {
    if (!dragState || event.pointerId !== dragState.pointerId) return;
    finalizePointerDrag(true);
  });
}

setupSectionReorderDragAndTouch();

async function saveSectionEditAndReorder(card, targetOrderKey) {
  if (!card || !targetOrderKey) return;
  const listEl = card.querySelector(".menu-product-list");
  const titleInput = card.querySelector(".section-title-input");
  const oldLabel = String(card.dataset.sectionLabel || "").trim();
  const sectionId = String(card.dataset.menuSection || "").trim();
  const brandKey = String(card.dataset.sectionBrandKey || "all").trim();
  const newLabel = titleInput ? titleInput.value.trim() : oldLabel;
  const didRename = Boolean(newLabel && oldLabel && newLabel !== oldLabel);

  let finalOrderKey = targetOrderKey;
  const updatedProductSubcats = [];

  if (didRename) {
    const matchedSection = sectionId
      ? menuSections.find((sec) => sec.id === sectionId)
      : ((brandKey === "all" || brandKey === "Sawai")
        ? menuSections.find((sec) => sec.label === oldLabel)
        : null);

    if (matchedSection) {
      sectionTitleOverrides = {
        ...sectionTitleOverrides,
        [matchedSection.id]: newLabel
      };
      menuSections = applySectionTitleOverrides(BASE_MENU_SECTIONS, sectionTitleOverrides);
      try {
        localStorage.setItem(SECTION_TITLES_CACHE_KEY, JSON.stringify(sectionTitleOverrides));
      } catch (error) {
        console.warn("Could not cache section titles locally.", error);
      }
    }

    const affectedBrands = new Set();
    if (brandKey && brandKey !== "all") {
      affectedBrands.add(brandKey);
    }

    const nextProducts = products.map((item) => {
      const itemSubcat = String(item.subcategory || "").trim();
      const itemBrandKey = getBrandCategoryKey(item.brand);
      const belongsToSection = (brandKey === "all" && matchedSection)
        ? (item.menuSection === matchedSection.id || itemSubcat === oldLabel)
        : (brandKey !== "all"
          ? (itemBrandKey === brandKey && itemSubcat === oldLabel)
          : (itemSubcat === oldLabel));
      if (!belongsToSection) return item;
      affectedBrands.add(itemBrandKey);
      updatedProductSubcats.push({ id: item.id, subcategory: newLabel });
      return { ...item, subcategory: newLabel };
    });

    if (matchedSection && affectedBrands.size === 0) {
      affectedBrands.add("Sawai");
    }

    const nextSubcatMap = {};
    ASSIGNABLE_BRAND_KEYS.forEach((bKey) => {
      const existingList = Array.isArray(brandSubcategories[bKey]) ? [...brandSubcategories[bKey]] : [];
      const hasOld = existingList.some((entry) => entry === oldLabel);
      const shouldUpdateBrand = (brandKey === "all" && (hasOld || affectedBrands.has(bKey)))
        || (bKey === brandKey);
      if (shouldUpdateBrand) {
        const replaced = existingList.map((entry) => (entry === oldLabel ? newLabel : entry));
        if (!hasOld && affectedBrands.has(bKey) && !replaced.includes(newLabel)) {
          replaced.push(newLabel);
        }
        nextSubcatMap[bKey] = replaced;
      } else {
        nextSubcatMap[bKey] = existingList;
      }
    });
    brandSubcategories = normalizeBrandSubcategoriesMap(nextSubcatMap);
    try {
      localStorage.setItem(BRAND_SUBCATEGORIES_CACHE_KEY, JSON.stringify(brandSubcategories));
    } catch (error) {
      console.warn("Could not cache renamed sub-category locally.", error);
    }

    if (activeSubcategory === oldLabel) {
      activeSubcategory = newLabel;
    }

    finalOrderKey = getSectionOrderKey(matchedSection ? matchedSection.id : newLabel, brandKey);
    if (finalOrderKey !== targetOrderKey && sectionProductOrder[targetOrderKey]) {
      const nextOrderMap = { ...sectionProductOrder, [finalOrderKey]: sectionProductOrder[targetOrderKey] };
      delete nextOrderMap[targetOrderKey];
      sectionProductOrder = nextOrderMap;
    }

    if (updatedProductSubcats.length > 0) {
      rebuildCatalogIndexes(nextProducts);
      try {
        localStorage.setItem(LIVE_CATALOG_CACHE_KEY, JSON.stringify(nextProducts));
      } catch (error) {
        console.warn("Could not cache renamed section products locally.", error);
      }
    }

    if (ownerProdCategory) {
      const currentModalSub = ownerProdSubcategory && ownerProdSubcategory.value === oldLabel
        ? newLabel
        : (ownerProdSubcategory ? ownerProdSubcategory.value : "");
      populateOwnerSubcategoryControls(ownerProdCategory.value, currentModalSub);
    }
  }

  await saveSectionReorder(finalOrderKey, listEl, { showToast: false });

  if (didRename && firestoreDb) {
    try {
      await firestoreDb
        .collection("settings")
        .doc("shopInfo")
        .set(
          {
            brandSubcategories,
            sectionTitles: sectionTitleOverrides,
            sectionProductOrder
          },
          { merge: true }
        );

      const collectionRef = firestoreDb.collection("products");
      for (let i = 0; i < updatedProductSubcats.length; i += 400) {
        const batch = firestoreDb.batch();
        updatedProductSubcats.slice(i, i + 400).forEach(({ id, subcategory }) => {
          batch.set(collectionRef.doc(id), { subcategory }, { merge: true });
        });
        await batch.commit();
      }
    } catch (error) {
      console.error("Failed to persist renamed section to Firestore.", error);
      showMenuStatus("Could not save section rename to Firestore. Check permissions.");
      return;
    }
  }

  showStoreToast(didRename ? "Section updated! ✓" : "Order saved! ✓");
}

menuGrid.addEventListener("click", async (event) => {
  const sectionEditButton = event.target.closest("button[data-section-edit]");
  if (sectionEditButton && isOwnerMode) {
    const targetOrderKey = sectionEditButton.dataset.sectionEdit;
    if (reorderingSectionKey === targetOrderKey) {
      const card = sectionEditButton.closest(".menu-card");
      sectionEditButton.disabled = true;
      try {
        await saveSectionEditAndReorder(card, targetOrderKey);
      } finally {
        sectionEditButton.disabled = false;
      }
      reorderingSectionKey = null;
      shouldFocusSectionTitleInput = false;
      renderSubcategoryFilters();
      renderMenu();
    } else if (!reorderingSectionKey) {
      expandedOwnerSizesBaseId = null;
      reorderingSectionKey = targetOrderKey;
      shouldFocusSectionTitleInput = true;
      renderMenu();
    }
    return;
  }

  const moveArrowButton = event.target.closest("button[data-move-direction]");
  if (moveArrowButton && isOwnerMode && reorderingSectionKey) {
    const row = moveArrowButton.closest(".menu-product-row");
    const listEl = row && row.closest(".menu-product-list");
    const card = row && row.closest(".menu-card");
    if (!row || !listEl || !card) return;
    const direction = Number(moveArrowButton.dataset.moveDirection);
    const hasTarget = (direction === -1 && row.previousElementSibling) || (direction === 1 && row.nextElementSibling);
    if (!hasTarget) return;

    animateListSiblingsFlip(listEl, () => {
      if (direction === -1 && row.previousElementSibling) {
        listEl.insertBefore(row, row.previousElementSibling);
      } else if (direction === 1 && row.nextElementSibling) {
        listEl.insertBefore(row, row.nextElementSibling.nextSibling);
      }
    });
    syncReorderArrowButtons(listEl);
    triggerReorderedSettleHighlight(row);
    const arrowBtn = row.querySelector(`button[data-move-direction="${direction}"]`);
    if (arrowBtn && !arrowBtn.disabled) {
      arrowBtn.focus({ preventScroll: true });
    }
    saveSectionReorder(card.dataset.sectionOrderKey, listEl, { showToast: false });
    return;
  }

  const variantPill = event.target.closest("button[data-owner-toggle-variant]");
  if (variantPill && isOwnerMode) {
    toggleOwnerVariantAvailability(variantPill.dataset.ownerToggleVariant, variantPill);
    return;
  }

  const bulkStockBtn = event.target.closest("button[data-owner-bulk-availability]");
  if (bulkStockBtn && isOwnerMode) {
    const nextAvailable = bulkStockBtn.dataset.ownerBulkAvailability === "in";
    toggleOwnerProductAvailability(bulkStockBtn.dataset.baseId, nextAvailable, bulkStockBtn);
    return;
  }

  const ownerButton = event.target.closest("button[data-owner-action]");
  if (ownerButton && isOwnerMode) {
    const { ownerAction, baseId } = ownerButton.dataset;
    const row = ownerButton.closest(".menu-product-row");
    const selectedVariantId = row ? row.querySelector("[data-variant-select]").value : null;
    if (ownerAction === "toggle-sizes-drawer") {
      toggleOwnerSizesDrawer(baseId);
    } else if (ownerAction === "edit") {
      openOwnerProductModal("edit", baseId, selectedVariantId);
    } else if (ownerAction === "delete") {
      deleteOwnerProduct(baseId);
    }
    return;
  }

  const thumbContainer = event.target.closest(".product-thumb-container, .menu-product-thumb-btn");
  if (thumbContainer && !thumbContainer.closest(".is-reordering")) {
    const thumbImg = thumbContainer.querySelector("img");
    if (thumbImg) {
      openImageZoom(thumbImg, thumbContainer);
    }
    return;
  }

  const openButton = event.target.closest("button[data-open-picker]");
  if (openButton) {
    const currentRow = openButton.closest(".menu-product-row");
    const currentPicker = currentRow.querySelector(".menu-product-picker");
    const willOpen = currentPicker.hidden;

    menuGrid.querySelectorAll(".menu-product-row").forEach((row) => {
      const picker = row.querySelector(".menu-product-picker");
      const button = row.querySelector("button[data-open-picker]");
      const isTarget = row === currentRow && willOpen;
      picker.hidden = !isTarget;
      button.setAttribute("aria-expanded", String(isTarget));
    });
    return;
  }

  const quantityButton = event.target.closest("button[data-picker-quantity]");
  if (quantityButton) {
    const row = quantityButton.closest(".menu-product-row");
    const productId = row.querySelector("select[data-variant-select]").value;
    const quantity = getCartQuantity(productId) + Number(quantityButton.dataset.pickerQuantity);
    setCartQuantity(productId, Math.max(0, quantity));
  }
});

menuGrid.addEventListener("change", (event) => {
  const sizeSelect = event.target.closest("select[data-variant-select]");
  if (!sizeSelect) return;

  const row = sizeSelect.closest(".menu-product-row");
  const selectedProduct = productById.get(sizeSelect.value);
  const isVariantUnavailable = !selectedProduct || selectedProduct.available === false;
  const quantity = getCartQuantity(sizeSelect.value);
  row.querySelector(".menu-picker-count").textContent = String(quantity);
  row.querySelector('[data-picker-quantity="-1"]').disabled = quantity === 0;
  row.querySelector('[data-picker-quantity="1"]').disabled = row.classList.contains("is-unavailable") || isVariantUnavailable;
});

function openCartDialog() {
  renderCart();
  cartDialog.showModal();
}

[openCartButton, mobileCartBarBtn].filter(Boolean).forEach((button) => {
  button.addEventListener("click", openCartDialog);
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-cart-action]");
  if (button) {
    const { cartAction, productId } = button.dataset;
    if (cartAction === "increase") updateCartQuantity(productId, 1);
    if (cartAction === "decrease") updateCartQuantity(productId, -1);
    if (cartAction === "remove") removeFromCart(productId);
  }
});

if (cartStartShoppingBtn) {
  cartStartShoppingBtn.addEventListener("click", () => {
    cartDialog.close();
    const target = document.querySelector("#products") || document.querySelector("#menu");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

clearCartButton.addEventListener("click", () => {
  if (cart.length === 0) return;
  cart = [];
  persistAndRenderCart();
});

function preloadCheckoutAssets() {
  [
    "assets/parcel-box-open.png",
    "assets/parcel-box-sealed.png",
    "assets/paper-airplane.png"
  ].forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

preloadCheckoutAssets();

function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

function openDeliveryModalWithZoom() {
  checkoutDialog.classList.remove("is-delivery-zoom-enter");
  void checkoutDialog.offsetWidth;
  checkoutDialog.classList.add("is-delivery-zoom-enter");
  checkoutDialog.showModal();
  setTimeout(() => {
    checkoutDialog.classList.remove("is-delivery-zoom-enter");
  }, 460);
}

function runStep1PackAndZoomFlow() {
  if (isCheckoutTransitionRunning) return;
  if (!parcelPackStage || !parcelBoxStack || !parcelBoxOpenImg || !parcelFlyingLayer || prefersReducedMotion()) {
    cartDialog.close();
    checkoutDialog.showModal();
    return;
  }

  isCheckoutTransitionRunning = true;
  const thumbNodes = Array.from(cartItems.querySelectorAll(".cart-item-image"));
  const dialogRect = cartDialog.getBoundingClientRect();
  const capturedThumbs = thumbNodes.map((img, index) => {
    const rect = img.getBoundingClientRect();
    const isVisible = rect.width > 0 && rect.height > 0;
    return {
      src: img.currentSrc || img.src || "assets/sawai-logo.png",
      left: isVisible ? rect.left : dialogRect.left + dialogRect.width / 2 - 28 + (index % 3) * 14,
      top: isVisible ? rect.top : dialogRect.top + dialogRect.height * 0.45 - 28,
      width: isVisible ? rect.width : 56,
      height: isVisible ? rect.height : 56
    };
  });

  parcelFlyingLayer.replaceChildren();
  parcelBoxStack.classList.remove("is-bouncing", "is-sealed", "is-zooming");
  if (parcelPackCaption) {
    parcelPackCaption.textContent = "Packing your Sawai order…";
  }

  cartDialog.close();
  parcelPackStage.hidden = false;
  void parcelPackStage.offsetWidth;
  parcelPackStage.classList.add("is-visible");

  const boxRect = parcelBoxOpenImg.getBoundingClientRect();
  const targetCenterX = boxRect.left + boxRect.width / 2;
  const targetCenterY = boxRect.top + boxRect.height * 0.28;

  const initialDelayMs = 450;
  const staggerMs = 160;
  const flyDurationMs = 650;

  capturedThumbs.forEach((entry, index) => {
    const clone = document.createElement("img");
    clone.src = entry.src;
    clone.alt = "";
    clone.className = "parcel-flying-thumb";
    clone.style.left = `${entry.left}px`;
    clone.style.top = `${entry.top}px`;
    parcelFlyingLayer.append(clone);

    const startCenterX = entry.left + entry.width / 2;
    const startCenterY = entry.top + entry.height / 2;
    const dx = targetCenterX - startCenterX;
    const dy = targetCenterY - startCenterY;
    const midX = dx * 0.46;
    const peakY = Math.min(-72, dy * 0.35 - 56);
    const tilt = (index % 2 === 0 ? -1 : 1) * (10 + (index % 3) * 4);

    if (typeof clone.animate === "function") {
      clone.animate(
        [
          { transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)", opacity: 1 },
          { transform: `translate3d(${midX}px, ${peakY}px, 0) scale(0.84) rotate(${tilt}deg)`, opacity: 1, offset: 0.44 },
          { transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.35) rotate(${tilt * 1.45}deg)`, opacity: 0 }
        ],
        {
          duration: flyDurationMs,
          delay: initialDelayMs + index * staggerMs,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards"
        }
      );
    }
  });

  const lastDropTime = initialDelayMs + Math.max(0, capturedThumbs.length - 1) * staggerMs + flyDurationMs - 40;

  setTimeout(() => {
    parcelBoxStack.classList.add("is-bouncing");
    parcelBoxStack.classList.add("is-sealed");
    if (parcelPackCaption) {
      parcelPackCaption.textContent = "Sealing your parcel…";
    }
  }, lastDropTime);

  setTimeout(() => {
    parcelBoxStack.classList.add("is-zooming");
    parcelPackStage.classList.remove("is-visible");
  }, lastDropTime + 350);

  setTimeout(() => {
    parcelPackStage.hidden = true;
    parcelFlyingLayer.replaceChildren();
    parcelBoxStack.classList.remove("is-bouncing", "is-sealed", "is-zooming");
    openDeliveryModalWithZoom();
    isCheckoutTransitionRunning = false;
  }, lastDropTime + 1000);
}

checkoutButton.addEventListener("click", () => {
  if (checkoutButton.disabled || cart.length === 0) return;
  runStep1PackAndZoomFlow();
});

const checkoutBackToCartBtn = document.querySelector("#checkout-back-to-cart-btn");
if (checkoutBackToCartBtn) {
  checkoutBackToCartBtn.addEventListener("click", () => {
    checkoutDialog.close();
    openCartDialog();
  });
}

customerForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => field.setCustomValidity(""));
});

customerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameInput = customerForm.elements.namedItem("name");
  const mobileInput = customerForm.elements.namedItem("mobile");
  const addressInput = customerForm.elements.namedItem("address");
  const normalizedMobile = normalizeIndianMobile(mobileInput.value);
  nameInput.setCustomValidity(nameInput.value.trim() ? "" : "Please enter your name.");
  mobileInput.setCustomValidity(normalizedMobile ? "" : "Enter a valid 10-digit Indian mobile number.");
  addressInput.setCustomValidity(addressInput.value.trim() ? "" : "Please enter your full delivery address.");
  if (!customerForm.reportValidity()) return;

  const details = {
    name: nameInput.value.trim(),
    mobile: normalizedMobile,
    rawMobile: mobileInput.value.trim(),
    address: addressInput.value.trim(),
    notes: customerForm.elements.namedItem("notes").value.trim()
  };
  renderReview(details);
  checkoutDialog.close();
  reviewDialog.classList.remove("is-origami-folding", "is-summary-enter");
  void reviewDialog.offsetWidth;
  reviewDialog.classList.add("is-summary-enter");
  reviewDialog.showModal();
  setTimeout(() => {
    reviewDialog.classList.remove("is-summary-enter");
  }, 300);
});

function launchWhatsAppOrderWithTakeoff(targetUrl) {
  if (isCheckoutTransitionRunning) return;

  if (!airplaneTakeoffStage || !airplaneTakeoffWrap || prefersReducedMotion()) {
    const opened = window.open(targetUrl, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.assign(targetUrl);
    }
    return;
  }

  isCheckoutTransitionRunning = true;
  airplaneTakeoffStage.classList.remove("is-visible", "is-fading-backdrop");
  airplaneTakeoffWrap.classList.remove("is-ready", "is-dipping", "is-launching");
  if (airplaneContrailWrap) {
    airplaneContrailWrap.classList.remove("is-active", "is-fading");
  }

  reviewDialog.classList.add("is-origami-folding");

  setTimeout(() => {
    reviewDialog.close();
    reviewDialog.classList.remove("is-origami-folding");
    airplaneTakeoffStage.hidden = false;
    void airplaneTakeoffStage.offsetWidth;
    airplaneTakeoffStage.classList.add("is-visible");
    airplaneTakeoffWrap.classList.add("is-dipping");
    if (airplaneContrailWrap) {
      airplaneContrailWrap.classList.add("is-active");
    }
  }, 730);

  setTimeout(() => {
    airplaneTakeoffWrap.classList.remove("is-dipping");
    airplaneTakeoffWrap.classList.add("is-launching");
    airplaneTakeoffStage.classList.add("is-fading-backdrop");
    if (airplaneContrailWrap) {
      airplaneContrailWrap.classList.add("is-fading");
    }
  }, 950);

  setTimeout(() => {
    airplaneTakeoffStage.hidden = true;
    airplaneTakeoffStage.classList.remove("is-visible", "is-fading-backdrop");
    airplaneTakeoffWrap.classList.remove("is-ready", "is-dipping", "is-launching");
    if (airplaneContrailWrap) {
      airplaneContrailWrap.classList.remove("is-active", "is-fading");
    }
    isCheckoutTransitionRunning = false;

    const opened = window.open(targetUrl, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.assign(targetUrl);
    }
  }, 1900);
}

whatsappOrderLink.addEventListener("click", (event) => {
  event.preventDefault();
  if (isCheckoutTransitionRunning) return;

  whatsappReadyMessage.hidden = false;
  if (lastReviewedOrder && !lastReviewedOrder.logged) {
    lastReviewedOrder.logged = true;
    logWhatsAppOrder(lastReviewedOrder);
  }
  const targetUrl = whatsappOrderLink.href;
  if (!targetUrl || targetUrl === "#") return;
  launchWhatsAppOrderWithTakeoff(targetUrl);
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.closeDialog).close();
  });
});

function getSavedOrActiveTheme() {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark";
  } catch (error) {
    return "dark";
  }
}

function applyStoreTheme(theme, { persist = true } = {}) {
  const nextTheme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", nextTheme);
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", nextTheme === "light" ? "#f8f3ea" : "#17140e");
  }
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      // Ignore storage restrictions
    }
  }
  if (themeToggleBtn) {
    themeToggleBtn.setAttribute("aria-pressed", String(nextTheme === "light"));
    themeToggleBtn.setAttribute(
      "aria-label",
      nextTheme === "light"
        ? "Active theme: Light. Switch to Dark theme"
        : "Active theme: Dark. Switch to Light theme"
    );
  }
  if (themeToggleLabel) {
    themeToggleLabel.textContent = nextTheme === "light" ? "Light" : "Dark";
  }
  requestAnimationFrame(() => {
    if (typeof moveBrandIndicator === "function" && typeof getActiveBrandButton === "function") {
      moveBrandIndicator(getActiveBrandButton(), true);
    }
    if (typeof moveSubcategoryIndicator === "function" && typeof getActiveSubcategoryChip === "function") {
      moveSubcategoryIndicator(getActiveSubcategoryChip(), true);
    }
  });
}

function initThemeToggle() {
  applyStoreTheme(getSavedOrActiveTheme(), { persist: false });
  if (!themeToggleBtn) return;
  themeToggleBtn.addEventListener("click", () => {
    const current = getSavedOrActiveTheme();
    applyStoreTheme(current === "light" ? "dark" : "light", { persist: true });
  });
}

initThemeToggle();

function setupFeedbackModal() {
  if (!feedbackDialog || !footerFeedbackBtn) return;

  const FEEDBACK_RATING_EMOJIS = {
    1: "\uD83D\uDE1E",
    2: "\uD83D\uDE41",
    3: "\uD83D\uDE10",
    4: "\uD83D\uDE0A",
    5: "\uD83E\uDD29"
  };

  let selectedFeedbackRating = 5;
  let hoveredFeedbackRating = null;
  let feedbackAutoCloseTimer = null;

  function clearFeedbackAutoCloseTimer() {
    if (feedbackAutoCloseTimer) {
      clearTimeout(feedbackAutoCloseTimer);
      feedbackAutoCloseTimer = null;
    }
  }

  function showFeedbackStatus(message, isError = false) {
    if (!feedbackSubmitStatus) return;
    feedbackSubmitStatus.textContent = message;
    feedbackSubmitStatus.classList.toggle("is-error", Boolean(isError));
    feedbackSubmitStatus.hidden = false;
  }

  function hideFeedbackStatus() {
    if (!feedbackSubmitStatus) return;
    feedbackSubmitStatus.hidden = true;
    feedbackSubmitStatus.textContent = "";
    feedbackSubmitStatus.classList.remove("is-error");
  }

  function updateFeedbackEmojiDisplay(displayRating, { animate = false } = {}) {
    if (!feedbackRatingStatus) return;
    const clamped = Math.min(5, Math.max(1, Number(displayRating) || 5));
    const nextEmoji = FEEDBACK_RATING_EMOJIS[clamped] || FEEDBACK_RATING_EMOJIS[5];
    const changed = feedbackRatingStatus.textContent !== nextEmoji;
    feedbackRatingStatus.textContent = nextEmoji;
    feedbackRatingStatus.setAttribute("aria-label", `${clamped} out of 5 stars`);
    if (animate && changed && !prefersReducedMotion()) {
      feedbackRatingStatus.classList.remove("is-popping");
      void feedbackRatingStatus.offsetWidth;
      feedbackRatingStatus.classList.add("is-popping");
    } else if (!animate) {
      feedbackRatingStatus.classList.remove("is-popping");
    }
  }

  function syncFeedbackStarVisuals({ animateEmoji = false } = {}) {
    const displayRating = hoveredFeedbackRating !== null ? hoveredFeedbackRating : selectedFeedbackRating;
    if (feedbackStarRow) {
      feedbackStarRow.querySelectorAll(".feedback-star-btn").forEach((starBtn) => {
        const starValue = Number(starBtn.dataset.rating || 0);
        starBtn.classList.toggle("is-active", starValue <= displayRating);
        starBtn.setAttribute("aria-pressed", String(starValue === selectedFeedbackRating));
      });
    }
    updateFeedbackEmojiDisplay(displayRating, { animate: animateEmoji });
  }

  function renderFeedbackStars(rating, { animate = false } = {}) {
    selectedFeedbackRating = Math.min(5, Math.max(1, Number(rating) || 5));
    syncFeedbackStarVisuals({ animateEmoji: animate });
  }

  function populateFeedbackBrands() {
    if (!feedbackBrandSelect) return;
    const brands = Array.isArray(window.SAWAI_BRANDS) && window.SAWAI_BRANDS.length
      ? window.SAWAI_BRANDS
      : ["Sawai", "Shreya", "Sohum", "Gajraj", "Rasoi", "Assal Kokani", "Dedhia", "Kairi", "Khajur", "Kokum", "MTR", "Papad", "Syrup"];
    feedbackBrandSelect.replaceChildren();
    const defaultOption = new Option("Sawai Masale (General / सर्व उत्पादने)", "Sawai Masale");
    feedbackBrandSelect.append(defaultOption);
    brands.forEach((brand) => {
      if (String(brand || "").trim()) {
        feedbackBrandSelect.append(new Option(brand, brand));
      }
    });
    feedbackBrandSelect.value = "Sawai Masale";
  }

  function configureGoogleReviewSlot() {
    if (!feedbackGoogleReviewLink) return;
    const shopCfg = window.SAWAI_SHOP_CONFIG || {};
    const reviewUrl = typeof shopCfg.googleReviewUrl === "string" ? shopCfg.googleReviewUrl.trim() : "";
    if (reviewUrl) {
      feedbackGoogleReviewLink.href = reviewUrl;
      feedbackGoogleReviewLink.hidden = false;
    } else {
      feedbackGoogleReviewLink.removeAttribute("href");
      feedbackGoogleReviewLink.hidden = true;
    }
  }

  function resetFeedbackSuccessStage() {
    if (!feedbackSuccessStage) return;
    feedbackSuccessStage.classList.remove("is-active");
    feedbackSuccessStage.setAttribute("aria-hidden", "true");
  }

  function resetFeedbackModalState() {
    clearFeedbackAutoCloseTimer();
    hideFeedbackStatus();
    resetFeedbackSuccessStage();
    hoveredFeedbackRating = null;
    renderFeedbackStars(5, { animate: false });
    if (feedbackBrandSelect) feedbackBrandSelect.value = "Sawai Masale";
    if (feedbackCommentInput) feedbackCommentInput.value = "";
    if (feedbackSubmitBtn) feedbackSubmitBtn.disabled = false;
  }

  function playFeedbackSuccessStage() {
    if (!feedbackSuccessStage) return;
    feedbackSuccessStage.classList.remove("is-active");
    void feedbackSuccessStage.offsetWidth;
    feedbackSuccessStage.classList.add("is-active");
    feedbackSuccessStage.setAttribute("aria-hidden", "false");
  }

  populateFeedbackBrands();
  configureGoogleReviewSlot();
  renderFeedbackStars(5);

  footerFeedbackBtn.addEventListener("click", () => {
    resetFeedbackModalState();
    configureGoogleReviewSlot();
    feedbackDialog.showModal();
  });

  if (feedbackStarRow) {
    feedbackStarRow.addEventListener("click", (event) => {
      const starBtn = event.target.closest(".feedback-star-btn");
      if (!starBtn) return;
      hideFeedbackStatus();
      hoveredFeedbackRating = null;
      renderFeedbackStars(starBtn.dataset.rating, { animate: true });
    });

    feedbackStarRow.addEventListener("mouseover", (event) => {
      const starBtn = event.target.closest(".feedback-star-btn");
      if (!starBtn) return;
      const hoverVal = Math.min(5, Math.max(1, Number(starBtn.dataset.rating) || 5));
      if (hoverVal === hoveredFeedbackRating) return;
      hoveredFeedbackRating = hoverVal;
      syncFeedbackStarVisuals({ animateEmoji: true });
    });

    feedbackStarRow.addEventListener("mouseleave", () => {
      if (hoveredFeedbackRating === null) return;
      hoveredFeedbackRating = null;
      syncFeedbackStarVisuals({ animateEmoji: true });
    });
  }

  feedbackDialog.addEventListener("click", (event) => {
    if (event.target === feedbackDialog) {
      clearFeedbackAutoCloseTimer();
      feedbackDialog.close();
    }
  });

  feedbackDialog.addEventListener("close", () => {
    resetFeedbackModalState();
  });

  if (feedbackForm) {
    feedbackForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const numericRating = Number(selectedFeedbackRating);
      if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
        showFeedbackStatus("कृपया 1 ते 5 स्टार रेटिंग निवडा. • Please select a 1–5 star rating.", true);
        return;
      }

      const brandLabel = feedbackBrandSelect ? String(feedbackBrandSelect.value || "Sawai Masale").trim() : "Sawai Masale";
      const noteText = feedbackCommentInput ? feedbackCommentInput.value.trim() : "";

      if (feedbackSubmitBtn) feedbackSubmitBtn.disabled = true;
      clearFeedbackAutoCloseTimer();
      hideFeedbackStatus();

      try {
        await submitCustomerFeedback({
          rating: Math.round(numericRating),
          brand: brandLabel || "Sawai Masale",
          comment: noteText
        });
      } catch (error) {
        if (feedbackSubmitBtn) feedbackSubmitBtn.disabled = false;
        showFeedbackStatus("अभिप्राय जतन करताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा.", true);
        return;
      }

      playFeedbackSuccessStage();

      const holdMs = prefersReducedMotion() ? 1600 : 2800;
      feedbackAutoCloseTimer = setTimeout(() => {
        feedbackAutoCloseTimer = null;
        if (feedbackDialog && feedbackDialog.open) {
          feedbackDialog.close();
        } else {
          resetFeedbackModalState();
        }
      }, holdMs);
    });
  }
}

setupFeedbackModal();

configureShopContact();
renderBrandFilters();
renderMenu();
renderCart();
requestAnimationFrame(() => moveBrandIndicator(getActiveBrandButton(), true));

if (headerSearchButton && menuSearchInput) {
  headerSearchButton.addEventListener("click", () => {
    const target = document.querySelector("#products") || document.querySelector("#menu");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setTimeout(() => {
      menuSearchInput.focus({ preventScroll: true });
    }, 250);
  });
}

function setupHeroCarousel() {
  if (!heroSection) return;
  const slides = Array.from(heroSection.querySelectorAll(".hero-slide"));
  const prevButton = heroSection.querySelector("#hero-prev");
  const nextButton = heroSection.querySelector("#hero-next");
  if (slides.length === 0) return;

  let currentIndex = 0;
  let autoTimer = null;
  let touchStartX = null;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const isActive = i === currentIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoTimer = setInterval(() => {
      showSlide(currentIndex + 1);
    }, 6000);
  }

  function stopAutoPlay() {
    if (autoTimer !== null) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  if (prevButton) {
    prevButton.addEventListener("click", () => {
      showSlide(currentIndex - 1);
      startAutoPlay();
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      showSlide(currentIndex + 1);
      startAutoPlay();
    });
  }

  heroSection.addEventListener("mouseenter", stopAutoPlay);
  heroSection.addEventListener("mouseleave", startAutoPlay);
  heroSection.addEventListener("focusin", stopAutoPlay);
  heroSection.addEventListener("focusout", startAutoPlay);

  heroSection.addEventListener("touchstart", (event) => {
    if (event.touches.length === 1) {
      touchStartX = event.touches[0].clientX;
    }
  }, { passive: true });

  heroSection.addEventListener("touchend", (event) => {
    if (touchStartX === null || event.changedTouches.length === 0) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(deltaX) > 40) {
      showSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
      startAutoPlay();
    }
  }, { passive: true });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (document.querySelector("dialog[open]") || (imageZoomOverlay && !imageZoomOverlay.hidden)) return;
    showSlide(event.key === "ArrowLeft" ? currentIndex - 1 : currentIndex + 1);
    startAutoPlay();
  });

  showSlide(0);
  startAutoPlay();
}

setupHeroCarousel();

if (heroExploreBtn) {
  heroExploreBtn.addEventListener("click", (event) => {
    event.preventDefault();
    const menuTarget = document.querySelector("#products") || document.querySelector("#menu");
    if (menuTarget) {
      menuTarget.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    }
  });
}

const saveContactBtn = document.getElementById("save-contact-btn");
if (saveContactBtn) {
  saveContactBtn.addEventListener("click", (event) => {
    event.preventDefault();

    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Tulshibaug;Sawai Masale;;;",
      "FN:Sawai Masale Tulshibaug",
      "ORG:Sawai Masale Tulshibaug",
      "TEL;TYPE=CELL,VOICE:+918799914640",
      "END:VCARD"
    ].join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const tempLink = document.createElement("a");
    tempLink.href = url;
    tempLink.download = "Sawai-Masale-Tulshibaug.vcf";
    document.body.appendChild(tempLink);
    tempLink.click();
    tempLink.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG
    && FIREBASE_CONFIG.apiKey
    && FIREBASE_CONFIG.projectId
    && typeof firebase !== "undefined"
  );
}

function setOwnerFormError(element, message) {
  if (!element) return;
  element.textContent = message || "";
  element.hidden = !message;
}

function applyCatalogUpdate(nextProducts) {
  rebuildCatalogIndexes(nextProducts);
  let cartPriceChanged = false;
  cart.forEach((item) => {
    const product = productById.get(item.productId);
    if (product) {
      const nextUnitPrice = getProductUnitPrice(product);
      if (item.unitPrice !== nextUnitPrice) {
        item.unitPrice = nextUnitPrice;
        cartPriceChanged = true;
      }
    }
  });
  if (cartPriceChanged) {
    saveCart();
  }
  updateFilterCounts();
  if (!reorderingSectionKey) {
    renderMenu();
  }
  renderCart();
}

function buildSlug(text, fallbackPrefix) {
  const ascii = String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return ascii || `${fallbackPrefix}-${Date.now()}`;
}

function syncOwnerSizeRemoveButtons() {
  if (!ownerSizesList) return;
  const rows = ownerSizesList.querySelectorAll(".owner-size-row");
  const disableRemove = rows.length <= 1;
  rows.forEach((row) => {
    const removeBtn = row.querySelector(".owner-size-remove-btn");
    if (removeBtn) removeBtn.disabled = disableRemove;
  });
}

function createWeightScaleIconSvg() {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "input-icon");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const ring = document.createElementNS(svgNS, "circle");
  ring.setAttribute("cx", "12");
  ring.setAttribute("cy", "5");
  ring.setAttribute("r", "2.5");
  const body = document.createElementNS(svgNS, "path");
  body.setAttribute("d", "M6.5 8h11l2 12a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2l2-12Z");
  svg.append(ring, body);
  return svg;
}

function appendOwnerSizeRow({ variantId = "", unit = "", price = null, available = true, sortOrder = null } = {}, { focus = false } = {}) {
  if (!ownerSizesList) return null;

  const row = makeElement("div", "owner-size-row");
  if (variantId) row.dataset.variantId = variantId;
  if (Number.isFinite(sortOrder)) row.dataset.sortOrder = String(sortOrder);

  const unitWrap = makeElement("div", "input-with-icon");
  const unitInput = makeElement("input", "owner-size-unit-input");
  unitInput.type = "text";
  unitInput.placeholder = "Size (e.g. 200gm, 1Kg)";
  unitInput.maxLength = 60;
  unitInput.required = true;
  unitInput.value = unit || "";
  unitInput.setAttribute("aria-label", "Packet size");
  unitWrap.append(createWeightScaleIconSvg(), unitInput);

  const priceWrap = makeElement("div", "input-with-icon");
  const rupeeIcon = makeElement("span", "input-icon input-icon--rupee", "₹");
  rupeeIcon.setAttribute("aria-hidden", "true");
  const priceInput = makeElement("input", "owner-size-price-input");
  priceInput.type = "number";
  priceInput.min = "1";
  priceInput.step = "1";
  priceInput.placeholder = "MRP (₹)";
  priceInput.value = price !== null && price !== undefined ? String(Math.round(Number(price))) : "";
  priceInput.setAttribute("aria-label", "Packet MRP rate in rupees");
  priceWrap.append(rupeeIcon, priceInput);

  const availLabel = makeElement("label", "owner-size-avail-label");
  const availCheckbox = makeElement("input", "owner-size-avail-input");
  availCheckbox.type = "checkbox";
  availCheckbox.checked = available !== false;
  availCheckbox.setAttribute("aria-label", "In stock for this packet size");
  availLabel.append(availCheckbox, makeElement("span", "", "In Stock"));

  const removeBtn = makeElement("button", "owner-size-remove-btn", "✕");
  removeBtn.type = "button";
  removeBtn.setAttribute("aria-label", "Remove packet size");

  row.append(unitWrap, priceWrap, availLabel, removeBtn);
  ownerSizesList.append(row);
  syncOwnerSizeRemoveButtons();

  if (focus) {
    unitInput.focus();
  }
  return unitInput;
}

function buildUniqueVariantId(baseId, unit, takenIds) {
  const unitSlug = buildSlug(unit, "pack");
  let candidate = `${baseId}-${unitSlug}`;
  if (!takenIds.has(candidate)) {
    takenIds.add(candidate);
    return candidate;
  }
  let suffix = 2;
  while (takenIds.has(`${candidate}-${suffix}`)) {
    suffix += 1;
  }
  candidate = `${candidate}-${suffix}`;
  takenIds.add(candidate);
  return candidate;
}

function compressImageToDataURL(file, maxSize = 420, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Please choose a valid image file."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not decode the selected image."));
      img.onload = () => {
        const longestSide = Math.max(img.width, img.height) || 1;
        const scale = Math.min(1, maxSize / longestSide);
        const targetWidth = Math.max(1, Math.round(img.width * scale));
        const targetHeight = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas image compression is unavailable."));
          return;
        }
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

function updateOwnerImagePreview(src) {
  if (!ownerImagePreview) return;
  const trimmed = String(src || "").trim();
  ownerImagePreview.onerror = () => {
    ownerImagePreview.onerror = null;
    ownerImagePreview.src = "assets/product-placeholder.svg";
  };
  ownerImagePreview.src = trimmed || "assets/sawai-logo.png";
}

function populateOwnerSubcategoryControls(brandKey, selectedSubcategory = "") {
  if (!ownerProdSubcategory) return;
  const resolvedKey = getBrandCategoryKey(brandKey);
  const subcats = brandSubcategories[resolvedKey] || [];
  const trimmedSelected = String(selectedSubcategory || "").trim();

  ownerProdSubcategory.replaceChildren();
  const noneOption = document.createElement("option");
  noneOption.value = "";
  noneOption.textContent = "None / General (Optional)";
  ownerProdSubcategory.append(noneOption);

  const optionNames = [...subcats];
  if (trimmedSelected && !optionNames.some((name) => name.toLowerCase() === trimmedSelected.toLowerCase())) {
    optionNames.push(trimmedSelected);
  }

  optionNames.forEach((subcatName) => {
    const option = document.createElement("option");
    option.value = subcatName;
    option.textContent = subcatName;
    ownerProdSubcategory.append(option);
  });

  ownerProdSubcategory.value = trimmedSelected && optionNames.includes(trimmedSelected) ? trimmedSelected : "";
}

async function addOwnerBrandSubcategory() {
  if (!ownerProdCategory || !ownerNewSubcatInput) return;
  const brandKey = getBrandCategoryKey(ownerProdCategory.value);
  const newName = ownerNewSubcatInput.value.trim();
  if (!newName) {
    ownerNewSubcatInput.focus();
    return;
  }

  const existingList = brandSubcategories[brandKey] || [];
  const duplicate = existingList.find((item) => item.toLowerCase() === newName.toLowerCase());
  if (duplicate) {
    ownerNewSubcatInput.value = "";
    populateOwnerSubcategoryControls(brandKey, duplicate);
    showStoreToast(`Sub-category "${duplicate}" selected ✓`);
    return;
  }

  const nextMap = {
    ...brandSubcategories,
    [brandKey]: [...existingList, newName]
  };
  try {
    await persistBrandSubcategories(nextMap);
    ownerNewSubcatInput.value = "";
    populateOwnerSubcategoryControls(brandKey, newName);
    renderSubcategoryFilters();
    showStoreToast(`Added "${newName}" under ${brandKey} ✓`);
  } catch (error) {
    console.error("Failed to save new sub-category.", error);
    setOwnerFormError(ownerProductError, error.message || "Could not save sub-category.");
  }
}

function openOwnerProductModal(mode, baseId = null, selectedVariantId = null) {
  if (!ownerProductModal || !ownerProductForm || !ownerSizesList) return;
  setOwnerFormError(ownerProductError, "");
  ownerSizesList.replaceChildren();
  if (ownerProductImageFile) ownerProductImageFile.value = "";
  if (ownerNewSubcatInput) ownerNewSubcatInput.value = "";

  let focusInput = null;
  if (mode === "edit" && baseId) {
    const matchingVariants = products.filter((item) => item.baseId === baseId);
    const primary = (selectedVariantId && productById.get(selectedVariantId)) || matchingVariants[0];
    if (!primary) return;

    editingProductState = { mode: "edit", baseId };
    if (ownerProductModalTitle) {
      ownerProductModalTitle.innerHTML = "Edit <em>Product</em>";
    }
    ownerProdName.value = primary.name || "";
    ownerProdEnglish.value = primary.englishName || "";
    const resolvedBrand = primary.brand || "Sawai";
    const modalBrandKey = PRIMARY_BRAND_FILTERS.has(resolvedBrand) ? resolvedBrand : "Other Brands";
    ownerProdCategory.value = modalBrandKey;
    populateOwnerSubcategoryControls(modalBrandKey, primary.subcategory || "");
    ownerProdImage.value = primary.image || "";
    updateOwnerImagePreview(primary.image || "assets/sawai-logo.png");
    ownerProdAvailable.checked = matchingVariants.some((variant) => variant.available !== false);

    matchingVariants.forEach((variant) => {
      appendOwnerSizeRow({
        variantId: variant.id,
        unit: variant.unit,
        price: variant.price,
        available: variant.available !== false,
        sortOrder: variant.sortOrder
      });
    });
  } else {
    editingProductState = { mode: "add", baseId: null };
    if (ownerProductModalTitle) {
      ownerProductModalTitle.innerHTML = "Add <em>Product</em>";
    }
    ownerProductForm.reset();
    ownerProdCategory.value = "Sawai";
    populateOwnerSubcategoryControls("Sawai", "");
    ownerProdImage.value = "";
    updateOwnerImagePreview("assets/sawai-logo.png");
    ownerProdAvailable.checked = true;
    focusInput = appendOwnerSizeRow();
  }

  ownerProductModal.showModal();
  if (focusInput) {
    focusInput.focus();
  }
}

function toggleOwnerSizesDrawer(baseId) {
  expandedOwnerSizesBaseId = expandedOwnerSizesBaseId === baseId ? null : baseId;
  menuGrid.querySelectorAll(".menu-product-row").forEach((row) => {
    const isTarget = row.dataset.baseId === expandedOwnerSizesBaseId;
    const drawer = row.querySelector(".owner-variant-drawer");
    const toggleBtn = row.querySelector('button[data-owner-action="toggle-sizes-drawer"]');
    if (drawer) {
      drawer.classList.toggle("is-expanded", isTarget);
      drawer.setAttribute("aria-hidden", String(!isTarget));
    }
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", String(isTarget));
    }
  });
}

async function toggleOwnerVariantAvailability(variantId, pillButton) {
  const variant = productById.get(variantId);
  if (!variant) return;

  expandedOwnerSizesBaseId = variant.baseId;
  const nextAvailable = variant.available === false;
  if (pillButton) pillButton.disabled = true;

  try {
    if (firestoreDb) {
      await firestoreDb
        .collection("products")
        .doc(variant.id)
        .set({ available: nextAvailable }, { merge: true });
    }

    const nextProducts = products.map((item) => (
      item.id === variant.id ? { ...item, available: nextAvailable } : item
    ));
    try {
      localStorage.setItem(LIVE_CATALOG_CACHE_KEY, JSON.stringify(nextProducts));
    } catch (cacheError) {
      console.warn("Could not cache per-size availability update.", cacheError);
    }

    applyCatalogUpdate(nextProducts);
    showStoreToast(nextAvailable ? `${variant.unit} marked In Stock ✓` : `${variant.unit} marked Out of Stock`);
  } catch (error) {
    console.error("Failed to toggle packet size availability.", error);
    showMenuStatus("Could not update packet size availability. Check Firestore permissions.");
  } finally {
    if (pillButton) pillButton.disabled = false;
  }
}

async function toggleOwnerProductAvailability(baseId, forcedNextAvailable = null, triggerButton = null) {
  const matching = products.filter((item) => item.baseId === baseId);
  if (matching.length === 0) return;

  expandedOwnerSizesBaseId = baseId;
  const currentlyUnavailable = matching.every((item) => item.available === false);
  const nextAvailable = typeof forcedNextAvailable === "boolean" ? forcedNextAvailable : currentlyUnavailable;
  if (triggerButton) triggerButton.disabled = true;
  try {
    if (firestoreDb) {
      const batch = firestoreDb.batch();
      matching.forEach((item) => {
        batch.set(
          firestoreDb.collection("products").doc(item.id),
          { available: nextAvailable },
          { merge: true }
        );
      });
      await batch.commit();
    }

    const matchingIds = new Set(matching.map((item) => item.id));
    const nextProducts = products.map((item) => (
      matchingIds.has(item.id) ? { ...item, available: nextAvailable } : item
    ));
    try {
      localStorage.setItem(LIVE_CATALOG_CACHE_KEY, JSON.stringify(nextProducts));
    } catch (cacheError) {
      console.warn("Could not cache availability update.", cacheError);
    }
    applyCatalogUpdate(nextProducts);
    showStoreToast(nextAvailable ? "All packet sizes marked In Stock ✓" : "All packet sizes marked Out of Stock");
  } catch (error) {
    console.error("Failed to toggle availability.", error);
    showMenuStatus("Could not update availability. Check Firestore permissions.");
  } finally {
    if (triggerButton) triggerButton.disabled = false;
  }
}

async function deleteOwnerProduct(baseId) {
  if (!firestoreDb) {
    showMenuStatus("Configure FIREBASE_CONFIG in app.js to delete products.");
    return;
  }
  if (!window.confirm("Permanently delete this product for all customers?")) return;

  const matching = products.filter((item) => item.baseId === baseId);
  if (matching.length === 0) return;

  try {
    const batch = firestoreDb.batch();
    matching.forEach((item) => {
      batch.delete(firestoreDb.collection("products").doc(item.id));
    });
    await batch.commit();
  } catch (error) {
    console.error("Failed to delete product.", error);
    showMenuStatus("Could not delete product. Check Firestore permissions.");
  }
}

async function seedInitialCatalogToFirestore() {
  if (!firestoreDb) return;
  try {
    const items = window.SAWAI_PRODUCTS || [];
    const uniqueGroupCount = new Set(items.map((item) => item.baseId)).size;
    const variantCount = items.length;
    const collectionRef = firestoreDb.collection("products");
    const existingSnapshot = await collectionRef.get();
    if (!existingSnapshot.empty && !window.confirm(`Sync the ${uniqueGroupCount}-product (${variantCount} MRP item) catalog to Firestore? Any outdated items not in the new MRP catalog will be removed.`)) {
      return;
    }

    const targetIds = new Set(items.map((item) => item.id));
    const operations = [];

    existingSnapshot.forEach((doc) => {
      if (!targetIds.has(doc.id)) {
        operations.push({ type: "delete", ref: doc.ref });
      }
    });

    items.forEach((item, index) => {
      operations.push({
        type: "set",
        ref: collectionRef.doc(item.id),
        data: { ...item, sortOrder: index }
      });
    });

    const chunkSize = 400;
    for (let i = 0; i < operations.length; i += chunkSize) {
      const batch = firestoreDb.batch();
      operations.slice(i, i + chunkSize).forEach((op) => {
        if (op.type === "delete") {
          batch.delete(op.ref);
        } else {
          batch.set(op.ref, op.data);
        }
      });
      await batch.commit();
    }

    const syncedProducts = items
      .map((item, index) => normalizeCatalogProduct({ ...item, sortOrder: index }, item.id))
      .filter(Boolean);
    try {
      localStorage.setItem(LIVE_CATALOG_CACHE_KEY, JSON.stringify(syncedProducts));
    } catch (cacheError) {
      console.warn("Could not cache synced catalog.", cacheError);
    }
    applyCatalogUpdate(syncedProducts);
    showStoreToast(`✅ ${uniqueGroupCount} products (${variantCount} MRP items) synced live!`);
    showMenuStatus(`✅ ${uniqueGroupCount} products (${variantCount} MRP items) synced live!`);
  } catch (error) {
    console.error("Failed to sync catalog to Firestore.", error);
    showMenuStatus("Failed to sync catalog to Firestore. Check Firestore rules.");
  }
}

function formatTime12Hour(time24) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(String(time24 || "").trim());
  if (!match) return String(time24 || "").trim();
  const hours = Number(match[1]);
  const minutes = match[2];
  if (!Number.isInteger(hours) || hours < 0 || hours > 23) return String(time24 || "").trim();
  const period = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${hour12}:${minutes} ${period}`;
}

function normalizeShopHours(raw) {
  if (!raw || typeof raw !== "object") {
    return { ...DEFAULT_SHOP_HOURS };
  }
  return {
    openTime: String(raw.openTime || DEFAULT_SHOP_HOURS.openTime).trim() || DEFAULT_SHOP_HOURS.openTime,
    closeTime: String(raw.closeTime || DEFAULT_SHOP_HOURS.closeTime).trim() || DEFAULT_SHOP_HOURS.closeTime,
    note: raw.note !== undefined ? String(raw.note).trim() : DEFAULT_SHOP_HOURS.note,
    closedToday: Boolean(raw.closedToday)
  };
}

function loadInitialShopHours() {
  try {
    const raw = localStorage.getItem(SHOP_HOURS_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.cacheVersion === SHOP_HOURS_CACHE_VERSION) {
        return normalizeShopHours(parsed);
      }
      localStorage.removeItem(SHOP_HOURS_CACHE_KEY);
    }
  } catch (error) {
    console.warn("Could not read cached shop hours.", error);
  }
  return { ...DEFAULT_SHOP_HOURS };
}

function formatShopHoursDisplay(info) {
  const openLabel = formatTime12Hour(info.openTime);
  const closeLabel = formatTime12Hour(info.closeTime);
  const rangeText = `${openLabel} – ${closeLabel}`;
  const noteSuffix = info.note ? ` (${info.note})` : "";
  if (info.closedToday) {
    return `⚠️ Today Closed / आज दुकान बंद आहे · Regular: ${rangeText}${noteSuffix}`;
  }
  return `${rangeText}${noteSuffix}`;
}

function applyShopHoursUpdate(info) {
  currentShopHours = normalizeShopHours(info);
  const displayText = formatShopHoursDisplay(currentShopHours);
  const targets = document.querySelectorAll(".shop-hours-live-text");
  if (targets.length > 0) {
    targets.forEach((node) => {
      node.textContent = displayText;
    });
  } else if (shopHoursText) {
    shopHoursText.textContent = displayText;
  }
  if (contactShopHours) {
    contactShopHours.classList.toggle("is-closed-today", currentShopHours.closedToday);
  }
}

function openOwnerHoursModal() {
  if (!ownerHoursModal || !ownerHoursForm) return;
  setOwnerFormError(ownerHoursError, "");
  if (ownerOpenTimeInput) ownerOpenTimeInput.value = currentShopHours.openTime || DEFAULT_SHOP_HOURS.openTime;
  if (ownerCloseTimeInput) ownerCloseTimeInput.value = currentShopHours.closeTime || DEFAULT_SHOP_HOURS.closeTime;
  if (ownerShopNoteInput) ownerShopNoteInput.value = currentShopHours.note || "";
  if (ownerShopClosedToday) ownerShopClosedToday.checked = Boolean(currentShopHours.closedToday);
  ownerHoursModal.showModal();
}

function loadInitialShopNote() {
  try {
    const cached = localStorage.getItem(SHOP_NOTE_CACHE_KEY);
    if (cached !== null) {
      return cached;
    }
  } catch (error) {
    console.warn("Could not read cached shop note.", error);
  }
  return DEFAULT_SHOP_NOTE;
}

function applyShopNoteUpdate(noteText) {
  currentShopNote = typeof noteText === "string" ? noteText.trim() : DEFAULT_SHOP_NOTE;
  const hasNote = currentShopNote.length > 0;
  if (shopNotesCard) {
    shopNotesCard.hidden = !hasNote && !isOwnerMode;
  }
  if (shopNotesText) {
    if (hasNote) {
      shopNotesText.textContent = currentShopNote;
      shopNotesText.classList.remove("is-empty");
    } else if (isOwnerMode) {
      shopNotesText.textContent = "No shop note active. Click ✏️ Edit Note to post an update for customers.";
      shopNotesText.classList.add("is-empty");
    } else {
      shopNotesText.textContent = "";
      shopNotesText.classList.remove("is-empty");
    }
  }
}

function openOwnerNoteModal() {
  if (!ownerNoteModal || !ownerNoteForm) return;
  setOwnerFormError(ownerNoteError, "");
  if (ownerNoteTextarea) {
    ownerNoteTextarea.value = currentShopNote || "";
  }
  ownerNoteModal.showModal();
  if (ownerNoteTextarea) {
    ownerNoteTextarea.focus();
  }
}

async function saveShopNoteToFirestore(noteText) {
  if (!firestoreDb) {
    setOwnerFormError(ownerNoteError, "Configure FIREBASE_CONFIG in app.js to save shop notes.");
    return;
  }
  const trimmedText = String(noteText || "").trim();
  try {
    await firestoreDb.collection("settings").doc("shopInfo").set(
      {
        shopNote: trimmedText,
        noteUpdatedAt: Date.now()
      },
      { merge: true }
    );
    try {
      localStorage.setItem(SHOP_NOTE_CACHE_KEY, trimmedText);
    } catch (cacheError) {
      console.warn("Could not cache shop note.", cacheError);
    }
    applyShopNoteUpdate(trimmedText);
    if (ownerNoteModal) ownerNoteModal.close();
  } catch (error) {
    console.error("Failed to save shop note.", error);
    setOwnerFormError(ownerNoteError, error.message || "Could not save shop note to Firestore.");
  }
}

function openOwnerAuthModal() {
  setOwnerFormError(ownerAuthError, "");
  if (ownerAuthModal) ownerAuthModal.showModal();
}

function handleOwnerTrigger() {
  if (isOwnerMode) {
    document.getElementById("owner-toolbar")?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    openOwnerAuthModal();
  }
}

function checkOwnerHashTrigger() {
  if (window.location.hash === "#owner") {
    handleOwnerTrigger();
  }
}

function getISTDateKey(offsetDays = 0) {
  const target = new Date(Date.now() + offsetDays * 86400000);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(target);
  const map = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

function trackDailyVisit() {
  if (!firestoreDb || isOwnerMode || typeof firebase === "undefined") return;
  const todayKey = getISTDateKey(0);
  const storageKey = `sawai_visit_logged_${todayKey}`;
  try {
    if (sessionStorage.getItem(storageKey)) return;
    sessionStorage.setItem(storageKey, "1");
  } catch (error) {
    return;
  }

  firestoreDb.collection("analytics_daily").doc(todayKey).set(
    {
      date: todayKey,
      visits: firebase.firestore.FieldValue.increment(1)
    },
    { merge: true }
  ).catch((error) => {
    console.warn("Visit tracking skipped.", error);
  });
}

function logWhatsAppOrder(order) {
  if (!order) return;
  const savedPhone = typeof resolveCrmOrderPhone === "function"
    ? resolveCrmOrderPhone({
      phone: order.phone,
      customerPhone: order.customerPhone,
      address: order.deliveryAddress,
      notes: order.deliveryNotes,
      itemsSummary: order.crmItemsSummary || order.shortItemSummary
    })
    : String(order.phone || order.customerPhone || "").replace(/\D/g, "").slice(-10);
  const enrichedOrder = {
    ...order,
    phone: savedPhone || order.phone || order.customerPhone || "",
    customerPhone: savedPhone || order.customerPhone || order.phone || ""
  };
  if (typeof addStorefrontOrderToCrm === "function") {
    addStorefrontOrderToCrm(enrichedOrder);
  }
  if (!firestoreDb || typeof firebase === "undefined") return;
  const todayKey = getISTDateKey(0);
  const orderAmount = Number(enrichedOrder.orderTotal) || 0;

  firestoreDb.collection("analytics_daily").doc(todayKey).set(
    {
      date: todayKey,
      orders: firebase.firestore.FieldValue.increment(1),
      revenue: firebase.firestore.FieldValue.increment(orderAmount)
    },
    { merge: true }
  ).catch((error) => {
    console.warn("Order analytics increment skipped.", error);
  });

  firestoreDb.collection("orders_log").add({
    date: todayKey,
    createdAt: Date.now(),
    crmOrderId: enrichedOrder.crmOrderId || "",
    customerName: enrichedOrder.customerName || "Customer",
    phone: enrichedOrder.phone || "",
    customerPhone: enrichedOrder.customerPhone || "",
    address: enrichedOrder.deliveryAddress || "",
    notes: enrichedOrder.deliveryNotes || "",
    itemCount: Number(enrichedOrder.totalPackets) || 0,
    totalAmount: orderAmount,
    items: Array.isArray(enrichedOrder.items) ? enrichedOrder.items : [],
    fullItemsText: enrichedOrder.crmItemsSummary || "",
    summary: enrichedOrder.crmItemsSummary || enrichedOrder.shortItemSummary || "",
    confirmed: false,
    confirmedAt: null,
    packed: false,
    packedAt: null,
    dispatched: false,
    dispatchedAt: null,
    stages: {
      confirmed: false,
      confirmedAt: null,
      packed: false,
      packedAt: null,
      dispatched: false,
      dispatchedAt: null
    },
    packedItemChecks: []
  }).then((docRef) => {
    if (docRef && docRef.id && enrichedOrder.crmOrderId) {
      const target = crmOrdersList.find((item) => item.id === enrichedOrder.crmOrderId);
      if (target) {
        target.firestoreDocId = docRef.id;
        target.sourceLogId = docRef.id;
        persistCrmOrdersLocal();
      }
    }
  }).catch((error) => {
    console.warn("Order log write skipped.", error);
  });
}

const REPORT_WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const REPORT_MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function getLatestCompletedWeekRange(referenceDate = new Date()) {
  const today = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
  const currentWeekSunday = new Date(today);
  currentWeekSunday.setDate(today.getDate() - today.getDay()); // Sun = 0

  const weekStart = new Date(currentWeekSunday);
  weekStart.setDate(currentWeekSunday.getDate() - 7); // Previous Sunday (e.g., 20/12/26)

  const weekEnd = new Date(currentWeekSunday);
  weekEnd.setDate(currentWeekSunday.getDate() - 1);   // Previous Saturday (e.g., 26/12/26)

  return { weekStart, weekEnd };
}

function formatReportDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatReportDisplayDate(dateOrKey) {
  if (dateOrKey instanceof Date) {
    const d = String(dateOrKey.getDate()).padStart(2, "0");
    const m = String(dateOrKey.getMonth() + 1).padStart(2, "0");
    const y = String(dateOrKey.getFullYear()).slice(-2);
    return `${d}/${m}/${y}`;
  }
  const clean = String(dateOrKey || "").trim();
  const match = clean.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (match) {
    return `${match[3]}/${match[2]}/${match[1].slice(-2)}`;
  }
  return clean;
}

function getISTWeekdayIndexFromDateKey(dateKey) {
  const clean = String(dateKey || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(clean)) return 0;
  const dt = new Date(`${clean}T12:00:00Z`);
  if (Number.isNaN(dt.getTime())) return 0;
  return dt.getUTCDay(); // 0 = Sun ... 6 = Sat
}

function renderReportWeeklyBarChart(weekRows, weekRange = getLatestCompletedWeekRange()) {
  if (!reportChartContainer) return;
  const { weekStart, weekEnd } = weekRange;
  const slots = REPORT_WEEKDAY_LABELS.map((label, idx) => {
    const slotDate = new Date(weekStart);
    slotDate.setDate(weekStart.getDate() + idx);
    const dateKey = formatReportDateKey(slotDate);
    return {
      label,
      date: dateKey,
      displayDate: formatReportDisplayDate(slotDate),
      visits: 0
    };
  });

  const rowsByDate = new Map();
  weekRows.forEach((row) => {
    if (row && row.date) {
      rowsByDate.set(String(row.date), (rowsByDate.get(String(row.date)) || 0) + (Number(row.visits) || 0));
    }
  });

  slots.forEach((slot) => {
    if (rowsByDate.has(slot.date)) {
      slot.visits = rowsByDate.get(slot.date);
    }
  });

  const maxVisits = Math.max(...slots.map((s) => s.visits), 0);
  let peakIndex = -1;
  if (maxVisits > 0) {
    peakIndex = slots.findIndex((s) => s.visits === maxVisits);
  }

  if (reportChartTitle) {
    reportChartTitle.textContent = `Weekly Visitors (${formatReportDisplayDate(weekStart)} – ${formatReportDisplayDate(weekEnd)})`;
  }
  if (reportChartTooltip) {
    if (peakIndex >= 0) {
      const peak = slots[peakIndex];
      reportChartTooltip.textContent = `${peak.label} · ${peak.displayDate}: ${peak.visits} ${peak.visits === 1 ? "visitor" : "visitors"}`;
    } else {
      reportChartTooltip.textContent = "Tap a bar for daily count";
    }
  }

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "report-chart-svg");
  svg.setAttribute("viewBox", "0 0 360 185");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Weekly website visitors bar chart from Sunday to Saturday");

  const padLeft = 10;
  const plotWidth = 340;
  const baseTop = 26;
  const baselineY = 148;
  const maxBarH = baselineY - baseTop;

  [baseTop, Math.round(baseTop + maxBarH / 3), Math.round(baseTop + (maxBarH * 2) / 3)].forEach((gy) => {
    const grid = document.createElementNS(svgNS, "line");
    grid.setAttribute("class", "report-chart-gridline");
    grid.setAttribute("x1", String(padLeft));
    grid.setAttribute("y1", String(gy));
    grid.setAttribute("x2", String(padLeft + plotWidth));
    grid.setAttribute("y2", String(gy));
    svg.append(grid);
  });

  const baseLine = document.createElementNS(svgNS, "line");
  baseLine.setAttribute("class", "report-chart-baseline");
  baseLine.setAttribute("x1", String(padLeft));
  baseLine.setAttribute("y1", String(baselineY));
  baseLine.setAttribute("x2", String(padLeft + plotWidth));
  baseLine.setAttribute("y2", String(baselineY));
  svg.append(baseLine);

  const slotW = plotWidth / slots.length;
  const barW = 26;
  const labelEls = [];

  slots.forEach((slot, idx) => {
    const cx = padLeft + slotW * idx + slotW / 2;
    const x = cx - barW / 2;

    if (slot.visits > 0 && maxVisits > 0) {
      const h = Math.max(10, Math.round((slot.visits / maxVisits) * (maxBarH - 12)));
      const y = baselineY - h;
      const r = Math.min(6, h / 2);
      const barPath = document.createElementNS(svgNS, "path");
      barPath.setAttribute("class", "report-bar-shape");
      barPath.style.animationDelay = `${idx * 35}ms`;
      barPath.setAttribute(
        "d",
        `M ${x},${baselineY} L ${x},${y + r} Q ${x},${y} ${x + r},${y} L ${x + barW - r},${y} Q ${x + barW},${y} ${x + barW},${y + r} L ${x + barW},${baselineY} Z`
      );
      barPath.setAttribute("fill", idx === peakIndex ? "#b8841e" : "#d4a23a");
      svg.append(barPath);

      const valText = document.createElementNS(svgNS, "text");
      valText.setAttribute("class", "report-chart-val-label");
      valText.setAttribute("x", String(cx));
      valText.setAttribute("y", String(Math.max(14, y - 6)));
      valText.setAttribute("text-anchor", "middle");
      valText.textContent = String(slot.visits);
      svg.append(valText);
    } else {
      const stub = document.createElementNS(svgNS, "rect");
      stub.setAttribute("x", String(x));
      stub.setAttribute("y", String(baselineY - 3));
      stub.setAttribute("width", String(barW));
      stub.setAttribute("height", "3");
      stub.setAttribute("rx", "1.5");
      stub.setAttribute("fill", "rgba(212, 162, 58, 0.35)");
      svg.append(stub);
    }

    const axisLabel = document.createElementNS(svgNS, "text");
    axisLabel.setAttribute("class", `report-chart-axis-label${idx === peakIndex ? " is-active" : ""}`);
    axisLabel.setAttribute("x", String(cx));
    axisLabel.setAttribute("y", "169");
    axisLabel.setAttribute("text-anchor", "middle");
    axisLabel.textContent = slot.label;
    svg.append(axisLabel);
    labelEls.push(axisLabel);

    const hitRect = document.createElementNS(svgNS, "rect");
    hitRect.setAttribute("class", "report-bar-hit");
    hitRect.setAttribute("x", String(padLeft + slotW * idx));
    hitRect.setAttribute("y", "10");
    hitRect.setAttribute("width", String(slotW));
    hitRect.setAttribute("height", "168");
    const showTip = () => {
      labelEls.forEach((el, i) => el.classList.toggle("is-active", i === idx));
      if (reportChartTooltip) {
        reportChartTooltip.textContent = `${slot.label} · ${slot.displayDate}: ${slot.visits} ${slot.visits === 1 ? "visitor" : "visitors"}`;
      }
    };
    hitRect.addEventListener("mouseenter", showTip);
    hitRect.addEventListener("click", showTip);
    svg.append(hitRect);
  });

  reportChartContainer.replaceChildren(svg);
}

function renderReportMonthlyLineChart(yearRows, yearStr) {
  if (!reportChartContainer) return;
  const monthBuckets = REPORT_MONTH_LABELS.map((label) => ({ label, visits: 0 }));

  yearRows.forEach((row) => {
    const cleanDate = String(row.date || "");
    if (!cleanDate.startsWith(`${yearStr}-`)) return;
    const monthNum = parseInt(cleanDate.slice(5, 7), 10);
    if (monthNum >= 1 && monthNum <= 12) {
      monthBuckets[monthNum - 1].visits += Number(row.visits) || 0;
    }
  });

  const maxVisits = Math.max(...monthBuckets.map((m) => m.visits), 0);
  const currentMonthIdx = Math.min(11, Math.max(0, parseInt(getISTDateKey(0).slice(5, 7), 10) - 1));
  let peakIndex = -1;
  if (maxVisits > 0) {
    peakIndex = monthBuckets.findIndex((m) => m.visits === maxVisits);
  }
  const initialFocusIdx = peakIndex >= 0 ? peakIndex : currentMonthIdx;

  if (reportChartTitle) {
    reportChartTitle.textContent = `${yearStr} Monthly Visitors (Jan – Dec)`;
  }
  if (reportChartTooltip) {
    const focus = monthBuckets[initialFocusIdx];
    reportChartTooltip.textContent = `${focus.label} ${yearStr}: ${focus.visits} ${focus.visits === 1 ? "visitor" : "visitors"}`;
  }

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "report-chart-svg");
  svg.setAttribute("viewBox", "0 0 360 185");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Monthly website visitors line chart from January to December");

  const defs = document.createElementNS(svgNS, "defs");
  const grad = document.createElementNS(svgNS, "linearGradient");
  grad.setAttribute("id", "reportMonthlyAreaGrad");
  grad.setAttribute("x1", "0");
  grad.setAttribute("y1", "0");
  grad.setAttribute("x2", "0");
  grad.setAttribute("y2", "1");
  const stop1 = document.createElementNS(svgNS, "stop");
  stop1.setAttribute("offset", "0%");
  stop1.setAttribute("stop-color", "#d4a23a");
  stop1.setAttribute("stop-opacity", "0.24");
  const stop2 = document.createElementNS(svgNS, "stop");
  stop2.setAttribute("offset", "100%");
  stop2.setAttribute("stop-color", "#d4a23a");
  stop2.setAttribute("stop-opacity", "0");
  grad.append(stop1, stop2);
  defs.append(grad);
  svg.append(defs);

  const padLeft = 18;
  const padRight = 342;
  const plotW = padRight - padLeft;
  const baseTop = 24;
  const baselineY = 148;
  const maxLineH = baselineY - baseTop - 8;

  [baseTop, Math.round(baseTop + (baselineY - baseTop) / 3), Math.round(baseTop + ((baselineY - baseTop) * 2) / 3)].forEach((gy) => {
    const grid = document.createElementNS(svgNS, "line");
    grid.setAttribute("class", "report-chart-gridline");
    grid.setAttribute("x1", String(padLeft - 4));
    grid.setAttribute("y1", String(gy));
    grid.setAttribute("x2", String(padRight + 4));
    grid.setAttribute("y2", String(gy));
    svg.append(grid);
  });

  const baseLine = document.createElementNS(svgNS, "line");
  baseLine.setAttribute("class", "report-chart-baseline");
  baseLine.setAttribute("x1", String(padLeft - 4));
  baseLine.setAttribute("y1", String(baselineY));
  baseLine.setAttribute("x2", String(padRight + 4));
  baseLine.setAttribute("y2", String(baselineY));
  svg.append(baseLine);

  const stepX = plotW / (monthBuckets.length - 1);
  const points = monthBuckets.map((bucket, idx) => {
    const x = +(padLeft + stepX * idx).toFixed(1);
    const y = maxVisits > 0
      ? +(baselineY - (bucket.visits / maxVisits) * maxLineH).toFixed(1)
      : baselineY;
    return { x, y, ...bucket, idx };
  });

  const lineD = points.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x},${pt.y}`).join(" ");
  const areaD = `${lineD} L ${points[points.length - 1].x},${baselineY} L ${points[0].x},${baselineY} Z`;

  const areaPath = document.createElementNS(svgNS, "path");
  areaPath.setAttribute("class", "report-line-area");
  areaPath.setAttribute("d", areaD);
  areaPath.setAttribute("fill", "url(#reportMonthlyAreaGrad)");
  svg.append(areaPath);

  let totalPathLen = 0;
  for (let i = 1; i < points.length; i += 1) {
    totalPathLen += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  const dashLen = Math.max(400, Math.ceil(totalPathLen) + 8);

  const linePath = document.createElementNS(svgNS, "path");
  linePath.setAttribute("class", "report-line-path");
  linePath.setAttribute("d", lineD);
  linePath.style.strokeDasharray = String(dashLen);
  linePath.style.strokeDashoffset = String(dashLen);
  svg.append(linePath);

  const dotEls = [];
  const labelEls = [];

  points.forEach((pt) => {
    const dot = document.createElementNS(svgNS, "circle");
    dot.setAttribute("class", `report-line-dot${pt.idx === initialFocusIdx ? " is-active" : ""}`);
    dot.setAttribute("cx", String(pt.x));
    dot.setAttribute("cy", String(pt.y));
    dot.setAttribute("r", pt.idx === initialFocusIdx ? "5" : "3.8");
    svg.append(dot);
    dotEls.push(dot);

    const label = document.createElementNS(svgNS, "text");
    label.setAttribute("class", `report-chart-axis-label report-chart-axis-label--month${pt.idx === initialFocusIdx ? " is-active" : ""}`);
    label.setAttribute("x", String(pt.x));
    label.setAttribute("y", "169");
    label.setAttribute("text-anchor", "middle");
    label.textContent = pt.label;
    svg.append(label);
    labelEls.push(label);

    const hit = document.createElementNS(svgNS, "circle");
    hit.setAttribute("class", "report-dot-hit");
    hit.setAttribute("cx", String(pt.x));
    hit.setAttribute("cy", String(pt.y));
    hit.setAttribute("r", "13");
    const activateMonth = () => {
      dotEls.forEach((d, i) => {
        d.classList.toggle("is-active", i === pt.idx);
        d.setAttribute("r", i === pt.idx ? "5" : "3.8");
      });
      labelEls.forEach((l, i) => l.classList.toggle("is-active", i === pt.idx));
      if (reportChartTooltip) {
        reportChartTooltip.textContent = `${pt.label} ${yearStr}: ${pt.visits} ${pt.visits === 1 ? "visitor" : "visitors"}`;
      }
    };
    hit.addEventListener("mouseenter", activateMonth);
    hit.addEventListener("click", activateMonth);
    svg.append(hit);
  });

  reportChartContainer.replaceChildren(svg);
}

async function loadOwnerStoreReport(rangeDays = currentReportRange) {
  currentReportRange = rangeDays === 30 ? 30 : 7;
  const isMonthlyMode = currentReportRange === 30;
  if (reportSegmentedToggle) {
    reportSegmentedToggle.classList.toggle("is-monthly", isMonthlyMode);
  }
  reportTabButtons.forEach((btn) => {
    const isActive = Number(btn.dataset.range) === currentReportRange;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
    btn.setAttribute("aria-pressed", String(isActive));
  });

  const weeklyRange = getLatestCompletedWeekRange();
  const weekStartKey = formatReportDateKey(weeklyRange.weekStart);
  const weekEndKey = formatReportDateKey(weeklyRange.weekEnd);

  if (!firestoreDb) {
    if (reportStatusMsg) {
      reportStatusMsg.textContent = "Configure FIREBASE_CONFIG to view live Firestore analytics.";
      reportStatusMsg.hidden = false;
    }
    if (isMonthlyMode) {
      renderReportMonthlyLineChart([], getISTDateKey(0).slice(0, 4));
    } else {
      const emptyWeek = REPORT_WEEKDAY_LABELS.map((dayLabel, idx) => {
        const dt = new Date(weeklyRange.weekStart);
        dt.setDate(weeklyRange.weekStart.getDate() + idx);
        return {
          date: formatReportDateKey(dt),
          displayDate: formatReportDisplayDate(dt),
          dayLabel,
          visits: 0,
          orders: 0,
          revenue: 0
        };
      });
      currentReportRows = emptyWeek;
      renderReportWeeklyBarChart(emptyWeek, weeklyRange);
    }
    return;
  }

  if (reportStatusMsg) {
    reportStatusMsg.textContent = "Loading report data...";
    reportStatusMsg.hidden = false;
  }

  const todayKey = getISTDateKey(0);
  const currentYear = todayKey.slice(0, 4);
  const startDateKey = isMonthlyMode ? `${currentYear}-01-01` : weekStartKey;
  const endDateKey = isMonthlyMode ? todayKey : weekEndKey;

  try {
    const dailySnap = await firestoreDb
      .collection("analytics_daily")
      .where("date", ">=", startDateKey)
      .where("date", "<=", endDateKey)
      .get();

    const dailyByDate = new Map();
    dailySnap.docs.forEach((doc) => {
      const data = doc.data() || {};
      const key = String(data.date || doc.id);
      if (key < startDateKey || key > endDateKey) return;
      dailyByDate.set(key, {
        date: key,
        visits: Number(data.visits) || 0,
        orders: Number(data.orders) || 0,
        revenue: Number(data.revenue) || 0
      });
    });

    let rows = [];
    if (isMonthlyMode) {
      const daysLimit = 366;
      for (let offset = 0; offset < daysLimit; offset += 1) {
        const dateKey = getISTDateKey(-offset);
        if (dateKey < startDateKey) break;
        const entry = dailyByDate.get(dateKey) || { date: dateKey, visits: 0, orders: 0, revenue: 0 };
        rows.push(entry);
      }
      // Include any extra docs inside current year not captured above
      dailyByDate.forEach((entry, dateKey) => {
        if (dateKey >= startDateKey && dateKey <= endDateKey && !rows.some((r) => r.date === dateKey)) {
          rows.push(entry);
        }
      });
      rows.sort((a, b) => b.date.localeCompare(a.date));
    } else {
      for (let idx = 0; idx < 7; idx += 1) {
        const dt = new Date(weeklyRange.weekStart);
        dt.setDate(weeklyRange.weekStart.getDate() + idx);
        const dateKey = formatReportDateKey(dt);
        const entry = dailyByDate.get(dateKey) || { date: dateKey, visits: 0, orders: 0, revenue: 0 };
        rows.push({
          ...entry,
          dayLabel: REPORT_WEEKDAY_LABELS[idx],
          displayDate: formatReportDisplayDate(dt)
        });
      }
    }
    currentReportRows = rows;

    const totals = rows.reduce((acc, row) => ({
      visits: acc.visits + row.visits,
      orders: acc.orders + row.orders,
      revenue: acc.revenue + row.revenue
    }), { visits: 0, orders: 0, revenue: 0 });

    const conversion = totals.visits > 0
      ? `${((totals.orders / totals.visits) * 100).toFixed(1)}%`
      : "0%";

    if (reportTotalVisits) reportTotalVisits.textContent = String(totals.visits);
    if (reportTotalOrders) reportTotalOrders.textContent = String(totals.orders);
    if (reportConversionRate) reportConversionRate.textContent = conversion;
    if (reportTotalRevenue) reportTotalRevenue.textContent = `₹${totals.revenue}`;

    if (isMonthlyMode) {
      renderReportMonthlyLineChart(rows, currentYear);
    } else {
      renderReportWeeklyBarChart(rows, weeklyRange);
    }

    if (reportStatusMsg) reportStatusMsg.hidden = true;
  } catch (error) {
    console.error("Failed to load store report.", error);
    if (reportStatusMsg) {
      reportStatusMsg.textContent = error.message || "Could not load report. Check Firestore rules.";
      reportStatusMsg.hidden = false;
    }
  }
}

function downloadStoreReportCsv() {
  const rows = currentReportRows.length > 0 ? currentReportRows : [];
  const header = ["Date", "Visitors", "Orders", "Amount (INR)"];
  const csvLines = [
    header.join(","),
    ...rows.map((row) => [
      `"${String(row.date).replace(/"/g, '""')}"`,
      row.visits,
      row.orders,
      row.revenue
    ].join(","))
  ];
  const csvContent = `\uFEFF${csvLines.join("\r\n")}`;
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = currentReportRange === 30
    ? "sawai-masale-monthly-report.csv"
    : "sawai-masale-weekly-report.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function openOwnerReportModal() {
  if (!ownerReportModal) return;
  ownerReportModal.showModal();
  loadOwnerStoreReport(currentReportRange);
}

function initFirebaseStorefront() {
  applyShopHoursUpdate(loadInitialShopHours());
  applyShopNoteUpdate(loadInitialShopNote());

  let logoTapCount = 0;
  let logoTapTimer = null;
  const brandLogo = document.getElementById("sawai-brand-logo");
  if (brandLogo) {
    brandLogo.addEventListener("click", (event) => {
      event.preventDefault();
      logoTapCount += 1;
      clearTimeout(logoTapTimer);

      if (logoTapCount >= 3) {
        logoTapCount = 0;
        handleOwnerTrigger();
        return;
      }

      logoTapTimer = setTimeout(() => {
        logoTapCount = 0;
      }, 1200);
    });
  }

  checkOwnerHashTrigger();
  window.addEventListener("hashchange", checkOwnerHashTrigger);

  if (ownerAuthForm) {
    ownerAuthForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      setOwnerFormError(ownerAuthError, "");

      if (!isFirebaseConfigured() || !firebaseAuth) {
        setOwnerFormError(
          ownerAuthError,
          "Firebase is not configured yet. Paste your FIREBASE_CONFIG credentials in app.js first."
        );
        return;
      }

      const email = ownerEmailInput.value.trim();
      const password = ownerPasswordInput.value;
      try {
        await firebaseAuth.signInWithEmailAndPassword(email, password);
        ownerAuthForm.reset();
        ownerAuthModal.close();
      } catch (error) {
        setOwnerFormError(ownerAuthError, error.message || "Invalid Owner ID or Password.");
      }
    });
  }

  if (ownerLogoutBtn) {
    ownerLogoutBtn.addEventListener("click", async () => {
      if (firebaseAuth) {
        await firebaseAuth.signOut();
      }
    });
  }

  if (ownerAddProductBtn) {
    ownerAddProductBtn.addEventListener("click", () => openOwnerProductModal("add"));
  }

  if (ownerEditHoursBtn) {
    ownerEditHoursBtn.addEventListener("click", openOwnerHoursModal);
  }

  document.querySelectorAll(".hours-clock-btn[data-time-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.timeTarget);
      if (!target) return;
      target.focus();
      if (typeof target.showPicker === "function") {
        try {
          target.showPicker();
        } catch (error) {
          // Fallback to native focus
        }
      }
    });
  });

  if (contactEditHoursBtn) {
    contactEditHoursBtn.addEventListener("click", openOwnerHoursModal);
  }

  [ownerEditNoteBtn, ownerEditNoteInlineBtn].forEach((btn) => {
    if (btn) btn.addEventListener("click", openOwnerNoteModal);
  });

  if (ownerNoteForm) {
    ownerNoteForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      setOwnerFormError(ownerNoteError, "");
      await saveShopNoteToFirestore(ownerNoteTextarea ? ownerNoteTextarea.value : "");
    });
  }

  if (ownerNoteClearBtn) {
    ownerNoteClearBtn.addEventListener("click", async () => {
      setOwnerFormError(ownerNoteError, "");
      await saveShopNoteToFirestore("");
    });
  }

  if (ownerReportBtn) {
    ownerReportBtn.addEventListener("click", openOwnerReportModal);
  }

  reportTabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const range = Number(btn.dataset.range) === 30 ? 30 : 7;
      loadOwnerStoreReport(range);
    });
  });

  if (downloadReportCsvBtn) {
    downloadReportCsvBtn.addEventListener("click", downloadStoreReportCsv);
  }

  if (ownerHoursForm) {
    ownerHoursForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      setOwnerFormError(ownerHoursError, "");

      if (!firestoreDb) {
        setOwnerFormError(ownerHoursError, "Configure FIREBASE_CONFIG in app.js to save shop timing.");
        return;
      }

      const openTime = ownerOpenTimeInput ? ownerOpenTimeInput.value.trim() : "";
      const closeTime = ownerCloseTimeInput ? ownerCloseTimeInput.value.trim() : "";
      const note = ownerShopNoteInput ? ownerShopNoteInput.value.trim() : "";
      const closedToday = ownerShopClosedToday ? ownerShopClosedToday.checked : false;

      if (!openTime || !closeTime) {
        setOwnerFormError(ownerHoursError, "Opening Time and Closing Time are required.");
        return;
      }

      const payload = {
        openTime,
        closeTime,
        note,
        closedToday,
        updatedAt: Date.now()
      };

      try {
        await firestoreDb.collection("settings").doc("shopInfo").set(payload, { merge: true });
        try {
          localStorage.setItem(
            SHOP_HOURS_CACHE_KEY,
            JSON.stringify({ ...normalizeShopHours(payload), cacheVersion: SHOP_HOURS_CACHE_VERSION })
          );
        } catch (cacheError) {
          console.warn("Could not cache shop hours.", cacheError);
        }
        applyShopHoursUpdate(payload);
        ownerHoursModal.close();
      } catch (error) {
        console.error("Failed to save shop timing.", error);
        setOwnerFormError(ownerHoursError, error.message || "Could not save shop timing to Firestore.");
      }
    });
  }

  if (ownerSeedCatalogBtn) {
    ownerSeedCatalogBtn.addEventListener("click", seedInitialCatalogToFirestore);
  }

  if (ownerAddSizeRowBtn) {
    ownerAddSizeRowBtn.addEventListener("click", () => {
      appendOwnerSizeRow({}, { focus: true });
    });
  }

  if (ownerProductImageFile) {
    ownerProductImageFile.addEventListener("change", async (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      setOwnerFormError(ownerProductError, "");
      try {
        const compressedDataUrl = await compressImageToDataURL(file, 420, 0.78);
        ownerProdImage.value = compressedDataUrl;
        updateOwnerImagePreview(compressedDataUrl);
      } catch (error) {
        console.error("Image compression failed.", error);
        setOwnerFormError(ownerProductError, error.message || "Could not process the selected image.");
        ownerProductImageFile.value = "";
      }
    });
  }

  if (ownerClearImageBtn) {
    ownerClearImageBtn.addEventListener("click", () => {
      if (ownerProductImageFile) ownerProductImageFile.value = "";
      if (ownerProdImage) ownerProdImage.value = "";
      updateOwnerImagePreview("assets/sawai-logo.png");
      setOwnerFormError(ownerProductError, "");
    });
  }

  if (ownerProdImage) {
    ownerProdImage.addEventListener("input", () => {
      updateOwnerImagePreview(ownerProdImage.value);
    });
  }

  if (ownerSizesList) {
    ownerSizesList.addEventListener("click", (event) => {
      const removeBtn = event.target.closest(".owner-size-remove-btn");
      if (!removeBtn) return;
      if (ownerSizesList.querySelectorAll(".owner-size-row").length <= 1) return;
      const row = removeBtn.closest(".owner-size-row");
      if (row) row.remove();
      syncOwnerSizeRemoveButtons();
    });
  }

  if (ownerSizesList && ownerProdAvailable) {
    ownerSizesList.addEventListener("change", (event) => {
      if (!event.target.classList.contains("owner-size-avail-input")) return;
      const anyChecked = [...ownerSizesList.querySelectorAll(".owner-size-avail-input")].some((cb) => cb.checked);
      ownerProdAvailable.checked = anyChecked;
    });

    ownerProdAvailable.addEventListener("change", () => {
      const targetChecked = ownerProdAvailable.checked;
      ownerSizesList.querySelectorAll(".owner-size-avail-input").forEach((cb) => {
        cb.checked = targetChecked;
      });
    });
  }

  if (ownerProdCategory) {
    ownerProdCategory.addEventListener("change", () => {
      populateOwnerSubcategoryControls(ownerProdCategory.value, "");
    });
  }

  if (ownerAddSubcatBtn) {
    ownerAddSubcatBtn.addEventListener("click", addOwnerBrandSubcategory);
  }

  if (ownerNewSubcatInput) {
    ownerNewSubcatInput.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      addOwnerBrandSubcategory();
    });
  }

  if (ownerProductForm) {
    ownerProductForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      setOwnerFormError(ownerProductError, "");

      const name = ownerProdName.value.trim();
      const englishName = ownerProdEnglish.value.trim();
      const category = ownerProdCategory.value;
      const subcategory = ownerProdSubcategory ? ownerProdSubcategory.value.trim() : "";
      const image = ownerProdImage.value.trim() || "assets/sawai-logo.png";
      const descriptions = window.SAWAI_CATEGORY_DESCRIPTIONS || {};

      const sizeRows = ownerSizesList
        ? [...ownerSizesList.querySelectorAll(".owner-size-row")].map((row) => {
          const unit = row.querySelector(".owner-size-unit-input").value.trim();
          const rawPrice = row.querySelector(".owner-size-price-input").value.trim();
          const price = rawPrice === "" ? null : Number(rawPrice);
          const availInput = row.querySelector(".owner-size-avail-input");
          const rowAvailable = availInput ? availInput.checked : ownerProdAvailable.checked;
          return {
            variantId: row.dataset.variantId || "",
            unit,
            price,
            available: ownerProdAvailable.checked ? rowAvailable : false
          };
        })
        : [];

      if (!name || sizeRows.length === 0 || sizeRows.some((row) => !row.unit)) {
        setOwnerFormError(ownerProductError, "Marathi Name and at least one Packet Size are required.");
        return;
      }

      if (sizeRows.some((row) => row.price === null || !Number.isFinite(row.price) || row.price <= 0)) {
        setOwnerFormError(ownerProductError, "Each packet size must have a valid positive ₹ MRP rate (> 0).");
        return;
      }

      sizeRows.forEach((row) => {
        row.price = Math.round(row.price);
      });

      const seenUnits = new Set();
      for (const row of sizeRows) {
        const normalizedUnit = row.unit.toLowerCase();
        if (seenUnits.has(normalizedUnit)) {
          setOwnerFormError(
            ownerProductError,
            `Duplicate packet size "${row.unit}". Each packet size must be unique.`
          );
          return;
        }
        seenUnits.add(normalizedUnit);
      }

      try {
        const batch = firestoreDb ? firestoreDb.batch() : null;
        const collectionRef = firestoreDb ? firestoreDb.collection("products") : null;
        let nextProducts = [...products];

        if (editingProductState && editingProductState.mode === "edit") {
          const { baseId } = editingProductState;
          const matching = products.filter((item) => item.baseId === baseId);
          const existingBrand = (matching[0] && matching[0].brand) || "Sawai";
          const nextBrand = (category === "Other Brands" && !PRIMARY_BRAND_FILTERS.has(existingBrand))
            ? existingBrand
            : category;
          const keptCategory = (matching[0] && matching[0].category) || category;
          const brandChanged = nextBrand !== existingBrand;
          const matchingSubcatSection = subcategory
            ? menuSections.find((sec) => sec.label === subcategory)
            : null;
          let menuSection = matchingSubcatSection
            ? matchingSubcatSection.id
            : ((!brandChanged && matching[0] && matching[0].menuSection)
              ? matching[0].menuSection
              : (typeof window.getMenuSectionId === "function"
                ? window.getMenuSectionId(baseId, category)
                : "other"));
          const keptIds = new Set(sizeRows.map((row) => row.variantId).filter(Boolean));
          const takenIds = new Set(products.map((item) => item.id));
          const numericSorts = matching.map((item) => item.sortOrder).filter(Number.isFinite);
          const baseSortOrder = numericSorts.length > 0 ? Math.min(...numericSorts) : Date.now();

          if (batch && collectionRef) {
            matching.forEach((item) => {
              if (!keptIds.has(item.id)) {
                batch.delete(collectionRef.doc(item.id));
              }
            });
          }

          const updatedGroup = sizeRows.map((row, index) => {
            const sortOrder = baseSortOrder + index * 0.001;
            const resolvedId = row.variantId || buildUniqueVariantId(baseId, row.unit, takenIds);
            const payload = {
              id: resolvedId,
              baseId,
              brand: nextBrand,
              name,
              englishName,
              category: keptCategory,
              subcategory,
              menuSection,
              image,
              available: row.available,
              size: row.unit,
              unit: row.unit,
              mrp: row.price,
              price: row.price,
              sortOrder,
              description: descriptions[keptCategory] || (matching[0] && matching[0].description) || ""
            };

            if (batch && collectionRef) {
              batch.set(collectionRef.doc(resolvedId), payload, { merge: Boolean(row.variantId) });
            }
            return normalizeCatalogProduct(payload, resolvedId);
          }).filter(Boolean);

          const firstIndex = nextProducts.findIndex((item) => item.baseId === baseId);
          nextProducts = nextProducts.filter((item) => item.baseId !== baseId);
          if (firstIndex >= 0) {
            nextProducts.splice(firstIndex, 0, ...updatedGroup);
          } else {
            nextProducts.push(...updatedGroup);
          }
        } else {
          let baseId = buildSlug(englishName || name, "product");
          if (products.some((item) => item.baseId === baseId)) {
            baseId = `${baseId}-${Date.now().toString(36)}`;
          }
          const matchingSubcatSection = subcategory
            ? menuSections.find((sec) => sec.label === subcategory)
            : null;
          const menuSection = matchingSubcatSection
            ? matchingSubcatSection.id
            : (typeof window.getMenuSectionId === "function"
              ? window.getMenuSectionId(baseId, category)
              : "other");
          const takenIds = new Set(products.map((item) => item.id));
          const baseSortOrder = Date.now();

          const newGroup = sizeRows.map((row, index) => {
            const newId = buildUniqueVariantId(baseId, row.unit, takenIds);
            const payload = {
              id: newId,
              baseId,
              brand: category,
              name,
              englishName,
              category,
              subcategory,
              menuSection,
              image,
              description: descriptions[category] || "सवाई मेनूमधील उत्पादन.",
              mrp: row.price,
              price: row.price,
              size: row.unit,
              unit: row.unit,
              available: row.available,
              sortOrder: baseSortOrder + index * 0.001
            };
            if (batch && collectionRef) {
              batch.set(collectionRef.doc(newId), payload);
            }
            return normalizeCatalogProduct(payload, newId);
          }).filter(Boolean);
          nextProducts.push(...newGroup);
        }

        if (batch) {
          await batch.commit();
        }
        try {
          localStorage.setItem(LIVE_CATALOG_CACHE_KEY, JSON.stringify(nextProducts));
        } catch (cacheError) {
          console.warn("Could not cache updated catalog.", cacheError);
        }
        applyCatalogUpdate(nextProducts);
        ownerProductModal.close();
        showStoreToast("Rate updated! ✓");
      } catch (error) {
        console.error("Failed to save product.", error);
        setOwnerFormError(ownerProductError, error.message || "Could not save product to Firestore.");
      }
    });
  }

  if (!isFirebaseConfigured()) {
    return;
  }

  try {
    const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(FIREBASE_CONFIG);
    firebaseAuth = app.auth();
    firestoreDb = app.firestore();
    if (typeof firestoreDb.enablePersistence === "function") {
      firestoreDb.enablePersistence({ synchronizeTabs: true }).catch(() => {
        // Ignore persistence unavailability in private tabs or unsupported browsers
      });
    }
  } catch (error) {
    console.error("Failed to initialize Firebase.", error);
    return;
  }

  firestoreDb.collection("products").onSnapshot(
    (snapshot) => {
      if (snapshot.empty) {
        if (isOwnerMode) {
          showMenuStatus("Firestore catalog is empty — click 🔄 Sync Catalog to Firestore to publish products.");
        }
        return;
      }

      const liveProducts = postNormalizeCatalog(
        snapshot.docs
          .map((doc) => normalizeCatalogProduct(doc.data(), doc.id))
          .filter(Boolean)
          .sort((a, b) => (a.sortOrder - b.sortOrder) || a.id.localeCompare(b.id))
      );

      try {
        localStorage.setItem(LIVE_CATALOG_CACHE_KEY, JSON.stringify(liveProducts));
      } catch (error) {
        console.warn("Could not cache live catalog.", error);
      }

      applyCatalogUpdate(liveProducts);
    },
    (error) => {
      console.warn("Firestore live catalog listener fell back to local catalog.", error);
    }
  );

  firestoreDb.collection("settings").doc("shopInfo").onSnapshot(
    (doc) => {
      if (!doc.exists) {
        try {
          localStorage.removeItem(SHOP_HOURS_CACHE_KEY);
          localStorage.removeItem(SHOP_NOTE_CACHE_KEY);
        } catch (error) {
          console.warn("Could not clear stale shop hours cache.", error);
        }
        applyShopHoursUpdate(DEFAULT_SHOP_HOURS);
        applyShopNoteUpdate(DEFAULT_SHOP_NOTE);
        return;
      }
      const data = doc.data() || {};
      const normalized = normalizeShopHours(data);
      try {
        localStorage.setItem(
          SHOP_HOURS_CACHE_KEY,
          JSON.stringify({ ...normalized, cacheVersion: SHOP_HOURS_CACHE_VERSION })
        );
      } catch (error) {
        console.warn("Could not cache shop hours.", error);
      }
      applyShopHoursUpdate(normalized);

      if (Object.prototype.hasOwnProperty.call(data, "shopNote")) {
        const nextNote = String(data.shopNote || "").trim();
        try {
          localStorage.setItem(SHOP_NOTE_CACHE_KEY, nextNote);
        } catch (error) {
          console.warn("Could not cache shop note.", error);
        }
        applyShopNoteUpdate(nextNote);
      }

      if (Object.prototype.hasOwnProperty.call(data, "sectionTitles") && data.sectionTitles && typeof data.sectionTitles === "object") {
        sectionTitleOverrides = normalizeSectionTitlesMap(data.sectionTitles);
        menuSections = applySectionTitleOverrides(BASE_MENU_SECTIONS, sectionTitleOverrides);
        try {
          localStorage.setItem(SECTION_TITLES_CACHE_KEY, JSON.stringify(sectionTitleOverrides));
        } catch (error) {
          console.warn("Could not cache synced section titles.", error);
        }
        if (ownerProdCategory && ownerProductModal && ownerProductModal.open) {
          populateOwnerSubcategoryControls(ownerProdCategory.value, ownerProdSubcategory ? ownerProdSubcategory.value : "");
        }
        if (!reorderingSectionKey) {
          renderSubcategoryFilters();
          renderMenu();
        }
      }

      if (Object.prototype.hasOwnProperty.call(data, "brandSubcategories") && data.brandSubcategories) {
        brandSubcategories = normalizeBrandSubcategoriesMap(data.brandSubcategories);
        try {
          localStorage.setItem(BRAND_SUBCATEGORIES_CACHE_KEY, JSON.stringify(brandSubcategories));
        } catch (error) {
          console.warn("Could not cache synced sub-categories.", error);
        }
        if (ownerProdCategory && ownerProductModal && ownerProductModal.open) {
          populateOwnerSubcategoryControls(ownerProdCategory.value, ownerProdSubcategory ? ownerProdSubcategory.value : "");
        }
        if (!reorderingSectionKey) {
          renderSubcategoryFilters();
          renderMenu();
        }
      }

      if (Object.prototype.hasOwnProperty.call(data, "sectionProductOrder") && data.sectionProductOrder && typeof data.sectionProductOrder === "object") {
        sectionProductOrder = data.sectionProductOrder;
        try {
          localStorage.setItem(SECTION_ORDER_CACHE_KEY, JSON.stringify(sectionProductOrder));
        } catch (error) {
          console.warn("Could not cache synced section order.", error);
        }
        if (!reorderingSectionKey) {
          renderMenu();
        }
      }

      if (Object.prototype.hasOwnProperty.call(data, "executivePhones") && data.executivePhones && typeof data.executivePhones === "object") {
        executivePhonesMap = normalizeExecutivePhonesMap(data.executivePhones);
        try {
          localStorage.setItem(EXECUTIVE_PHONES_CACHE_KEY, JSON.stringify(executivePhonesMap));
        } catch (error) {
          console.warn("Could not cache synced executive phone numbers.", error);
        }
        if (!editingExecutiveKey) {
          renderShopExecutives();
        }
      }

      if (Object.prototype.hasOwnProperty.call(data, "recipes") && Array.isArray(data.recipes)) {
        const legacyTempIds = new Set([
          "recipe-kolhapuri-misal",
          "recipe-veg-handi",
          "recipe-saoji-mutton",
          "recipe-varhadi-chicken"
        ]);
        const isOnlyLegacyTempSeed = data.recipes.length > 0 &&
          data.recipes.length <= 4 &&
          data.recipes.every((entry) => entry && legacyTempIds.has(String(entry.id || "")));
        if (!isOnlyLegacyTempSeed) {
          const defaultDishImageById = new Map(
            DEFAULT_RECIPES.map((d) => [String(d.id), String(d.dishImage || d.image || "").trim()])
          );
          const mergedWithDishImages = data.recipes.map((entry) => {
            if (!entry || typeof entry !== "object") return entry;
            const hasImg = Boolean(String(entry.dishImage || entry.image || "").trim());
            if (hasImg) return entry;
            const defaultDish = defaultDishImageById.get(String(entry.id || ""));
            return defaultDish ? { ...entry, dishImage: defaultDish, image: defaultDish } : entry;
          });
          recipesList = normalizeRecipesList(mergedWithDishImages);
          try {
            localStorage.setItem(RECIPES_CACHE_KEY, JSON.stringify(recipesList));
          } catch (error) {
            console.warn("Could not cache synced recipes.", error);
          }
          renderRecipesFilterCounts();
          renderRecipesGrid();
        }
      }

      if (isOwnerMode) {
        if (Array.isArray(data.crmDeletedOrderIds)) {
          data.crmDeletedOrderIds.forEach((delId) => {
            const cleanDel = String(delId || "").trim();
            if (cleanDel) crmDeletedOrderIds.add(cleanDel);
          });
          saveCrmDeletedOrderIds();
        }
        if (data.crmOrderPatches && typeof data.crmOrderPatches === "object") {
          crmOrderPatchesMap = data.crmOrderPatches;
        }
        if (data.feedbackPatches && typeof data.feedbackPatches === "object") {
          feedbackPatchesMap = data.feedbackPatches;
          if (typeof rebuildFeedbacksFromSnapshots === "function") {
            rebuildFeedbacksFromSnapshots();
          }
        }
        if (Array.isArray(data.crmOrders)) {
          const nextLegacy = new Map();
          data.crmOrders.forEach((entry, idx) => {
            const norm = normalizeCrmOrder(entry, idx);
            if (!norm) return;
            if (norm.sourceLogId) nextLegacy.set(norm.sourceLogId, norm);
            if (norm.id) nextLegacy.set(norm.id, norm);
          });
          legacyShopInfoCrmMap = nextLegacy;
        }
        if (Array.isArray(lastCrmSnapshotDocs) && typeof rebuildCrmOrdersFromSnapshotDocs === "function") {
          rebuildCrmOrdersFromSnapshotDocs(lastCrmSnapshotDocs);
        }
      }
    },
    (error) => {
      console.warn("Firestore shop timing listener fell back to local hours.", error);
    }
  );

  firebaseAuth.onAuthStateChanged((user) => {
    isOwnerMode = Boolean(user);
    if (!isOwnerMode) {
      if (typeof stopCrmRealtimeListener === "function") {
        stopCrmRealtimeListener();
      }
      if (typeof stopFeedbackRealtimeListener === "function") {
        stopFeedbackRealtimeListener();
      }
      lastCrmSnapshotDocs = null;
      feedbackCollectionDocs = [];
      ordersLogFeedbackDocs = [];
      expandedOwnerSizesBaseId = null;
      reorderingSectionKey = null;
      shouldFocusSectionTitleInput = false;
      editingExecutiveKey = null;
      shouldFocusExecutiveInput = false;
      expandedCrmOrderId = null;
      if (recipeFormModal && !recipeFormModal.hidden) {
        closeRecipeFormModal();
      }
      if (typeof closeCrmChecklistModal === "function" && crmChecklistModal && !crmChecklistModal.hidden) {
        closeCrmChecklistModal();
      }
      if (typeof closeCrmPinModal === "function" && crmPinModal && !crmPinModal.hidden) {
        closeCrmPinModal();
      }
      if (typeof closeCrmOverlay === "function" && crmOverlay && !crmOverlay.hidden) {
        closeCrmOverlay();
      }
    }
    document.body.classList.toggle("is-owner-mode", isOwnerMode);
    if (ownerToolbar) ownerToolbar.hidden = !isOwnerMode;
    if (ownerCrmBtn) ownerCrmBtn.hidden = !isOwnerMode;
    if (contactEditHoursBtn) contactEditHoursBtn.hidden = !isOwnerMode;
    if (ownerEditNoteInlineBtn) ownerEditNoteInlineBtn.hidden = !isOwnerMode;
    if (recipesAddBtn) recipesAddBtn.hidden = !isOwnerMode;
    applyShopNoteUpdate(currentShopNote);
    renderShopExecutives();
    renderRecipesGrid();
    updateInstallButtonVisibility();
    if (isOwnerMode && ownerAuthModal && ownerAuthModal.open) {
      ownerAuthModal.close();
    }
    if (isOwnerMode && typeof startCrmRealtimeListener === "function") {
      startCrmRealtimeListener();
    }
    if (isOwnerMode && typeof startFeedbackRealtimeListener === "function") {
      startFeedbackRealtimeListener();
    }
    if (typeof updateFeedbackUnreadBadges === "function") {
      updateFeedbackUnreadBadges();
    }
    if (isOwnerMode) {
      try {
        sessionStorage.setItem(`sawai_visit_logged_${getISTDateKey(0)}`, "1");
      } catch (error) {
        // Ignore storage restrictions
      }
    } else {
      trackDailyVisit();
    }
    renderMenu();
  });
}

initFirebaseStorefront();

function showStoreToast(message, { checkIcon = false } = {}) {
  let toast = document.getElementById("store-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "store-toast";
    toast.className = "share-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  if (checkIcon) {
    const inner = document.createElement("span");
    inner.className = "share-toast-inner";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "share-toast-check");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", "15");
    svg.setAttribute("height", "15");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.6");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    const polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    polyline.setAttribute("points", "20 6 9 17 4 12");
    svg.append(polyline);
    const label = document.createElement("span");
    label.textContent = message;
    inner.append(svg, label);
    toast.replaceChildren(inner);
  } else {
    toast.textContent = message;
  }
  toast.hidden = false;
  clearTimeout(showStoreToast.timer);
  showStoreToast.timer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

async function copyTextFallback(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  document.execCommand("copy");
  helper.remove();
}

async function handleShareStoreLink() {
  const shareUrl = window.location.origin;
  const sharePayload = {
    title: "Sawai Masale • सवाई मसाले (Tulshibaug, Pune)",
    text: "Browse authentic Sawai Masale spices, rassa blends, flours & pickles and order directly on WhatsApp:",
    url: shareUrl
  };

  if (typeof navigator.share === "function") {
    try {
      await navigator.share(sharePayload);
      return;
    } catch (error) {
      if (error && error.name === "AbortError") {
        return;
      }
    }
  }

  try {
    await copyTextFallback(shareUrl);
    showStoreToast("✅ Store link copied! Ready to paste on WhatsApp.");
  } catch (error) {
    console.warn("Could not copy store link automatically.", error);
    showStoreToast(`Share this link: ${shareUrl}`);
  }
}

document.querySelectorAll(".share-store-trigger").forEach((button) => {
  button.addEventListener("click", handleShareStoreLink);
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch((error) => {
      console.warn("Service worker registration skipped.", error);
    });
  });
}

let deferredInstallPrompt = null;
const installAppBtn = document.getElementById("install-app-btn");

function updateInstallButtonVisibility() {
  const installBtn = document.getElementById("install-app-btn");
  if (installBtn) {
    installBtn.hidden = !(isOwnerMode && deferredInstallPrompt);
  }
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  updateInstallButtonVisibility();
});

if (installAppBtn) {
  installAppBtn.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    try {
      await deferredInstallPrompt.userChoice;
    } catch (error) {
      console.warn("Install prompt error.", error);
    }
    deferredInstallPrompt = null;
    updateInstallButtonVisibility();
  });
}

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  updateInstallButtonVisibility();
});


const DEFAULT_RECIPES = Array.isArray(window.SAWAI_RECIPES) ? window.SAWAI_RECIPES : [];

const VALID_RECIPE_CATEGORIES = new Set(["Veg", "Non-Veg", "Misal & Snacks"]);

function normalizeMasalaMatchKey(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/ू/g, "ु")
    .replace(/ी/g, "ि")
    .replace(/रस्सा/g, "")
    .replace(/मसाला/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "")
    .trim();
}

function normalizeRecipeEntry(raw, fallbackIndex = 0) {
  if (!raw || typeof raw !== "object") return null;
  const titleMr = String(raw.titleMr || raw.marathiTitle || raw.titleMarathi || raw.name || "").trim();
  const titleEn = String(raw.titleEn || raw.englishTitle || raw.titleEnglish || raw.title || "").trim();
  if (!titleMr && !titleEn) return null;

  const rawCategory = String(raw.category || "").trim();
  const category = VALID_RECIPE_CATEGORIES.has(rawCategory) ? rawCategory : "Veg";
  const prepTime = String(raw.prepTime || "").trim();
  const servings = String(raw.servings || "").trim();
  const spiceLevel = String(raw.spiceLevel || "").trim();
  const masalaName = String(raw.masalaName || raw.linkedLabel || "").trim();
  const linkedProductBaseId = String(raw.linkedProductBaseId || "").trim();
  const dishImage = String(raw.dishImage || raw.image || "").trim();
  const note = String(raw.note || "").trim();

  const normalizeLines = (value) => {
    if (Array.isArray(value)) {
      return value.map((line) => String(line || "").trim()).filter(Boolean);
    }
    return String(value || "")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  };

  const titleHi = String(raw.titleHi || "").trim();
  const ingredients = normalizeLines(raw.ingredients);
  const ingredientsEn = normalizeLines(raw.ingredientsEn);
  const ingredientsHi = normalizeLines(raw.ingredientsHi);
  const vatanSteps = normalizeLines(raw.vatanSteps);
  const vatanEn = normalizeLines(raw.vatanEn || raw.vatanStepsEn);
  const vatanHi = normalizeLines(raw.vatanHi || raw.vatanStepsHi);
  const steps = normalizeLines(raw.steps);
  const stepsEn = normalizeLines(raw.stepsEn);
  const stepsHi = normalizeLines(raw.stepsHi);
  const noteEn = String(raw.noteEn || "").trim();
  const noteHi = String(raw.noteHi || "").trim();
  const rawId = raw.id !== undefined && raw.id !== null && String(raw.id).trim()
    ? raw.id
    : `recipe-${fallbackIndex + 1}-${Date.now().toString(36)}`;
  const id = String(rawId).trim();

  return {
    id,
    titleMr: titleMr || titleEn,
    titleEn: titleEn || titleMr,
    titleHi,
    marathiTitle: titleMr || titleEn,
    englishTitle: titleEn || titleMr,
    masalaName,
    linkedProductBaseId,
    category,
    prepTime,
    servings,
    spiceLevel,
    dishImage,
    image: dishImage,
    ingredients,
    ingredientsEn,
    ingredientsHi,
    vatanSteps,
    vatanEn,
    vatanHi,
    steps,
    stepsEn,
    stepsHi,
    note,
    noteEn,
    noteHi
  };
}

function normalizeRecipesList(rawList) {
  if (!Array.isArray(rawList)) {
    return DEFAULT_RECIPES.map((entry, idx) => normalizeRecipeEntry(entry, idx)).filter(Boolean);
  }
  const seen = new Set();
  const cleaned = [];
  rawList.forEach((entry, idx) => {
    const normalized = normalizeRecipeEntry(entry, idx);
    if (!normalized || seen.has(normalized.id)) return;
    seen.add(normalized.id);
    cleaned.push(normalized);
  });
  return cleaned;
}

function loadInitialRecipes() {
  try {
    localStorage.removeItem("sawai_recipes_v1");
    localStorage.removeItem("sawai_recipes_v2");
  } catch (error) {
    // Ignore storage removal errors
  }
  try {
    const cached = localStorage.getItem(RECIPES_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return normalizeRecipesList(parsed);
      }
    }
  } catch (error) {
    console.warn("Could not read cached recipes.", error);
  }
  return normalizeRecipesList(DEFAULT_RECIPES);
}

recipesList = loadInitialRecipes();

function resolveRecipeLinkedProduct(recipe) {
  if (!recipe) return { baseProduct: null, addVariant: null, badgeLabel: "Sawai Masala" };
  const baseId = String(recipe.linkedProductBaseId || "").trim();
  let matching = baseId
    ? products.filter((item) => item.baseId === baseId)
    : [];

  const targetMasalaName = String(recipe.masalaName || "").trim();
  if (matching.length === 0 && targetMasalaName) {
    const exactLower = targetMasalaName.toLowerCase();
    matching = products.filter((item) => String(item.name || "").trim().toLowerCase() === exactLower);
    if (matching.length === 0) {
      const normalizedTargetKey = normalizeMasalaMatchKey(targetMasalaName);
      if (normalizedTargetKey) {
        matching = products.filter((item) => {
          const itemKey = normalizeMasalaMatchKey(item.name);
          return itemKey === normalizedTargetKey || (itemKey.length > 6 && itemKey.includes(normalizedTargetKey));
        });
      }
    }
  }

  if (matching.length === 0 && targetMasalaName) {
    const matchedSection = Array.isArray(menuSections)
      ? menuSections.find((sec) => sec.label === targetMasalaName)
      : null;
    if (matchedSection) {
      matching = products.filter((item) => item.menuSection === matchedSection.id);
    }
  }

  const baseProduct = matching[0] || null;
  const addVariant = matching.find((item) => item.available !== false) || baseProduct || null;
  const badgeLabel = targetMasalaName || (baseProduct && baseProduct.name) || "Sawai Masala";
  return { baseProduct, addVariant, badgeLabel };
}

function getRecipeImageSrc(recipe) {
  if (recipe && recipe.dishImage) return recipe.dishImage;
  if (recipe && recipe.image) return recipe.image;
  return "";
}

function bindRecipeImageFallback(imgEl, srcUrl, altText) {
  if (!imgEl) return;
  const trimmed = String(srcUrl || "").trim();
  const fallbackSrc = "assets/sawai-logo.png";
  const resolvedSrc = trimmed || fallbackSrc;
  imgEl.classList.toggle("is-fallback", !trimmed);
  imgEl.alt = altText || "";
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = fallbackSrc;
    imgEl.classList.add("is-fallback");
  };
  imgEl.src = resolvedSrc;
}

function recipeMatchesSearch(recipe, linked, query) {
  const cleanQuery = String(query || "").trim();
  if (!cleanQuery) return true;
  const tokens = normalizeSearchTokens(cleanQuery, { stripGenericMasala: false });
  const rawFields = [
    recipe.titleMr,
    recipe.titleEn,
    recipe.masalaName,
    recipe.category,
    linked.baseProduct ? linked.baseProduct.name : "",
    linked.baseProduct ? linked.baseProduct.englishName : "",
    recipe.ingredients.join(" "),
    recipe.note || ""
  ].filter(Boolean).join(" ");
  const normalizedFields = normalizeSearchTokens(rawFields, { stripGenericMasala: false }).join(" ");
  const searchable = `${rawFields.toLowerCase()} ${normalizedFields}`;
  if (tokens.length === 0) {
    return searchable.includes(cleanQuery.toLowerCase());
  }
  return tokens.every((token) => searchable.includes(token));
}

function renderRecipesFilterCounts(skipIndicatorMove = false) {
  if (!recipesFilterBar) return;
  const counts = {
    all: recipesList.length,
    Veg: 0,
    "Non-Veg": 0,
    "Misal & Snacks": 0
  };
  recipesList.forEach((recipe) => {
    if (Object.prototype.hasOwnProperty.call(counts, recipe.category)) {
      counts[recipe.category] += 1;
    }
  });

  recipesFilterBar.querySelectorAll("button[data-recipe-category]").forEach((btn) => {
    const key = btn.dataset.recipeCategory;
    const baseLabel = key === "all" ? "All" : key;
    const count = Object.prototype.hasOwnProperty.call(counts, key) ? counts[key] : 0;
    btn.textContent = `${baseLabel} (${count})`;
  });
  if (!skipIndicatorMove) {
    moveRecipeFilterIndicator(getActiveRecipeFilterPill(), true);
  }
}

function getActiveRecipeFilterPill() {
  if (!recipesFilterBar) return null;
  return (
    recipesFilterBar.querySelector(".recipe-filter-pill.is-active") ||
    recipesFilterBar.querySelector(".recipe-filter-pill") ||
    null
  );
}

function moveRecipeFilterIndicator(activePill, instant = false) {
  if (!recipesFilterBar || !recipesFilterIndicator || !activePill || (recipesOverlay && recipesOverlay.hidden)) return;
  const left = activePill.offsetLeft;
  const width = activePill.offsetWidth;
  const top = activePill.offsetTop;
  const height = activePill.offsetHeight;
  if (!width || !height) return;

  recipesFilterBar.classList.add("has-sliding-indicator");
  if (instant || prefersReducedMotion()) {
    recipesFilterIndicator.style.transition = "none";
  }
  recipesFilterIndicator.style.top = `${top}px`;
  recipesFilterIndicator.style.height = `${height}px`;
  recipesFilterIndicator.style.width = `${width}px`;
  recipesFilterIndicator.style.transform = `translateX(${left}px)`;

  if (instant || prefersReducedMotion()) {
    void recipesFilterIndicator.offsetWidth;
    recipesFilterIndicator.style.transition = "";
  } else if (typeof recipesFilterBar.scrollTo === "function") {
    const scrollTarget = left - (recipesFilterBar.clientWidth / 2) + (width / 2);
    recipesFilterBar.scrollTo({
      left: Math.max(0, scrollTarget),
      behavior: "smooth"
    });
  }
}

function syncRecipeSearchClearButton() {
  if (!recipesSearchClear) return;
  recipesSearchClear.hidden = !String(recipeSearchQuery || "").trim();
}

function getRecipeActiveCartEntry(recipe) {
  const linked = resolveRecipeLinkedProduct(recipe);
  const baseId = linked.baseProduct ? linked.baseProduct.baseId : "";
  if (!baseId) {
    return { linked, targetVariant: linked.addVariant || null, totalQty: 0 };
  }

  let matchingCartVariant = null;
  if (linked.addVariant && getCartQuantity(linked.addVariant.id) > 0) {
    matchingCartVariant = linked.addVariant;
  } else {
    const inCartEntry = cart.find((item) => {
      if (item.quantity <= 0) return false;
      const prod = productById.get(item.productId);
      return prod && prod.baseId === baseId;
    });
    matchingCartVariant = inCartEntry ? productById.get(inCartEntry.productId) : null;
  }

  const totalQty = getBaseProductTotal(baseId);
  return {
    linked,
    targetVariant: matchingCartVariant || linked.addVariant || linked.baseProduct || null,
    totalQty
  };
}

function syncRecipeCardCartButtons() {
  const grid = document.getElementById("recipes-grid") || document.getElementById("recipe-grid");
  if (!grid || !Array.isArray(recipesList) || recipesList.length === 0) return;
  grid.querySelectorAll(".recipe-card").forEach((card) => {
    const btn = card.querySelector("button[data-recipe-add-masala]");
    if (!btn) return;
    const recipe = recipesList.find((item) => item.id === String(card.dataset.recipeId || ""));
    if (!recipe) return;
    const { linked, targetVariant, totalQty } = getRecipeActiveCartEntry(recipe);
    const inCart = totalQty > 0;
    btn.classList.toggle("is-in-cart", inCart);
    btn.textContent = inCart ? `Added (${totalQty})` : "+ Add Masala";
    btn.disabled = !inCart && (!targetVariant || targetVariant.available === false);
    btn.setAttribute("aria-label", inCart ? `${linked.badgeLabel} (${totalQty} in cart)` : `Add ${linked.badgeLabel} to cart`);
  });
}

function syncRecipeDetailPackControl() {
  const modalEl = document.getElementById("recipe-detail-modal");
  if (!modalEl || modalEl.hidden || !activeRecipeDetailId || !Array.isArray(recipesList)) return;
  const recipe = recipesList.find((item) => item.id === String(activeRecipeDetailId));
  if (!recipe) return;
  const { linked, targetVariant, totalQty } = getRecipeActiveCartEntry(recipe);
  const stepperWrap = document.getElementById("recipe-pack-stepper-wrap");
  const addBtn = document.getElementById("recipe-add-masala-btn");
  const qtyEl = document.getElementById("recipe-pack-qty");
  const decBtn = document.getElementById("recipe-pack-dec-btn");
  const incBtn = document.getElementById("recipe-pack-inc-btn");

  if (totalQty > 0 && stepperWrap && addBtn) {
    addBtn.hidden = true;
    stepperWrap.hidden = false;
    if (qtyEl) {
      qtyEl.textContent = String(totalQty);
    }
    if (decBtn) {
      decBtn.disabled = !targetVariant;
    }
    if (incBtn) {
      incBtn.disabled = !targetVariant || targetVariant.available === false;
    }
  } else {
    if (stepperWrap) {
      stepperWrap.hidden = true;
    }
    if (addBtn) {
      addBtn.hidden = false;
      addBtn.textContent = "+ Add Pack";
      addBtn.setAttribute("aria-label", `Add ${linked.badgeLabel} to cart`);
      addBtn.disabled = !targetVariant || targetVariant.available === false;
    }
  }
}

function addToCart(productId, quantity = 1) {
  const safeQty = Number.isInteger(quantity) && quantity > 0 ? quantity : 1;
  setCartQuantity(productId, getCartQuantity(productId) + safeQty);
}

function changeRecipeMasalaQuantity(recipe, delta) {
  if (!recipe) return;
  const { targetVariant } = getRecipeActiveCartEntry(recipe);
  if (!targetVariant) {
    showStoreToast("Linked product was not found in the catalog.");
    return;
  }
  const currentVariantQty = getCartQuantity(targetVariant.id);
  const nextQty = Math.max(0, currentVariantQty + delta);
  setCartQuantity(targetVariant.id, nextQty);
  if (delta > 0 && currentVariantQty === 0 && targetVariant.available !== false) {
    showStoreToast(`${targetVariant.name} (${targetVariant.unit}) added to cart`, { checkIcon: true });
  }
}

function addRecipeMasalaToCart(recipe) {
  if (!recipe) return;
  const { linked, targetVariant } = getRecipeActiveCartEntry(recipe);
  if (!targetVariant) {
    showStoreToast("Linked product was not found in the catalog.");
    return;
  }
  addToCart(targetVariant.id, 1);
  if (targetVariant.available !== false) {
    showStoreToast(`${targetVariant.name} (${targetVariant.unit}) added to cart`, { checkIcon: true });
  }
}

async function persistRecipesList(nextRecipes) {
  recipesList = normalizeRecipesList(nextRecipes);
  try {
    localStorage.setItem(RECIPES_CACHE_KEY, JSON.stringify(recipesList));
  } catch (error) {
    console.warn("Could not cache recipes locally.", error);
  }
  if (firestoreDb) {
    await firestoreDb
      .collection("settings")
      .doc("shopInfo")
      .set({ recipes: recipesList }, { merge: true });
  }
}

function createDietBadgeElement(category, extraClass = "") {
  const isNonVeg = String(category || "").trim() === "Non-Veg";
  const labelText = isNonVeg ? "Non-Veg" : "Veg";
  const badge = makeElement(
    "span",
    `diet-badge ${isNonVeg ? "diet-non-veg" : "diet-veg"}${extraClass ? ` ${extraClass}` : ""}`
  );
  const icon = makeElement("span", "diet-icon");
  icon.setAttribute("aria-hidden", "true");
  icon.append(makeElement("span", "diet-dot"));
  badge.append(icon, makeElement("span", "", labelText));
  return badge;
}

function renderRecipesGrid(options = {}) {
  const { skipIndicatorMove = false } = options;
  if (!recipesGrid) return;
  if (recipesAddBtn) {
    recipesAddBtn.hidden = !isOwnerMode;
  }
  renderRecipesFilterCounts(skipIndicatorMove);

  const filtered = recipesList.filter((recipe) => {
    if (activeRecipeCategory !== "all" && recipe.category !== activeRecipeCategory) {
      return false;
    }
    const linked = resolveRecipeLinkedProduct(recipe);
    return recipeMatchesSearch(recipe, linked, recipeSearchQuery);
  });

  recipesGrid.replaceChildren();
  if (recipesEmptyMsg) {
    recipesEmptyMsg.hidden = filtered.length > 0;
  }

  const usedTransitionNames = new Set();
  filtered.forEach((recipe, index) => {
    const linked = resolveRecipeLinkedProduct(recipe);
    const card = makeElement("article", "recipe-card");
    const safeId = String(recipe.id || index + 1).replace(/[^a-zA-Z0-9_-]/g, "-") || `item-${index + 1}`;
    let transitionName = `recipe-${safeId}`;
    if (usedTransitionNames.has(transitionName)) {
      transitionName = `recipe-${safeId}-${index + 1}`;
    }
    usedTransitionNames.add(transitionName);
    card.style.viewTransitionName = transitionName;
    card.tabIndex = 0;
    card.dataset.recipeId = recipe.id;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${recipe.titleMr} (${recipe.titleEn})`);

    const media = makeElement("div", "recipe-card-media");
    const img = document.createElement("img");
    img.loading = "lazy";
    bindRecipeImageFallback(
      img,
      getRecipeImageSrc(recipe),
      `${recipe.titleMr} - ${recipe.titleEn}`
    );
    media.append(img);
    media.append(createDietBadgeElement(recipe.category, "recipe-card-category"));
    const cardMetaText = [recipe.prepTime, recipe.servings].filter(Boolean).join(" • ");
    if (cardMetaText) {
      media.append(makeElement("span", "recipe-card-meta-pill", cardMetaText));
    }

    const body = makeElement("div", "recipe-card-body");
    const meta = makeElement("div", "recipe-card-meta");
    meta.append(makeElement("span", "recipe-masala-badge", linked.badgeLabel));

    body.append(meta);
    body.append(makeElement("h3", "recipe-card-title", recipe.titleMr));
    if (recipe.titleEn && recipe.titleEn !== recipe.titleMr) {
      body.append(makeElement("p", "recipe-card-en", recipe.titleEn));
    }

    const { targetVariant, totalQty } = getRecipeActiveCartEntry(recipe);
    const inCart = totalQty > 0;
    const cardFooter = makeElement("div", "recipe-card-footer");
    const quickAddBtn = makeElement(
      "button",
      `recipe-card-add-btn${inCart ? " is-in-cart" : ""}`,
      inCart ? `Added (${totalQty})` : "+ Add Masala"
    );
    quickAddBtn.type = "button";
    quickAddBtn.dataset.recipeAddMasala = recipe.id;
    quickAddBtn.disabled = !inCart && (!targetVariant || targetVariant.available === false);
    quickAddBtn.setAttribute("aria-label", inCart ? `${linked.badgeLabel} (${totalQty} in cart)` : `Add ${linked.badgeLabel} to cart`);
    cardFooter.append(quickAddBtn);
    body.append(cardFooter);

    if (isOwnerMode) {
      const ownerRow = makeElement("div", "recipe-card-owner-actions");
      const editBtn = makeElement("button", "recipe-owner-btn", "Edit");
      editBtn.type = "button";
      editBtn.dataset.recipeEdit = recipe.id;

      const removeBtn = makeElement("button", "recipe-owner-btn recipe-owner-remove-btn", "Remove");
      removeBtn.type = "button";
      removeBtn.dataset.recipeRemove = recipe.id;

      ownerRow.append(editBtn, removeBtn);
      body.append(ownerRow);
    }

    card.append(media, body);
    recipesGrid.append(card);
  });
}

let lastRecipesTriggerBtn = null;

function openRecipesOverlay(triggerEvent) {
  if (!recipesOverlay) return;
  if (recipesCloseTimer) {
    clearTimeout(recipesCloseTimer);
    recipesCloseTimer = null;
  }
  isRecipesOverlayClosing = false;
  savedRecipesScrollY = window.scrollY || window.pageYOffset || 0;
  const triggerEl = triggerEvent && triggerEvent.currentTarget instanceof Element
    ? triggerEvent.currentTarget
    : (openRecipesBtn || menuRecipesBtn);
  lastRecipesTriggerBtn = triggerEl || null;
  const btnRect = triggerEl ? triggerEl.getBoundingClientRect() : null;

  renderRecipesGrid();
  recipesOverlay.classList.remove("is-open");
  recipesOverlay.style.transition = "none";
  recipesOverlay.style.transform = "";
  recipesOverlay.style.opacity = "";
  recipesOverlay.style.borderRadius = "";
  recipesOverlay.hidden = false;
  recipesOverlay.scrollTop = 0;
  document.body.style.overflow = "hidden";
  moveRecipeFilterIndicator(getActiveRecipeFilterPill(), true);
  requestAnimationFrame(() => moveRecipeFilterIndicator(getActiveRecipeFilterPill(), true));

  if (!btnRect || prefersReducedMotion() || !btnRect.width || !btnRect.height) {
    recipesOverlay.style.transition = "";
    recipesOverlay.classList.add("is-open");
    return;
  }

  const endRect = recipesOverlay.getBoundingClientRect();
  const scaleX = endRect.width > 0 ? Math.max(0.16, btnRect.width / endRect.width) : 0.25;
  const scaleY = endRect.height > 0 ? Math.max(0.12, btnRect.height / endRect.height) : 0.15;
  const translateX = (btnRect.left + btnRect.width / 2) - (endRect.left + endRect.width / 2);
  const translateY = (btnRect.top + btnRect.height / 2) - (endRect.top + endRect.height / 2);

  recipesOverlay.style.transformOrigin = "center";
  recipesOverlay.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})`;
  recipesOverlay.style.opacity = "0";
  recipesOverlay.style.borderRadius = "28px";
  void recipesOverlay.offsetWidth;

  requestAnimationFrame(() => {
    if (!recipesOverlay || recipesOverlay.hidden || isRecipesOverlayClosing) return;
    recipesOverlay.style.transition = "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.26s ease, border-radius 0.34s cubic-bezier(0.22, 1, 0.36, 1)";
    recipesOverlay.style.transform = "none";
    recipesOverlay.style.opacity = "1";
    recipesOverlay.style.borderRadius = "0px";
    recipesOverlay.classList.add("is-open");

    const onOpenEnd = (event) => {
      if (event.target !== recipesOverlay || event.propertyName !== "transform") return;
      recipesOverlay.removeEventListener("transitionend", onOpenEnd);
      if (!isRecipesOverlayClosing) {
        recipesOverlay.style.transition = "";
        recipesOverlay.style.transform = "";
        recipesOverlay.style.opacity = "";
        recipesOverlay.style.borderRadius = "";
      }
    };
    recipesOverlay.addEventListener("transitionend", onOpenEnd);
  });
}

function finalizeRecipesOverlayClose() {
  if (recipesCloseTimer) {
    clearTimeout(recipesCloseTimer);
    recipesCloseTimer = null;
  }
  isRecipesOverlayClosing = false;
  if (!recipesOverlay) return;
  recipesOverlay.classList.remove("is-open");
  recipesOverlay.hidden = true;
  recipesOverlay.style.transition = "";
  recipesOverlay.style.transform = "";
  recipesOverlay.style.opacity = "";
  recipesOverlay.style.borderRadius = "";
}

function closeRecipesOverlay() {
  if (!recipesOverlay || recipesOverlay.hidden || isRecipesOverlayClosing) return;
  isRecipesOverlayClosing = true;
  document.body.style.overflow = "";
  window.scrollTo(0, savedRecipesScrollY);
  recipesOverlay.classList.remove("is-open");

  const returnBtn = lastRecipesTriggerBtn && lastRecipesTriggerBtn.isConnected
    ? lastRecipesTriggerBtn
    : openRecipesBtn;
  const btnRect = returnBtn && returnBtn.isConnected ? returnBtn.getBoundingClientRect() : null;
  if (!btnRect || prefersReducedMotion() || !btnRect.width || !btnRect.height) {
    finalizeRecipesOverlayClose();
    return;
  }

  const endRect = recipesOverlay.getBoundingClientRect();
  const scaleX = endRect.width > 0 ? Math.max(0.16, btnRect.width / endRect.width) : 0.25;
  const scaleY = endRect.height > 0 ? Math.max(0.12, btnRect.height / endRect.height) : 0.15;
  const translateX = (btnRect.left + btnRect.width / 2) - (endRect.left + endRect.width / 2);
  const translateY = (btnRect.top + btnRect.height / 2) - (endRect.top + endRect.height / 2);

  recipesOverlay.style.transition = "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease, border-radius 0.28s cubic-bezier(0.22, 1, 0.36, 1)";
  recipesOverlay.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})`;
  recipesOverlay.style.opacity = "0";
  recipesOverlay.style.borderRadius = "28px";

  const onCloseEnd = (event) => {
    if (event.target !== recipesOverlay || event.propertyName !== "transform") return;
    recipesOverlay.removeEventListener("transitionend", onCloseEnd);
    finalizeRecipesOverlayClose();
  };
  recipesOverlay.addEventListener("transitionend", onCloseEnd);
  recipesCloseTimer = setTimeout(() => {
    recipesOverlay.removeEventListener("transitionend", onCloseEnd);
    finalizeRecipesOverlayClose();
  }, 340);
}

function finalizeRecipeDetailClose() {
  activeRecipeTranslationToken += 1;
  if (recipeDetailCleanupTimer) {
    clearTimeout(recipeDetailCleanupTimer);
    recipeDetailCleanupTimer = null;
  }
  const returnCard = activeRecipeDetailFlip && activeRecipeDetailFlip.cardEl;
  if (recipeDetailModal) {
    recipeDetailModal.classList.remove("is-open");
    recipeDetailModal.hidden = true;
  }
  if (recipeDetailCard) {
    recipeDetailCard.style.transition = "";
    recipeDetailCard.style.transform = "";
    recipeDetailCard.style.opacity = "";
  }
  activeRecipeDetailId = null;
  activeRecipeDetailFlip = null;
  if (returnCard && returnCard.isConnected) {
    returnCard.focus({ preventScroll: true });
  }
}

function getRecipeTranslationSourceSig(recipe) {
  return JSON.stringify([
    recipe.ingredients || [],
    recipe.vatanSteps || [],
    recipe.steps || [],
    recipe.note || ""
  ]);
}

function getActiveRecipeLangButton() {
  if (!recipeLangSwitch) return null;
  return (
    recipeLangSwitch.querySelector(".lang-pill.active") ||
    recipeLangSwitch.querySelector(".lang-pill") ||
    null
  );
}

function moveRecipeLangIndicator(activeBtn, instant = false) {
  const indicator = document.getElementById("recipe-lang-indicator");
  if (!indicator || !activeBtn || !activeBtn.parentElement) return;
  const switcher = activeBtn.parentElement;
  const width = activeBtn.offsetWidth;
  if (!width) return;

  const offsetX = activeBtn.offsetLeft - 4;
  switcher.classList.add("has-sliding-indicator");
  if (instant || prefersReducedMotion()) {
    indicator.style.transition = "none";
  }
  indicator.style.width = `${width}px`;
  indicator.style.transform = `translateX(${offsetX}px)`;
  if (instant || prefersReducedMotion()) {
    void indicator.offsetWidth;
    indicator.style.transition = "";
  }
}

function updateRecipeLangUI(lang, { instant = false } = {}) {
  const activeLang = VALID_RECIPE_LANGS.has(lang) ? lang : "mr";
  let activeBtn = null;
  if (recipeLangSwitch) {
    recipeLangSwitch.querySelectorAll(".lang-pill[data-lang]").forEach((btn) => {
      const isSelected = btn.dataset.lang === activeLang;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
      if (isSelected) {
        activeBtn = btn;
      }
    });
    if (activeBtn) {
      moveRecipeLangIndicator(activeBtn, instant);
    }
  }
  const headings = RECIPE_SECTION_HEADINGS[activeLang] || RECIPE_SECTION_HEADINGS.mr;
  if (recipeDetailIngredientsHeading) recipeDetailIngredientsHeading.textContent = headings.ingredients;
  if (recipeDetailVatanHeading) recipeDetailVatanHeading.textContent = headings.vatan;
  if (recipeDetailStepsHeading) recipeDetailStepsHeading.textContent = headings.steps;
  if (recipeDetailNoteHeading) recipeDetailNoteHeading.textContent = headings.note;
  if (recipeShareWhatsappBtn) recipeShareWhatsappBtn.textContent = headings.shareButton;
}

function renderRecipeTranslatedContent(recipe, content) {
  const ingredients = Array.isArray(content.ingredients) ? content.ingredients : recipe.ingredients;
  const vatanSteps = Array.isArray(content.vatanSteps) ? content.vatanSteps : recipe.vatanSteps;
  const steps = Array.isArray(content.steps) ? content.steps : recipe.steps;
  const note = typeof content.note === "string" ? content.note : recipe.note;

  if (recipeDetailIngredients) {
    recipeDetailIngredients.replaceChildren();
    ingredients.forEach((line) => {
      recipeDetailIngredients.append(makeElement("li", "", line));
    });
  }

  if (recipeDetailVatanSection && recipeDetailVatan) {
    recipeDetailVatan.replaceChildren();
    if (Array.isArray(vatanSteps) && vatanSteps.length > 0) {
      vatanSteps.forEach((line) => {
        recipeDetailVatan.append(makeElement("li", "", line));
      });
      recipeDetailVatanSection.hidden = false;
    } else {
      recipeDetailVatanSection.hidden = true;
    }
  }

  if (recipeDetailSteps) {
    recipeDetailSteps.replaceChildren();
    steps.forEach((line) => {
      recipeDetailSteps.append(makeElement("li", "", line));
    });
  }

  if (recipeDetailNoteBox && recipeDetailNote) {
    if (note) {
      recipeDetailNote.textContent = note;
      recipeDetailNoteBox.hidden = false;
    } else {
      recipeDetailNote.textContent = "";
      recipeDetailNoteBox.hidden = true;
    }
  }
}

function renderRecipeTranslatingState(recipe) {
  if (recipeDetailIngredients) {
    recipeDetailIngredients.replaceChildren(makeElement("li", "recipe-translating-state", "Translating..."));
  }
  if (recipeDetailVatanSection && recipeDetailVatan) {
    if (Array.isArray(recipe.vatanSteps) && recipe.vatanSteps.length > 0) {
      recipeDetailVatan.replaceChildren(makeElement("li", "recipe-translating-state", "Translating..."));
      recipeDetailVatanSection.hidden = false;
    } else {
      recipeDetailVatan.replaceChildren();
      recipeDetailVatanSection.hidden = true;
    }
  }
  if (recipeDetailSteps) {
    recipeDetailSteps.replaceChildren(makeElement("li", "recipe-translating-state", "Translating..."));
  }
  if (recipeDetailNoteBox && recipeDetailNote) {
    if (recipe.note) {
      recipeDetailNote.textContent = "Translating...";
      recipeDetailNoteBox.hidden = false;
    } else {
      recipeDetailNote.textContent = "";
      recipeDetailNoteBox.hidden = true;
    }
  }
}

function getStaticRecipeTranslation(recipe, lang) {
  const isEn = lang === "en";
  const staticIngredients = isEn ? recipe.ingredientsEn : recipe.ingredientsHi;
  const staticVatan = isEn ? recipe.vatanEn : recipe.vatanHi;
  const staticSteps = isEn ? recipe.stepsEn : recipe.stepsHi;
  const staticNote = isEn ? recipe.noteEn : recipe.noteHi;

  const hasIngredients = Array.isArray(staticIngredients) && staticIngredients.length > 0;
  const hasVatan = !Array.isArray(recipe.vatanSteps) || recipe.vatanSteps.length === 0
    || (Array.isArray(staticVatan) && staticVatan.length > 0);
  const hasSteps = Array.isArray(staticSteps) && staticSteps.length > 0;
  const hasNote = !recipe.note || Boolean(staticNote);

  return {
    isComplete: hasIngredients && hasVatan && hasSteps && hasNote,
    ingredients: hasIngredients ? staticIngredients : null,
    vatanSteps: Array.isArray(staticVatan) && staticVatan.length > 0 ? staticVatan : null,
    steps: hasSteps ? staticSteps : null,
    note: staticNote || ""
  };
}

function splitTextIntoTranslationChunks(lines, maxChars = 420) {
  const chunks = [];
  let current = [];
  let currentLen = 0;

  lines.forEach((line) => {
    const clean = String(line || "").trim();
    if (!clean) return;
    if (current.length > 0 && currentLen + clean.length + 1 > maxChars) {
      chunks.push(current.join("\n"));
      current = [clean];
      currentLen = clean.length;
    } else {
      current.push(clean);
      currentLen += (current.length > 1 ? 1 : 0) + clean.length;
    }
  });

  if (current.length > 0) {
    chunks.push(current.join("\n"));
  }
  return chunks;
}

async function fetchTranslatedChunk(text, targetLang) {
  const clean = String(text || "").trim();
  if (!clean) return "";

  try {
    const googleUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=mr&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(clean)}`;
    const response = await fetch(googleUrl);
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const joined = data[0]
          .map((segment) => (Array.isArray(segment) && typeof segment[0] === "string" ? segment[0] : ""))
          .join("")
          .trim();
        if (joined) return joined;
      }
    }
  } catch (error) {
    // Fall back to MyMemory endpoint below
  }

  const myMemoryUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=${encodeURIComponent(`mr|${targetLang}`)}`;
  const fallbackResponse = await fetch(myMemoryUrl);
  if (!fallbackResponse.ok) {
    throw new Error(`Translation request failed with status ${fallbackResponse.status}`);
  }
  const fallbackData = await fallbackResponse.json();
  const translated = fallbackData && fallbackData.responseData && typeof fallbackData.responseData.translatedText === "string"
    ? fallbackData.responseData.translatedText.trim()
    : "";
  if (!translated) {
    throw new Error("Empty translation response.");
  }
  return translated;
}

async function translateRecipeLinesArray(lines, targetLang) {
  if (!Array.isArray(lines) || lines.length === 0) return [];
  const chunks = splitTextIntoTranslationChunks(lines, 420);
  const translatedChunks = await Promise.all(chunks.map((chunk) => fetchTranslatedChunk(chunk, targetLang)));
  return translatedChunks
    .flatMap((chunkText) => String(chunkText || "").split(/\r?\n/))
    .map((line) => line.trim())
    .filter(Boolean);
}

async function fetchAndCacheRecipeTranslation(recipe, lang, sourceSig) {
  const cacheKey = `${recipe.id}:${lang}`;
  const inFlightKey = `${cacheKey}:${sourceSig}`;
  if (recipeTranslationInFlight.has(inFlightKey)) {
    return recipeTranslationInFlight.get(inFlightKey);
  }

  const task = (async () => {
    const staticData = getStaticRecipeTranslation(recipe, lang);
    const defaultTitle = lang === "en"
      ? (recipe.titleEn || recipe.titleMr)
      : (recipe.titleHi || "");
    const [title, ingredients, vatanSteps, steps, note] = await Promise.all([
      defaultTitle
        ? Promise.resolve(defaultTitle)
        : (recipe.titleMr ? fetchTranslatedChunk(recipe.titleMr, lang) : Promise.resolve("")),
      staticData.ingredients
        ? Promise.resolve(staticData.ingredients)
        : translateRecipeLinesArray(recipe.ingredients, lang),
      staticData.vatanSteps
        ? Promise.resolve(staticData.vatanSteps)
        : translateRecipeLinesArray(recipe.vatanSteps, lang),
      staticData.steps
        ? Promise.resolve(staticData.steps)
        : translateRecipeLinesArray(recipe.steps, lang),
      staticData.note
        ? Promise.resolve(staticData.note)
        : (recipe.note ? fetchTranslatedChunk(recipe.note, lang) : Promise.resolve(""))
    ]);

    const translatedPayload = {
      sourceSig,
      title: title || (lang === "en" ? recipe.titleEn : recipe.titleMr),
      ingredients,
      vatanSteps,
      steps,
      note
    };
    recipeTranslationCache[cacheKey] = translatedPayload;
    persistRecipeTranslationCache();
    return translatedPayload;
  })();

  recipeTranslationInFlight.set(inFlightKey, task);
  try {
    return await task;
  } finally {
    recipeTranslationInFlight.delete(inFlightKey);
  }
}

async function applyRecipeDetailLanguage(recipe, lang = currentRecipeLang, { instantIndicator = false } = {}) {
  if (!recipe) return;
  const targetLang = VALID_RECIPE_LANGS.has(lang) ? lang : "mr";
  currentRecipeLang = targetLang;
  saveRecipeLang(targetLang);

  activeRecipeTranslationToken += 1;
  const requestToken = activeRecipeTranslationToken;
  updateRecipeLangUI(targetLang, { instant: instantIndicator });

  if (targetLang === "mr") {
    renderRecipeTranslatedContent(recipe, {
      ingredients: recipe.ingredients,
      vatanSteps: recipe.vatanSteps,
      steps: recipe.steps,
      note: recipe.note
    });
    return;
  }

  const staticData = getStaticRecipeTranslation(recipe, targetLang);
  if (staticData.isComplete) {
    renderRecipeTranslatedContent(recipe, {
      ingredients: staticData.ingredients,
      vatanSteps: staticData.vatanSteps || [],
      steps: staticData.steps,
      note: staticData.note
    });
    return;
  }

  const cacheKey = `${recipe.id}:${targetLang}`;
  const sourceSig = getRecipeTranslationSourceSig(recipe);
  const cached = recipeTranslationCache[cacheKey];
  if (cached && cached.sourceSig === sourceSig) {
    renderRecipeTranslatedContent(recipe, {
      ingredients: staticData.ingredients || cached.ingredients,
      vatanSteps: staticData.vatanSteps || cached.vatanSteps,
      steps: staticData.steps || cached.steps,
      note: staticData.note || cached.note
    });
    return;
  }

  renderRecipeTranslatingState(recipe);
  try {
    const translated = await fetchAndCacheRecipeTranslation(recipe, targetLang, sourceSig);
    if (
      requestToken !== activeRecipeTranslationToken ||
      activeRecipeDetailId !== recipe.id ||
      currentRecipeLang !== targetLang
    ) {
      return;
    }
    renderRecipeTranslatedContent(recipe, translated);
  } catch (error) {
    console.warn("Could not translate recipe automatically.", error);
    if (
      requestToken !== activeRecipeTranslationToken ||
      activeRecipeDetailId !== recipe.id ||
      currentRecipeLang !== targetLang
    ) {
      return;
    }
    renderRecipeTranslatedContent(recipe, {
      ingredients: staticData.ingredients || recipe.ingredients,
      vatanSteps: staticData.vatanSteps || recipe.vatanSteps,
      steps: staticData.steps || recipe.steps,
      note: staticData.note || recipe.note
    });
    showStoreToast("Translation unavailable offline. Showing Marathi.");
  }
}

function openRecipeDetailModal(recipeId, sourceCardEl = null) {
  if (!recipeDetailModal) return;
  const recipe = recipesList.find((item) => item.id === String(recipeId));
  if (!recipe) return;

  if (recipeDetailCleanupTimer) {
    clearTimeout(recipeDetailCleanupTimer);
    recipeDetailCleanupTimer = null;
  }

  let cardEl = sourceCardEl;
  if (!cardEl && recipesGrid) {
    cardEl = [...recipesGrid.querySelectorAll(".recipe-card")]
      .find((el) => el.dataset.recipeId === String(recipe.id)) || null;
  }
  const startRect = cardEl ? cardEl.getBoundingClientRect() : null;
  activeRecipeDetailFlip = {
    cardEl,
    startRect,
    isClosing: false
  };

  activeRecipeDetailId = recipe.id;
  const linked = resolveRecipeLinkedProduct(recipe);

  bindRecipeImageFallback(
    recipeDetailImg,
    getRecipeImageSrc(recipe),
    `${recipe.titleMr} - ${recipe.titleEn}`
  );
  if (recipeDetailCategory) {
    const isNonVeg = recipe.category === "Non-Veg";
    const labelText = isNonVeg ? "Non-Veg" : "Veg";
    recipeDetailCategory.className = `diet-badge ${isNonVeg ? "diet-non-veg" : "diet-veg"} recipe-detail-category-badge`;
    const icon = makeElement("span", "diet-icon");
    icon.setAttribute("aria-hidden", "true");
    icon.append(makeElement("span", "diet-dot"));
    recipeDetailCategory.replaceChildren(icon, makeElement("span", "", labelText));
  }
  if (recipeDetailTime) {
    if (recipe.prepTime) {
      recipeDetailTime.textContent = recipe.prepTime;
      recipeDetailTime.hidden = false;
    } else {
      recipeDetailTime.textContent = "";
      recipeDetailTime.hidden = true;
    }
  }
  if (recipeDetailServings) {
    if (recipe.servings) {
      recipeDetailServings.textContent = recipe.servings;
      recipeDetailServings.hidden = false;
    } else {
      recipeDetailServings.textContent = "";
      recipeDetailServings.hidden = true;
    }
  }
  if (recipeDetailSpice) {
    if (recipe.spiceLevel) {
      recipeDetailSpice.textContent = recipe.spiceLevel;
      recipeDetailSpice.hidden = false;
    } else {
      recipeDetailSpice.textContent = "";
      recipeDetailSpice.hidden = true;
    }
  }
  if (recipeDetailMeta) {
    recipeDetailMeta.hidden = !(recipe.prepTime || recipe.servings || recipe.spiceLevel);
  }
  if (recipeDetailMasalaBadge) recipeDetailMasalaBadge.textContent = linked.badgeLabel;
  if (recipeDetailTitle) recipeDetailTitle.textContent = recipe.titleMr;
  if (recipeDetailEnTitle) {
    const showEn = Boolean(recipe.titleEn && recipe.titleEn !== recipe.titleMr);
    recipeDetailEnTitle.textContent = showEn ? recipe.titleEn : "";
    recipeDetailEnTitle.hidden = !showEn;
  }

  void applyRecipeDetailLanguage(recipe, currentRecipeLang, { instantIndicator: true });

  recipeDetailModal.classList.remove("is-open");
  if (recipeDetailCard) {
    recipeDetailCard.style.transition = "none";
    recipeDetailCard.style.transform = "";
    recipeDetailCard.style.opacity = "";
  }
  recipeDetailModal.hidden = false;
  syncRecipeDetailPackControl();
  moveRecipeLangIndicator(getActiveRecipeLangButton(), true);
  requestAnimationFrame(() => moveRecipeLangIndicator(getActiveRecipeLangButton(), true));
  if (recipeDetailCard) {
    recipeDetailCard.scrollTop = 0;
  }

  if (!recipeDetailCard || !startRect || prefersReducedMotion() || !startRect.width || !startRect.height) {
    if (recipeDetailCard) {
      recipeDetailCard.style.transition = "";
    }
    recipeDetailModal.classList.add("is-open");
    if (recipeDetailCloseBtn) {
      recipeDetailCloseBtn.focus({ preventScroll: true });
    }
    return;
  }

  const endRect = recipeDetailCard.getBoundingClientRect();
  const scaleX = endRect.width > 0 ? startRect.width / endRect.width : 0.45;
  const scaleY = endRect.height > 0 ? startRect.height / endRect.height : 0.45;
  const translateX = (startRect.left + startRect.width / 2) - (endRect.left + endRect.width / 2);
  const translateY = (startRect.top + startRect.height / 2) - (endRect.top + endRect.height / 2);

  recipeDetailCard.style.transformOrigin = "center";
  recipeDetailCard.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})`;
  recipeDetailCard.style.opacity = "0.75";
  void recipeDetailCard.offsetWidth;

  requestAnimationFrame(() => {
    if (!recipeDetailModal || recipeDetailModal.hidden || (activeRecipeDetailFlip && activeRecipeDetailFlip.isClosing)) return;
    recipeDetailCard.style.transition = "transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease";
    recipeDetailCard.style.transform = "none";
    recipeDetailCard.style.opacity = "1";
    recipeDetailModal.classList.add("is-open");

    const onOpenEnd = (event) => {
      if (event.target !== recipeDetailCard || event.propertyName !== "transform") return;
      recipeDetailCard.removeEventListener("transitionend", onOpenEnd);
      if (activeRecipeDetailFlip && !activeRecipeDetailFlip.isClosing) {
        recipeDetailCard.style.transition = "";
        recipeDetailCard.style.transform = "";
        recipeDetailCard.style.opacity = "";
      }
    };
    recipeDetailCard.addEventListener("transitionend", onOpenEnd);
  });

  if (recipeDetailCloseBtn) {
    recipeDetailCloseBtn.focus({ preventScroll: true });
  }
}

function closeRecipeDetailModal() {
  if (!recipeDetailModal || recipeDetailModal.hidden) return;
  if (activeRecipeDetailFlip && activeRecipeDetailFlip.isClosing) return;

  if (activeRecipeDetailFlip) {
    activeRecipeDetailFlip.isClosing = true;
  }

  let targetRect = activeRecipeDetailFlip ? activeRecipeDetailFlip.startRect : null;
  if (activeRecipeDetailFlip && activeRecipeDetailFlip.cardEl && activeRecipeDetailFlip.cardEl.isConnected) {
    const liveRect = activeRecipeDetailFlip.cardEl.getBoundingClientRect();
    if (liveRect.width > 0 && liveRect.height > 0) {
      targetRect = liveRect;
    }
  }

  recipeDetailModal.classList.remove("is-open");

  if (!recipeDetailCard || !targetRect || prefersReducedMotion() || !targetRect.width || !targetRect.height) {
    finalizeRecipeDetailClose();
    return;
  }

  const endRect = recipeDetailCard.getBoundingClientRect();
  const scaleX = endRect.width > 0 ? targetRect.width / endRect.width : 0.45;
  const scaleY = endRect.height > 0 ? targetRect.height / endRect.height : 0.45;
  const translateX = (targetRect.left + targetRect.width / 2) - (endRect.left + endRect.width / 2);
  const translateY = (targetRect.top + targetRect.height / 2) - (endRect.top + endRect.height / 2);

  recipeDetailCard.style.transition = "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease";
  recipeDetailCard.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})`;
  recipeDetailCard.style.opacity = "0";

  const onCloseEnd = (event) => {
    if (event.target !== recipeDetailCard || event.propertyName !== "transform") return;
    recipeDetailCard.removeEventListener("transitionend", onCloseEnd);
    finalizeRecipeDetailClose();
  };
  recipeDetailCard.addEventListener("transitionend", onCloseEnd);
  recipeDetailCleanupTimer = setTimeout(() => {
    recipeDetailCard.removeEventListener("transitionend", onCloseEnd);
    finalizeRecipeDetailClose();
  }, 340);
}

function populateRecipeProductOptions(selectedBaseId = "") {
  if (!recipeInputProduct) return;
  const seenBaseIds = new Set();
  recipeInputProduct.replaceChildren();

  products.forEach((product) => {
    if (!product.baseId || seenBaseIds.has(product.baseId)) return;
    seenBaseIds.add(product.baseId);
    const option = document.createElement("option");
    option.value = product.baseId;
    option.textContent = product.englishName && product.englishName !== product.name
      ? `${product.name} (${product.englishName})`
      : product.name;
    recipeInputProduct.append(option);
  });

  if (selectedBaseId && seenBaseIds.has(selectedBaseId)) {
    recipeInputProduct.value = selectedBaseId;
  } else if (recipeInputProduct.options.length > 0) {
    recipeInputProduct.selectedIndex = 0;
  }
}

function openRecipeFormModal(mode, recipeId = null) {
  if (!recipeFormModal || !recipeForm || !isOwnerMode) return;
  if (recipeFormError) {
    recipeFormError.textContent = "";
    recipeFormError.hidden = true;
  }

  if (mode === "edit" && recipeId) {
    const existing = recipesList.find((item) => item.id === String(recipeId));
    if (!existing) return;
    editingRecipeId = existing.id;
    const linked = resolveRecipeLinkedProduct(existing);
    if (recipeFormTitle) recipeFormTitle.textContent = "Edit Recipe";
    if (recipeInputMarathi) recipeInputMarathi.value = existing.titleMr;
    if (recipeInputEnglish) recipeInputEnglish.value = existing.titleEn;
    if (recipeInputCategory) recipeInputCategory.value = existing.category;
    if (recipeInputPreptime) recipeInputPreptime.value = existing.prepTime || "";
    if (recipeInputServings) recipeInputServings.value = existing.servings || "";
    if (recipeInputSpice) recipeInputSpice.value = existing.spiceLevel || "";
    populateRecipeProductOptions(existing.linkedProductBaseId || (linked.baseProduct ? linked.baseProduct.baseId : ""));
    if (recipeInputImage) recipeInputImage.value = existing.dishImage || existing.image || "";
    if (recipeInputIngredients) recipeInputIngredients.value = existing.ingredients.join("\n");
    if (recipeInputVatan) recipeInputVatan.value = (existing.vatanSteps || []).join("\n");
    if (recipeInputSteps) recipeInputSteps.value = existing.steps.join("\n");
    if (recipeInputNote) recipeInputNote.value = existing.note || "";
  } else {
    editingRecipeId = null;
    if (recipeFormTitle) recipeFormTitle.textContent = "Add Recipe";
    recipeForm.reset();
    if (recipeInputCategory) recipeInputCategory.value = "Veg";
    if (recipeInputPreptime) recipeInputPreptime.value = "";
    if (recipeInputServings) recipeInputServings.value = "";
    if (recipeInputSpice) recipeInputSpice.value = "";
    if (recipeInputVatan) recipeInputVatan.value = "";
    if (recipeInputNote) recipeInputNote.value = "";
    populateRecipeProductOptions("");
  }

  recipeFormModal.classList.remove("is-open");
  recipeFormModal.hidden = false;
  if (prefersReducedMotion()) {
    recipeFormModal.classList.add("is-open");
  } else {
    requestAnimationFrame(() => {
      if (recipeFormModal && !recipeFormModal.hidden) {
        recipeFormModal.classList.add("is-open");
      }
    });
  }
  if (recipeInputMarathi) {
    recipeInputMarathi.focus({ preventScroll: true });
  }
}

function closeRecipeFormModal() {
  if (!recipeFormModal || recipeFormModal.hidden) return;
  recipeFormModal.classList.remove("is-open");
  recipeFormModal.hidden = true;
  editingRecipeId = null;
}

function readVisibleRecipeModalContent(recipe, lang) {
  const isTranslatingList = (listEl) => !listEl || Boolean(listEl.querySelector(".recipe-translating-state"));
  const readListLines = (listEl) => [...listEl.querySelectorAll("li")]
    .map((li) => String(li.textContent || "").trim())
    .filter(Boolean);

  if (isTranslatingList(recipeDetailIngredients) || isTranslatingList(recipeDetailSteps)) {
    return null;
  }

  const ingredients = readListLines(recipeDetailIngredients);
  const steps = readListLines(recipeDetailSteps);
  if (ingredients.length === 0 || steps.length === 0) {
    return null;
  }

  let vatanSteps = [];
  if (recipeDetailVatanSection && !recipeDetailVatanSection.hidden && recipeDetailVatan && !isTranslatingList(recipeDetailVatan)) {
    vatanSteps = readListLines(recipeDetailVatan);
  }

  let note = "";
  if (recipeDetailNoteBox && !recipeDetailNoteBox.hidden && recipeDetailNote) {
    const visibleNote = String(recipeDetailNote.textContent || "").trim();
    if (visibleNote && visibleNote !== "Translating...") {
      note = visibleNote;
    }
  }

  const fallbackTitle = lang === "en"
    ? (recipe.titleEn || recipe.titleMr)
    : (recipe.titleHi || recipe.titleMr);

  return {
    title: fallbackTitle,
    ingredients,
    vatanSteps,
    steps,
    note
  };
}

function getReadyRecipeContentForLang(recipe, lang) {
  if (lang === "mr") {
    return {
      title: recipe.titleMr || recipe.titleEn,
      ingredients: recipe.ingredients,
      vatanSteps: recipe.vatanSteps,
      steps: recipe.steps,
      note: recipe.note
    };
  }

  const staticData = getStaticRecipeTranslation(recipe, lang);
  if (staticData.isComplete) {
    return {
      title: lang === "en" ? (recipe.titleEn || recipe.titleMr) : (recipe.titleHi || recipe.titleMr),
      ingredients: staticData.ingredients,
      vatanSteps: staticData.vatanSteps || [],
      steps: staticData.steps,
      note: staticData.note
    };
  }

  const cacheKey = `${recipe.id}:${lang}`;
  const sourceSig = getRecipeTranslationSourceSig(recipe);
  const cached = recipeTranslationCache[cacheKey];
  if (cached && cached.sourceSig === sourceSig) {
    return {
      title: cached.title || (lang === "en" ? (recipe.titleEn || recipe.titleMr) : (recipe.titleHi || recipe.titleMr)),
      ingredients: staticData.ingredients || cached.ingredients,
      vatanSteps: staticData.vatanSteps || cached.vatanSteps,
      steps: staticData.steps || cached.steps,
      note: staticData.note || cached.note
    };
  }

  return null;
}

function formatLocalizedRecipeNoteLine(rawNote, lang, noteLabel) {
  const clean = String(rawNote || "").trim();
  if (!clean) return "";
  if (lang === "en") {
    const stripped = clean.replace(/^(note|tip)\s*:\s*/i, "").trim();
    return `${noteLabel}: ${stripped || clean}`;
  }
  if (lang === "hi") {
    const stripped = clean.replace(/^(सूचना|सुझाव|नोट|टिप्पणी)\s*:\s*/i, "").trim();
    return `${noteLabel}: ${stripped || clean}`;
  }
  if (/^(सूचना|टीप|विशेष नोंद)\s*:/i.test(clean)) {
    return clean;
  }
  return `${noteLabel}: ${clean}`;
}

function buildRecipeWhatsAppShareText(recipe, linked, lang = currentRecipeLang, localizedContent = null) {
  const activeLang = VALID_RECIPE_LANGS.has(lang) ? lang : "mr";
  const labels = RECIPE_SECTION_HEADINGS[activeLang] || RECIPE_SECTION_HEADINGS.mr;
  const content = localizedContent || getReadyRecipeContentForLang(recipe, activeLang) || readVisibleRecipeModalContent(recipe, activeLang) || {
    title: activeLang === "en" ? (recipe.titleEn || recipe.titleMr) : recipe.titleMr,
    ingredients: recipe.ingredients,
    vatanSteps: recipe.vatanSteps,
    steps: recipe.steps,
    note: recipe.note
  };

  const orderUrl = (window.location.origin && window.location.origin !== "null")
    ? window.location.origin
    : window.location.href.split("#")[0];
  const displayTitle = String(content.title || recipe.titleMr || recipe.titleEn || "").trim();
  const masalaDisplayName = activeLang === "en" && linked.baseProduct && linked.baseProduct.englishName
    ? linked.baseProduct.englishName
    : linked.badgeLabel;

  const parts = [
    `*${labels.recipePrefix}: ${displayTitle}*`,
    `${labels.requiredMasala}: ${masalaDisplayName}`,
    "",
    `*${labels.ingredients}:*`,
    (content.ingredients || []).map((item) => `- ${item}`).join("\n")
  ];

  if (Array.isArray(content.vatanSteps) && content.vatanSteps.length > 0) {
    parts.push("", `*${labels.vatan}:*`, content.vatanSteps.map((line) => `- ${line}`).join("\n"));
  }

  parts.push(
    "",
    `*${labels.steps}:*`,
    (content.steps || []).map((step, idx) => `${idx + 1}. ${step}`).join("\n")
  );

  const formattedNote = formatLocalizedRecipeNoteLine(content.note, activeLang, labels.note);
  if (formattedNote) {
    parts.push("", formattedNote);
  }

  parts.push("", `${labels.order}: ${orderUrl}`);
  return parts.join("\n");
}

function setupRecipesVoiceSearch() {
  if (!recipesVoiceBtn || !recipesSearchInput) return;
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    recipesVoiceBtn.hidden = true;
    return;
  }

  let recognition = null;
  let isListening = false;

  const resetVoice = () => {
    isListening = false;
    recipesVoiceBtn.classList.remove("is-listening");
    recipesVoiceBtn.setAttribute("aria-label", "Search recipes by voice");
  };

  recipesVoiceBtn.addEventListener("click", () => {
    if (isListening && recognition) {
      recognition.stop();
      resetVoice();
      return;
    }

    try {
      recognition = new SpeechRecognition();
      recognition.lang = "en-IN";
      recognition.interimResults = false;
      recognition.maxAlternatives = 3;

      recognition.onstart = () => {
        isListening = true;
        recipesVoiceBtn.classList.add("is-listening");
        recipesVoiceBtn.setAttribute("aria-label", "Listening for recipe search");
      };

      recognition.onresult = (event) => {
        const result = event.results && event.results[0];
        const transcript = result && result[0] ? String(result[0].transcript || "").trim() : "";
        if (!transcript) return;
        recipesSearchInput.value = transcript;
        recipeSearchQuery = transcript;
        syncRecipeSearchClearButton();
        renderRecipesGrid();
      };

      recognition.onerror = () => {
        resetVoice();
      };

      recognition.onend = () => {
        resetVoice();
      };

      recognition.start();
    } catch (error) {
      console.warn("Voice search could not start in Recipes.", error);
      resetVoice();
    }
  });
}

function initRecipesFeature() {
  if (openRecipesBtn) {
    openRecipesBtn.addEventListener("click", openRecipesOverlay);
  }
  if (menuRecipesBtn) {
    menuRecipesBtn.addEventListener("click", openRecipesOverlay);
  }
  if (footerRecipesBtn) {
    footerRecipesBtn.addEventListener("click", openRecipesOverlay);
  }
  if (recipesBackBtn) {
    recipesBackBtn.addEventListener("click", closeRecipesOverlay);
  }
  if (recipesAddBtn) {
    recipesAddBtn.addEventListener("click", () => openRecipeFormModal("add"));
  }
  if (recipesCartBtn) {
    recipesCartBtn.addEventListener("click", openCartDialog);
  }
  if (recipesSearchInput) {
    recipesSearchInput.addEventListener("input", (event) => {
      recipeSearchQuery = event.target.value || "";
      syncRecipeSearchClearButton();
      renderRecipesGrid();
    });
  }
  if (recipesSearchClear && recipesSearchInput) {
    recipesSearchClear.addEventListener("click", () => {
      recipesSearchInput.value = "";
      recipeSearchQuery = "";
      syncRecipeSearchClearButton();
      renderRecipesGrid();
      recipesSearchInput.focus({ preventScroll: true });
    });
  }
  setupRecipesVoiceSearch();
  syncRecipeSearchClearButton();

  if (recipesFilterBar) {
    recipesFilterBar.addEventListener("click", (event) => {
      const pill = event.target.closest("button[data-recipe-category]");
      if (!pill) return;
      const nextCategory = pill.dataset.recipeCategory || "all";
      if (nextCategory === activeRecipeCategory) return;

      activeRecipeCategory = nextCategory;
      recipesFilterBar.querySelectorAll("button[data-recipe-category]").forEach((btn) => {
        const isActive = btn === pill;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
      moveRecipeFilterIndicator(pill, false);

      const useViewTransition =
        typeof document.startViewTransition === "function" &&
        !prefersReducedMotion();

      if (useViewTransition) {
        document.startViewTransition(() => renderRecipesGrid({ skipIndicatorMove: true }));
      } else {
        renderRecipesGrid({ skipIndicatorMove: true });
      }
    });
  }

  window.addEventListener("resize", () => {
    moveRecipeFilterIndicator(getActiveRecipeFilterPill(), true);
    if (recipeDetailModal && !recipeDetailModal.hidden) {
      moveRecipeLangIndicator(getActiveRecipeLangButton(), true);
    }
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      moveRecipeFilterIndicator(getActiveRecipeFilterPill(), true);
      if (recipeDetailModal && !recipeDetailModal.hidden) {
        moveRecipeLangIndicator(getActiveRecipeLangButton(), true);
      }
    });
  }

  if (recipesGrid) {
    recipesGrid.addEventListener("click", async (event) => {
      const addMasalaBtn = event.target.closest("button[data-recipe-add-masala]");
      if (addMasalaBtn) {
        event.stopPropagation();
        const targetRecipe = recipesList.find((item) => item.id === String(addMasalaBtn.dataset.recipeAddMasala || ""));
        addRecipeMasalaToCart(targetRecipe);
        return;
      }

      const editBtn = event.target.closest("button[data-recipe-edit]");
      if (editBtn && isOwnerMode) {
        event.stopPropagation();
        openRecipeFormModal("edit", editBtn.dataset.recipeEdit);
        return;
      }

      const removeBtn = event.target.closest("button[data-recipe-remove]");
      if (removeBtn && isOwnerMode) {
        event.stopPropagation();
        const targetId = String(removeBtn.dataset.recipeRemove || "");
        const target = recipesList.find((item) => item.id === targetId);
        if (!target) return;
        if (!window.confirm(`Remove "${target.titleMr}" from Recipes?`)) return;
        const nextList = recipesList.filter((item) => item.id !== targetId);
        try {
          await persistRecipesList(nextList);
          renderRecipesGrid();
          showStoreToast("Recipe removed", { checkIcon: true });
        } catch (error) {
          console.error("Failed to remove recipe.", error);
          showStoreToast("Could not remove recipe from Firestore.");
        }
        return;
      }

      const card = event.target.closest(".recipe-card");
      if (card && card.dataset.recipeId) {
        openRecipeDetailModal(card.dataset.recipeId, card);
      }
    });

    recipesGrid.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (event.target.closest("button")) return;
      const card = event.target.closest(".recipe-card");
      if (card && card.dataset.recipeId) {
        event.preventDefault();
        openRecipeDetailModal(card.dataset.recipeId, card);
      }
    });
  }

  if (recipeModalClose) {
    recipeModalClose.addEventListener("click", closeRecipeDetailModal);
  }
  if (recipeLangSwitch) {
    recipeLangSwitch.addEventListener("click", (event) => {
      const btn = event.target.closest(".lang-pill[data-lang]");
      if (!btn) return;
      const nextLang = btn.dataset.lang || "mr";
      const recipe = recipesList.find((item) => item.id === activeRecipeDetailId);
      if (!recipe) {
        currentRecipeLang = VALID_RECIPE_LANGS.has(nextLang) ? nextLang : "mr";
        saveRecipeLang(currentRecipeLang);
        updateRecipeLangUI(currentRecipeLang, { instant: false });
        return;
      }
      if (nextLang === currentRecipeLang) {
        moveRecipeLangIndicator(btn, false);
        return;
      }
      void applyRecipeDetailLanguage(recipe, nextLang, { instantIndicator: false });
    });
  }
  if (recipeDetailCloseBtn) {
    recipeDetailCloseBtn.addEventListener("click", closeRecipeDetailModal);
  }
  if (recipeDetailModal) {
    recipeDetailModal.addEventListener("click", (event) => {
      if (event.target === recipeDetailModal) {
        closeRecipeDetailModal();
      }
    });
  }

  if (recipeAddMasalaBtn) {
    recipeAddMasalaBtn.addEventListener("click", () => {
      const recipe = recipesList.find((item) => item.id === activeRecipeDetailId);
      addRecipeMasalaToCart(recipe);
    });
  }
  if (recipePackDecBtn) {
    recipePackDecBtn.addEventListener("click", () => {
      const recipe = recipesList.find((item) => item.id === activeRecipeDetailId);
      changeRecipeMasalaQuantity(recipe, -1);
    });
  }
  if (recipePackIncBtn) {
    recipePackIncBtn.addEventListener("click", () => {
      const recipe = recipesList.find((item) => item.id === activeRecipeDetailId);
      changeRecipeMasalaQuantity(recipe, 1);
    });
  }

  if (recipeShareWhatsappBtn) {
    recipeShareWhatsappBtn.addEventListener("click", async () => {
      const recipe = recipesList.find((item) => item.id === activeRecipeDetailId);
      if (!recipe) return;
      const linked = resolveRecipeLinkedProduct(recipe);
      const targetLang = VALID_RECIPE_LANGS.has(currentRecipeLang) ? currentRecipeLang : "mr";
      let shareContent = getReadyRecipeContentForLang(recipe, targetLang);

      if (!shareContent && targetLang !== "mr") {
        const originalBtnText = recipeShareWhatsappBtn.textContent;
        recipeShareWhatsappBtn.disabled = true;
        try {
          shareContent = await fetchAndCacheRecipeTranslation(
            recipe,
            targetLang,
            getRecipeTranslationSourceSig(recipe)
          );
        } catch (error) {
          shareContent = readVisibleRecipeModalContent(recipe, targetLang);
        } finally {
          recipeShareWhatsappBtn.disabled = false;
          if (recipeShareWhatsappBtn.textContent === originalBtnText) {
            updateRecipeLangUI(currentRecipeLang, { instant: true });
          }
        }
      }

      if (!shareContent) {
        shareContent = readVisibleRecipeModalContent(recipe, targetLang);
      }

      const messageText = buildRecipeWhatsAppShareText(recipe, linked, targetLang, shareContent);
      const waUrl = `https://wa.me/?text=${encodeURIComponent(messageText)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  if (recipeFormCloseBtn) {
    recipeFormCloseBtn.addEventListener("click", closeRecipeFormModal);
  }
  if (recipeFormCancelBtn) {
    recipeFormCancelBtn.addEventListener("click", closeRecipeFormModal);
  }
  if (recipeFormModal) {
    recipeFormModal.addEventListener("click", (event) => {
      if (event.target === recipeFormModal) {
        closeRecipeFormModal();
      }
    });
  }

  if (recipeForm) {
    recipeForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!isOwnerMode) return;

      const titleMr = recipeInputMarathi ? recipeInputMarathi.value.trim() : "";
      const titleEn = recipeInputEnglish ? recipeInputEnglish.value.trim() : "";
      const category = recipeInputCategory ? recipeInputCategory.value : "Veg";
      const prepTime = recipeInputPreptime ? recipeInputPreptime.value.trim() : "";
      const servings = recipeInputServings ? recipeInputServings.value.trim() : "";
      const spiceLevel = recipeInputSpice ? recipeInputSpice.value.trim() : "";
      const linkedProductBaseId = recipeInputProduct ? recipeInputProduct.value.trim() : "";
      const image = recipeInputImage ? recipeInputImage.value.trim() : "";
      const ingredients = recipeInputIngredients
        ? recipeInputIngredients.value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
        : [];
      const vatanSteps = recipeInputVatan
        ? recipeInputVatan.value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
        : [];
      const steps = recipeInputSteps
        ? recipeInputSteps.value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
        : [];
      const note = recipeInputNote ? recipeInputNote.value.trim() : "";

      if (!titleMr || !titleEn || !linkedProductBaseId || ingredients.length === 0 || steps.length === 0) {
        if (recipeFormError) {
          recipeFormError.textContent = "Please fill Marathi & English title, linked product, ingredients, and cooking steps.";
          recipeFormError.hidden = false;
        }
        return;
      }

      if (recipeFormError) {
        recipeFormError.textContent = "";
        recipeFormError.hidden = true;
      }

      const linkedMatch = products.find((item) => item.baseId === linkedProductBaseId);
      const masalaName = linkedMatch ? linkedMatch.name : "";
      const resolvedId = editingRecipeId || `recipe-${buildSlug(titleEn || titleMr, "dish")}-${Date.now().toString(36)}`;
      const entry = normalizeRecipeEntry({
        id: resolvedId,
        titleMr,
        titleEn,
        category,
        prepTime,
        servings,
        spiceLevel,
        linkedProductBaseId,
        masalaName,
        dishImage: image,
        image,
        ingredients,
        vatanSteps,
        steps,
        note
      });

      if (!entry) return;
      if (recipeFormSubmitBtn) recipeFormSubmitBtn.disabled = true;

      try {
        const nextList = editingRecipeId
          ? recipesList.map((item) => (item.id === editingRecipeId ? entry : item))
          : [entry, ...recipesList];
        await persistRecipesList(nextList);
        closeRecipeFormModal();
        renderRecipesGrid();
        showStoreToast("Recipe saved", { checkIcon: true });
      } catch (error) {
        console.error("Failed to save recipe.", error);
        if (recipeFormError) {
          recipeFormError.textContent = error.message || "Could not save recipe to Firestore.";
          recipeFormError.hidden = false;
        }
      } finally {
        if (recipeFormSubmitBtn) recipeFormSubmitBtn.disabled = false;
      }
    });
  }

  updateRecipeLangUI(currentRecipeLang, { instant: true });
  renderCart();
  renderRecipesGrid();
}

initRecipesFeature();

function extractTenDigitIndianPhone(rawValue) {
  const cleaned = String(rawValue || "").trim();
  if (!cleaned) return "";
  let stripped = cleaned.replace(/[\s\-()]+/g, "").replace(/^\+/, "");
  if (stripped.length === 11 && stripped.startsWith("0")) {
    stripped = stripped.slice(1);
  } else if (stripped.length === 12 && stripped.startsWith("91")) {
    stripped = stripped.slice(2);
  }
  if (/^[6-9]\d{9}$/.test(stripped)) {
    return stripped;
  }
  const digits = cleaned.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("0") && /^[6-9]\d{9}$/.test(digits.slice(1))) {
    return digits.slice(1);
  }
  if (digits.length === 12 && digits.startsWith("91") && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  if (/^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  return "";
}

function extractIndianMobileFromText(...candidates) {
  for (const candidate of candidates) {
    const text = String(candidate || "").trim();
    if (!text) continue;
    const match = text.match(/(\+?91[\s-]?)?([6-9]\d{9})/);
    if (match && match[2]) {
      return match[2];
    }
  }
  return "";
}

function normalizeCrmWhatsAppPhone(rawValue) {
  const tenDigit = extractTenDigitIndianPhone(rawValue);
  if (tenDigit) return `91${tenDigit}`;
  const cleaned = String(rawValue || "").trim();
  if (!cleaned) return "";
  const digits = cleaned.replace(/[\s\-()]+/g, "").replace(/^\+/, "").replace(/^0+/, "").replace(/\D/g, "");
  if (digits.length >= 10 && digits.length <= 15) {
    return digits;
  }
  return "";
}

function resolveCrmOrderPhone(order) {
  if (!order || typeof order !== "object") return "";
  const directCandidates = [
    order.phone,
    order.customerPhone,
    order.mobile,
    order.contact,
    order.mobileNumber
  ];
  for (const candidate of directCandidates) {
    const cleanTen = extractTenDigitIndianPhone(candidate);
    if (cleanTen) return cleanTen;
    const waIntl = normalizeCrmWhatsAppPhone(candidate);
    if (waIntl) return waIntl;
  }
  return extractIndianMobileFromText(
    order.address,
    order.notes,
    order.rawMessage,
    order.itemsSummary,
    order.summary
  );
}

function formatCrmWhatsAppUrlPhone(rawPhone) {
  const tenDigit = extractTenDigitIndianPhone(rawPhone);
  if (tenDigit) return `91${tenDigit}`;
  return normalizeCrmWhatsAppPhone(rawPhone);
}

function generateCrmOrderId() {
  const existingIds = new Set(crmOrdersList.map((order) => String(order.id || "")));
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    const candidate = `SM-${suffix}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }
  return `SM-${String(Date.now()).slice(-6)}`;
}

function parseCrmItemCount(itemsText, explicitCount = 0) {
  const numericExplicit = Number(explicitCount);
  if (Number.isFinite(numericExplicit) && numericExplicit > 0) {
    return Math.round(numericExplicit);
  }
  const clean = String(itemsText || "").trim();
  if (!clean) return 0;
  let qtySum = 0;
  const matches = clean.matchAll(/(?:^|[,\n|;]\s*)(\d+)\s*[x×]\s+/gi);
  for (const match of matches) {
    qtySum += Number(match[1]) || 0;
  }
  if (qtySum > 0) return qtySum;
  return clean.split(/[,\n]+/).map((part) => part.trim()).filter(Boolean).length;
}

function normalizeCrmStageTimestamp(val) {
  const num = Number(val);
  return Number.isFinite(num) && num > 0 ? num : null;
}

function normalizeCrmOrder(raw, fallbackIndex = 0) {
  if (!raw || typeof raw !== "object") return null;
  const customerName = String(raw.customerName || raw.name || "").trim();
  if (!customerName) return null;

  const rawId = String(raw.id || raw.crmOrderId || "").trim();
  const firestoreDocId = String(raw.firestoreDocId || raw.sourceLogId || "").trim();
  const id = rawId || (firestoreDocId ? `SM-${firestoreDocId.slice(0, 6).toUpperCase()}` : `SM-${String(1000 + fallbackIndex)}`);
  const rawStages = raw.stages && typeof raw.stages === "object" ? raw.stages : {};
  const confirmed = raw.confirmed !== undefined ? Boolean(raw.confirmed) : Boolean(rawStages.confirmed);
  const packed = confirmed && (raw.packed !== undefined ? Boolean(raw.packed) : Boolean(rawStages.packed));
  const dispatched = packed && (raw.dispatched !== undefined ? Boolean(raw.dispatched) : Boolean(rawStages.dispatched));
  const confirmedAtVal = raw.confirmedAt !== undefined ? raw.confirmedAt : rawStages.confirmedAt;
  const packedAtVal = raw.packedAt !== undefined ? raw.packedAt : rawStages.packedAt;
  const dispatchedAtVal = raw.dispatchedAt !== undefined ? raw.dispatchedAt : rawStages.dispatchedAt;
  const createdAt = Number(raw.createdAt) > 0 ? Number(raw.createdAt) : Date.now();
  const fullItemsText = String(raw.fullItemsText || raw.rawItems || "").trim();
  const itemsSummary = String(raw.itemsSummary || raw.summary || raw.items || "").trim();
  const address = String(raw.address || "").trim();
  const notes = String(raw.note || raw.notes || raw.additionalNote || "").trim();
  const rawMessage = String(raw.rawMessage || "").trim();
  const resolvedPhone = resolveCrmOrderPhone({
    phone: raw.phone,
    customerPhone: raw.customerPhone,
    mobile: raw.mobile,
    contact: raw.contact,
    mobileNumber: raw.mobileNumber,
    address,
    notes,
    rawMessage,
    itemsSummary: fullItemsText || itemsSummary
  });

  const sourceItemArrays = [raw.items, raw.cartItems, raw.products, raw.lineItems];
  const primaryItemsArray = sourceItemArrays.find((arr) => Array.isArray(arr) && arr.length > 0) || [];
  const normalizedItems = primaryItemsArray
    .map((entry) => {
      if (!entry || typeof entry !== "object") return null;
      const name = String(entry.name || entry.title || "").trim();
      if (!name) return null;
      const size = String(entry.size || entry.unit || entry.packSize || "").trim();
      const qty = Math.max(1, Math.round(Number(entry.qty || entry.quantity) || 1));
      return { name, size, unit: size, qty };
    })
    .filter(Boolean);
  const packedItemChecks = Array.isArray(raw.packedItemChecks)
    ? [...new Set(raw.packedItemChecks.map((val) => String(val)).filter((val) => val !== ""))]
    : [];

  return {
    id,
    firestoreDocId,
    sourceLogId: String(raw.sourceLogId || firestoreDocId || "").trim(),
    source: raw.source === "storefront" ? "storefront" : "manual",
    customerName,
    phone: resolvedPhone,
    items: normalizedItems,
    fullItemsText,
    itemsSummary,
    itemCount: parseCrmItemCount(fullItemsText || itemsSummary, raw.itemCount),
    totalAmount: Math.max(0, Math.round(Number(raw.totalAmount) || 0)),
    address,
    notes,
    rawMessage,
    packedItemChecks,
    createdAt,
    stages: {
      confirmed,
      confirmedAt: confirmed ? (normalizeCrmStageTimestamp(confirmedAtVal) || createdAt) : null,
      packed,
      packedAt: packed ? (normalizeCrmStageTimestamp(packedAtVal) || createdAt) : null,
      dispatched,
      dispatchedAt: dispatched ? (normalizeCrmStageTimestamp(dispatchedAtVal) || createdAt) : null
    }
  };
}

function loadCrmDeletedOrderIds() {
  try {
    const raw = localStorage.getItem(CRM_DELETED_IDS_CACHE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed.map((id) => String(id || "").trim()).filter(Boolean) : []);
  } catch (error) {
    return new Set();
  }
}

function saveCrmDeletedOrderIds() {
  try {
    localStorage.setItem(CRM_DELETED_IDS_CACHE_KEY, JSON.stringify([...crmDeletedOrderIds]));
  } catch (error) {
    // Ignore storage write errors
  }
}

function loadInitialCrmOrders() {
  try {
    const raw = localStorage.getItem(CRM_ORDERS_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set();
    const list = [];
    parsed.forEach((entry, idx) => {
      const normalized = normalizeCrmOrder(entry, idx);
      if (!normalized || seen.has(normalized.id) || crmDeletedOrderIds.has(normalized.id)) return;
      if (normalized.sourceLogId && crmDeletedOrderIds.has(normalized.sourceLogId)) return;
      seen.add(normalized.id);
      list.push(normalized);
    });
    return list.sort((a, b) => b.createdAt - a.createdAt);
  } catch (error) {
    console.warn("Could not read cached CRM orders.", error);
    return [];
  }
}

crmDeletedOrderIds = loadCrmDeletedOrderIds();
crmOrdersList = loadInitialCrmOrders();

function persistCrmOrdersLocal() {
  crmOrdersList.sort((a, b) => b.createdAt - a.createdAt);
  try {
    localStorage.setItem(CRM_ORDERS_CACHE_KEY, JSON.stringify(crmOrdersList));
  } catch (error) {
    console.warn("Could not cache CRM orders locally.", error);
  }
}

async function updateCrmOrderFieldsInFirestore(order, fields) {
  if (!isOwnerMode || !firestoreDb || !order || !fields || typeof fields !== "object") return;
  const docId = String(order.firestoreDocId || order.sourceLogId || "").trim();
  if (!docId) return;

  try {
    await firestoreDb.collection("orders_log").doc(docId).set(fields, { merge: true });
  } catch (error) {
    if (error && error.code === "permission-denied") {
      try {
        await firestoreDb
          .collection("settings")
          .doc("shopInfo")
          .set(
            {
              crmOrderPatches: {
                [docId]: {
                  ...fields,
                  updatedAt: Date.now()
                }
              }
            },
            { merge: true }
          );
        return;
      } catch (fallbackError) {
        console.error("Failed fallback per-order CRM sync.", fallbackError);
      }
    } else {
      console.error("Failed to update CRM order document in Firestore.", error);
    }
    showStoreToast("Saved locally. Cloud CRM sync failed.");
  }
}

async function deleteCrmOrderFromFirestore(order) {
  if (!isOwnerMode || !firestoreDb || !order) return;
  const docId = String(order.firestoreDocId || order.sourceLogId || "").trim();
  if (!docId) return;

  try {
    await firestoreDb.collection("orders_log").doc(docId).delete();
  } catch (error) {
    if (error && error.code === "permission-denied") {
      try {
        await firestoreDb
          .collection("settings")
          .doc("shopInfo")
          .set(
            {
              crmOrderPatches: {
                [docId]: {
                  deleted: true,
                  updatedAt: Date.now()
                }
              }
            },
            { merge: true }
          );
        return;
      } catch (fallbackError) {
        console.error("Failed fallback CRM order deletion.", fallbackError);
      }
    } else {
      console.error("Failed to delete CRM order document from Firestore.", error);
    }
    showStoreToast("Deleted locally. Cloud CRM delete failed.");
  }
}

function addStorefrontOrderToCrm(order) {
  if (!order || !order.customerName) return;
  const orderId = String(order.crmOrderId || "").trim() || generateCrmOrderId();
  if (crmOrdersList.some((item) => item.id === orderId)) return;
  const summaryText = String(order.crmItemsSummary || order.shortItemSummary || "").trim();
  const resolvedPhone = resolveCrmOrderPhone({
    phone: order.phone,
    customerPhone: order.customerPhone,
    mobile: order.mobile,
    contact: order.contact,
    mobileNumber: order.mobileNumber,
    address: order.deliveryAddress,
    notes: order.deliveryNotes,
    rawMessage: order.rawMessage,
    itemsSummary: summaryText
  });
  const normalized = normalizeCrmOrder({
    id: orderId,
    source: "storefront",
    customerName: order.customerName,
    phone: resolvedPhone,
    items: Array.isArray(order.items) ? order.items : [],
    fullItemsText: summaryText,
    itemsSummary: summaryText,
    itemCount: Number(order.totalPackets) || 0,
    totalAmount: Number(order.orderTotal) || 0,
    address: order.deliveryAddress || "",
    notes: order.deliveryNotes || "",
    createdAt: Date.now(),
    stages: {
      confirmed: false,
      confirmedAt: null,
      packed: false,
      packedAt: null,
      dispatched: false,
      dispatchedAt: null
    }
  });
  if (!normalized) return;
  crmOrdersList.unshift(normalized);
  persistCrmOrdersLocal();
  if (crmOverlay && !crmOverlay.hidden) {
    renderCrmOrders();
  }
}

function rebuildCrmOrdersFromSnapshotDocs(docs) {
  if (!Array.isArray(docs)) return;
  const nextList = [];
  const nextFallbackFeedbacks = [];

  docs.forEach((doc, idx) => {
    const logId = doc.id;
    const data = doc.data() || {};
    if (data.entryType === "customer_feedback") {
      nextFallbackFeedbacks.push({
        docId: logId,
        sourceCollection: "orders_log",
        data
      });
      return;
    }
    const crmId = String(data.crmOrderId || "").trim() || `SM-${logId.slice(0, 6).toUpperCase()}`;
    const patch = crmOrderPatchesMap[logId] || crmOrderPatchesMap[crmId] || null;
    if (data.deleted === true || (patch && patch.deleted === true)) return;
    if (crmDeletedOrderIds.has(logId) || crmDeletedOrderIds.has(crmId)) return;

    const mergedRaw = {
      ...data,
      ...(patch || {}),
      id: crmId,
      firestoreDocId: logId,
      sourceLogId: logId,
      source: "storefront",
      itemsSummary: data.summary || data.itemsSummary || "",
      fullItemsText: String(data.fullItemsText || data.rawItems || "").trim()
    };

    const hasDocOrPatchStages =
      data.confirmed !== undefined ||
      data.packed !== undefined ||
      data.dispatched !== undefined ||
      (data.stages && (data.stages.confirmed || data.stages.packed || data.stages.dispatched)) ||
      (patch && (patch.confirmed !== undefined || patch.packed !== undefined || patch.dispatched !== undefined || patch.stages));

    if (!hasDocOrPatchStages) {
      const legacy = legacyShopInfoCrmMap.get(logId) || legacyShopInfoCrmMap.get(crmId);
      if (legacy) {
        mergedRaw.stages = legacy.stages;
        if ((!Array.isArray(mergedRaw.packedItemChecks) || mergedRaw.packedItemChecks.length === 0) && legacy.packedItemChecks.length > 0) {
          mergedRaw.packedItemChecks = legacy.packedItemChecks;
        }
        if (!mergedRaw.phone && !mergedRaw.customerPhone && legacy.phone) {
          mergedRaw.phone = legacy.phone;
        }
      }
    }

    const normalized = normalizeCrmOrder(mergedRaw, idx);
    if (normalized) {
      nextList.push(normalized);
    }
  });

  ordersLogFeedbackDocs = nextFallbackFeedbacks;
  if (typeof rebuildFeedbacksFromSnapshots === "function") {
    rebuildFeedbacksFromSnapshots();
  }

  crmOrdersList = nextList.sort((a, b) => b.createdAt - a.createdAt);
  persistCrmOrdersLocal();
  renderCrmOrders();
  if (typeof syncOpenCrmChecklistModalLive === "function") {
    syncOpenCrmChecklistModalLive();
  }
}

function setCrmSyncStatus(isLive) {
  const badge = document.getElementById("crm-sync-status");
  if (!badge) return;
  const textEl = badge.querySelector(".crm-sync-text");
  const live = Boolean(isLive);
  badge.classList.toggle("is-live", live);
  badge.classList.toggle("is-offline", !live);
  if (textEl) {
    textEl.textContent = live ? "Live" : "Offline";
  }
}

function stopCrmRealtimeListener() {
  if (typeof crmUnsubscribe === "function") {
    crmUnsubscribe();
    crmUnsubscribe = null;
  }
}

function startCrmRealtimeListener() {
  if (!isOwnerMode || !firestoreDb) return;
  stopCrmRealtimeListener();
  crmUnsubscribe = firestoreDb
    .collection("orders_log")
    .orderBy("createdAt", "desc")
    .limit(100)
    .onSnapshot(
      (snapshot) => {
        setCrmSyncStatus(navigator.onLine !== false);
        lastCrmSnapshotDocs = snapshot.docs;
        rebuildCrmOrdersFromSnapshotDocs(snapshot.docs);
      },
      (error) => {
        setCrmSyncStatus(false);
        console.warn("Firestore CRM real-time listener fell back to cached orders.", error);
      }
    );
}

function getCrmOrderPipelineStage(order) {
  const stages = order && order.stages ? order.stages : {};
  if (stages.confirmed && stages.packed && stages.dispatched) return "completed";
  if (stages.packed && !stages.dispatched) return "dispatch";
  if (stages.confirmed && !stages.packed) return "packing";
  return "to-confirm";
}

function formatCrmTimestamp(timestamp) {
  const num = Number(timestamp);
  if (!Number.isFinite(num) || num <= 0) return "";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    }).format(new Date(num));
  } catch (error) {
    return new Date(num).toLocaleString();
  }
}

function createCrmCheckSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", "13");
  svg.setAttribute("height", "13");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.6");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
  poly.setAttribute("points", "20 6 9 17 4 12");
  svg.append(poly);
  return svg;
}

function createCrmChatSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z");
  svg.append(path);
  return svg;
}

function createCrmTrashSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", "13");
  svg.setAttribute("height", "13");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const p1 = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
  p1.setAttribute("points", "3 6 5 6 21 6");
  const p2 = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p2.setAttribute("d", "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2");
  svg.append(p1, p2);
  return svg;
}

function createCrmChevronSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.4");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
  poly.setAttribute("points", "6 9 12 15 18 9");
  svg.append(poly);
  return svg;
}

function createCrmLockSvg(isUnlocked = false) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", "12");
  svg.setAttribute("height", "12");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect.setAttribute("x", "3");
  rect.setAttribute("y", "11");
  rect.setAttribute("width", "18");
  rect.setAttribute("height", "11");
  rect.setAttribute("rx", "2");
  rect.setAttribute("ry", "2");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", isUnlocked ? "M7 11V7a5 5 0 0 1 9.9-1" : "M7 11V7a5 5 0 0 1 10 0v4");
  svg.append(rect, path);
  return svg;
}

function isCrmOrderFullyCompleted(order) {
  return Boolean(order && order.stages && order.stages.confirmed && order.stages.packed && order.stages.dispatched);
}

function isCrmOrderPinLocked(order) {
  return isCrmOrderFullyCompleted(order) && !unlockedOrderIds.has(order.id);
}

function openCrmPinModal(orderId, options = {}) {
  if (!isOwnerMode || !crmPinModal || !orderId) return;
  const { pendingAction = "edit" } = options;
  pendingPinUnlockOrderId = orderId;
  pendingPinUnlockAction = pendingAction;
  if (crmPinOrderLabel) {
    crmPinOrderLabel.textContent = pendingAction === "delete"
      ? `Enter 4-digit PIN to delete completed order #${orderId}.`
      : `Enter 4-digit PIN to modify completed order #${orderId}.`;
  }
  if (crmPinInput) {
    crmPinInput.value = "";
  }
  if (crmPinError) {
    crmPinError.hidden = true;
  }
  crmPinModal.hidden = false;
  requestAnimationFrame(() => {
    if (crmPinInput) crmPinInput.focus({ preventScroll: true });
  });
}

function closeCrmPinModal() {
  pendingPinUnlockOrderId = null;
  pendingPinUnlockAction = null;
  if (!crmPinModal) return;
  crmPinModal.hidden = true;
  if (crmPinInput) crmPinInput.value = "";
  if (crmPinError) crmPinError.hidden = true;
}

function getActiveCrmFilterPill() {
  if (!crmFilterBar) return null;
  return (
    crmFilterBar.querySelector(".crm-filter-pill.is-active") ||
    crmFilterBar.querySelector(".crm-filter-pill") ||
    null
  );
}

function moveCrmFilterIndicator(activePill, instant = false) {
  if (!crmFilterBar || !crmFilterIndicator || !activePill || (crmOverlay && crmOverlay.hidden)) return;
  const left = activePill.offsetLeft;
  const width = activePill.offsetWidth;
  const top = activePill.offsetTop;
  const height = activePill.offsetHeight;
  if (!width || !height) return;

  crmFilterBar.classList.add("has-sliding-indicator");
  if (instant || prefersReducedMotion()) {
    crmFilterIndicator.style.transition = "none";
  }
  crmFilterIndicator.style.top = `${top}px`;
  crmFilterIndicator.style.height = `${height}px`;
  crmFilterIndicator.style.width = `${width}px`;
  crmFilterIndicator.style.transform = `translateX(${left}px)`;

  if (instant || prefersReducedMotion()) {
    void crmFilterIndicator.offsetWidth;
    crmFilterIndicator.style.transition = "";
  } else if (typeof crmFilterBar.scrollTo === "function") {
    const scrollTarget = left - (crmFilterBar.clientWidth / 2) + (width / 2);
    crmFilterBar.scrollTo({ left: Math.max(0, scrollTarget), behavior: "smooth" });
  }
}

function renderCrmFilterCounts(skipIndicatorMove = false) {
  if (!crmFilterBar) return;
  const counts = {
    all: crmOrdersList.length,
    "to-confirm": 0,
    packing: 0,
    dispatch: 0,
    completed: 0
  };
  crmOrdersList.forEach((order) => {
    const bucket = getCrmOrderPipelineStage(order);
    if (Object.prototype.hasOwnProperty.call(counts, bucket)) {
      counts[bucket] += 1;
    }
  });

  const labelMap = {
    all: "All",
    "to-confirm": "To Confirm",
    packing: "Packing",
    dispatch: "Dispatch",
    completed: "Completed"
  };

  crmFilterBar.querySelectorAll("button[data-crm-filter]").forEach((btn) => {
    const key = btn.dataset.crmFilter;
    const baseLabel = labelMap[key] || key;
    const count = Object.prototype.hasOwnProperty.call(counts, key) ? counts[key] : 0;
    btn.textContent = `${baseLabel} (${count})`;
  });

  if (!skipIndicatorMove) {
    moveCrmFilterIndicator(getActiveCrmFilterPill(), true);
  }
}

function createCrmStageBox({ orderId, title, pendingLabel, doneLabel, pendingBtnLabel, doneBtnLabel, isDone, isLocked, timestamp, stageKey }) {
  const box = makeElement(
    "div",
    `crm-stage-box${isDone ? " is-done" : ""}${isLocked ? " is-locked" : ""}`
  );
  const head = makeElement("div", "crm-stage-head");
  head.append(
    makeElement("span", "crm-stage-title", title),
    makeElement("span", "crm-stage-status", isDone ? doneLabel : pendingLabel)
  );
  const timeText = isDone && timestamp ? formatCrmTimestamp(timestamp) : (isLocked ? "Complete prior stage" : "Awaiting action");
  const timeEl = makeElement("div", "crm-stage-time", timeText);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `crm-stage-btn${isDone ? " is-done" : ""}`;
  btn.dataset.crmStageOrder = orderId;
  btn.dataset.crmStageKey = stageKey;
  btn.disabled = isLocked;
  if (isDone) {
    btn.append(createCrmCheckSvg(), makeElement("span", "", doneBtnLabel));
  } else {
    btn.textContent = pendingBtnLabel;
  }

  box.append(head, timeEl, btn);
  return box;
}

function renderCrmOrders(options = {}) {
  const { skipIndicatorMove = false } = options;
  if (!crmOrdersListContainer) return;
  renderCrmFilterCounts(skipIndicatorMove);

  const q = crmSearchQuery.trim().toLowerCase();
  const filtered = crmOrdersList.filter((order) => {
    if (activeCrmFilter !== "all" && getCrmOrderPipelineStage(order) !== activeCrmFilter) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      order.customerName,
      order.phone,
      order.id,
      order.itemsSummary
    ].join(" ").toLowerCase();
    return haystack.includes(q);
  });

  crmOrdersListContainer.replaceChildren();
  if (crmEmptyMsg) {
    crmEmptyMsg.hidden = filtered.length > 0;
  }

  let didBackfillPhone = false;
  filtered.forEach((order) => {
    const pipelineStage = getCrmOrderPipelineStage(order);
    const isCompleted = pipelineStage === "completed";
    const isExpanded = expandedCrmOrderId === order.id;
    const card = makeElement(
      "article",
      `crm-order-card${isCompleted ? " is-completed" : ""}${isExpanded ? " is-expanded" : ""}`
    );
    card.dataset.orderId = order.id;

    const cardHeader = makeElement("div", "crm-card-header");
    const cardTop = makeElement("div", "crm-card-top");
    const metaLeft = makeElement("div", "crm-order-meta-left");
    metaLeft.append(
      makeElement("span", "crm-order-id-pill", `#${order.id}`),
      makeElement("span", "crm-order-date", formatCrmTimestamp(order.createdAt)),
      makeElement("span", "crm-order-source-pill", order.source === "storefront" ? "Storefront" : "Manual")
    );

    let badgeClass = "crm-status-badge--pending";
    let badgeText = "Pending Confirmation";
    if (isCompleted) {
      badgeClass = "crm-status-badge--completed";
      badgeText = "Ready / Completed";
    } else if (pipelineStage === "dispatch") {
      badgeClass = "crm-status-badge--progress";
      badgeText = "Ready to Dispatch";
    } else if (pipelineStage === "packing") {
      badgeClass = "crm-status-badge--progress";
      badgeText = "Packing";
    }
    const statusBadge = makeElement("span", `crm-status-badge ${badgeClass}`, badgeText);
    const expandBtn = document.createElement("button");
    expandBtn.type = "button";
    expandBtn.className = "crm-expand-toggle";
    expandBtn.setAttribute("aria-expanded", String(isExpanded));
    expandBtn.setAttribute("aria-label", `${isExpanded ? "Collapse" : "Expand"} order #${order.id}`);
    expandBtn.append(createCrmChevronSvg());

    const isFullyCompleted = isCrmOrderFullyCompleted(order);
    const isUnlocked = isFullyCompleted && unlockedOrderIds.has(order.id);
    const isPinLocked = isFullyCompleted && !isUnlocked;

    const topRight = makeElement("div", "crm-card-top-right");
    if (isPinLocked) {
      const lockBadgeBtn = document.createElement("button");
      lockBadgeBtn.type = "button";
      lockBadgeBtn.className = "crm-lock-pill is-locked";
      lockBadgeBtn.dataset.crmUnlockOrder = order.id;
      lockBadgeBtn.title = "Order locked. Click and enter PIN to edit stages.";
      lockBadgeBtn.append(createCrmLockSvg(false), makeElement("span", "", "Locked"));
      topRight.append(lockBadgeBtn);
    } else if (isUnlocked) {
      const unlockedBadgeBtn = document.createElement("button");
      unlockedBadgeBtn.type = "button";
      unlockedBadgeBtn.className = "crm-lock-pill is-unlocked";
      unlockedBadgeBtn.dataset.crmRelockOrder = order.id;
      unlockedBadgeBtn.title = "Click to lock this completed order again";
      unlockedBadgeBtn.append(createCrmLockSvg(true), makeElement("span", "", "Unlocked (Click to Lock)"));
      topRight.append(unlockedBadgeBtn);
    }
    topRight.append(statusBadge, expandBtn);
    cardTop.append(metaLeft, topRight);

    const customerRow = makeElement("div", "crm-customer-row");
    const customerInfo = makeElement("div", "crm-customer-info");
    customerInfo.append(makeElement("h3", "crm-customer-name", order.customerName));
    const subline = makeElement("div", "crm-customer-subline");
    const resolvedPhone = resolveCrmOrderPhone(order);
    if (resolvedPhone && order.phone !== resolvedPhone) {
      order.phone = resolvedPhone;
      didBackfillPhone = true;
    }
    if (!resolvedPhone && editingCrmPhoneOrderId === order.id) {
      const editor = makeElement("div", "crm-inline-phone-editor");
      const phoneInput = document.createElement("input");
      phoneInput.type = "tel";
      phoneInput.className = "crm-inline-phone-input";
      phoneInput.inputMode = "numeric";
      phoneInput.maxLength = 15;
      phoneInput.placeholder = "10-digit mobile";
      phoneInput.value = order.phone || "";
      phoneInput.dataset.crmPhoneInput = order.id;

      const savePhoneBtn = makeElement("button", "crm-inline-phone-save", "Save");
      savePhoneBtn.type = "button";
      savePhoneBtn.dataset.crmSavePhone = order.id;

      const cancelPhoneBtn = makeElement("button", "crm-inline-phone-cancel", "Cancel");
      cancelPhoneBtn.type = "button";
      cancelPhoneBtn.dataset.crmCancelPhone = order.id;

      editor.append(phoneInput, savePhoneBtn, cancelPhoneBtn);
      subline.append(editor);
      if (shouldFocusCrmPhoneInput) {
        shouldFocusCrmPhoneInput = false;
        requestAnimationFrame(() => phoneInput.focus({ preventScroll: true }));
      }
    } else if (resolvedPhone) {
      const waDigits = formatCrmWhatsAppUrlPhone(resolvedPhone);
      const parsed = parseExecutiveIndianMobile(waDigits || resolvedPhone);
      const displayPhone = parsed ? formatPhoneDisplay(parsed.phone12) : resolvedPhone;
      const phoneLink = makeElement("a", "crm-customer-phone", displayPhone);
      phoneLink.href = `tel:+${waDigits || resolvedPhone}`;
      subline.append(phoneLink);
    } else {
      const addPhoneBtn = makeElement("button", "crm-add-phone-btn", "+ Add Phone");
      addPhoneBtn.type = "button";
      addPhoneBtn.dataset.crmAddPhone = order.id;
      subline.append(addPhoneBtn);
    }
    const itemLabel = order.itemCount > 0
      ? `${order.itemCount} ${order.itemCount === 1 ? "item" : "items"}`
      : "Order details";
    const itemsBtn = makeElement("button", "crm-items-btn", itemLabel);
    itemsBtn.type = "button";
    itemsBtn.dataset.crmOpenChecklist = order.id;
    itemsBtn.setAttribute("aria-label", `Open packing checklist for order #${order.id} (${itemLabel})`);
    subline.append(itemsBtn);
    customerInfo.append(subline);

    const totalEl = makeElement("div", "crm-order-total", `₹${order.totalAmount}`);
    customerRow.append(customerInfo, totalEl);

    cardHeader.append(cardTop, customerRow);
    card.append(cardHeader);

    const detailsOuter = makeElement("div", "crm-card-details");
    const detailsInner = makeElement("div", "crm-card-details-inner");

    const { addressText, noteText } = resolveCrmOrderAddressAndNote(order);
    if (addressText || noteText) {
      const summaryBox = makeElement("div", "crm-items-box");
      if (addressText) {
        const addrLine = makeElement("p", "crm-summary-line");
        addrLine.append(makeElement("strong", "", "Address:"), document.createTextNode(` ${addressText}`));
        summaryBox.append(addrLine);
      }
      if (noteText) {
        const noteLine = makeElement("p", "crm-summary-line");
        noteLine.append(makeElement("strong", "", "Note:"), document.createTextNode(` ${noteText}`));
        summaryBox.append(noteLine);
      }
      detailsInner.append(summaryBox);
    }

    const stepper = makeElement("div", "crm-stepper");
    stepper.append(
      createCrmStageBox({
        orderId: order.id,
        title: "1. Confirm Order",
        pendingLabel: "Pending",
        doneLabel: "Confirmed",
        pendingBtnLabel: "Confirm Order",
        doneBtnLabel: "Confirmed",
        isDone: order.stages.confirmed,
        isLocked: false,
        timestamp: order.stages.confirmedAt,
        stageKey: "confirmed"
      }),
      createCrmStageBox({
        orderId: order.id,
        title: "2. Packing",
        pendingLabel: "Not Packed",
        doneLabel: "Packed",
        pendingBtnLabel: "Mark Packed",
        doneBtnLabel: "Packed",
        isDone: order.stages.packed,
        isLocked: !order.stages.confirmed,
        timestamp: order.stages.packedAt,
        stageKey: "packed"
      }),
      createCrmStageBox({
        orderId: order.id,
        title: "3. Dispatch",
        pendingLabel: "Not Dispatched",
        doneLabel: "Dispatched",
        pendingBtnLabel: "Mark Dispatched",
        doneBtnLabel: "Dispatched",
        isDone: order.stages.dispatched,
        isLocked: !order.stages.packed,
        timestamp: order.stages.dispatchedAt,
        stageKey: "dispatched"
      })
    );

    const footer = makeElement("div", "crm-card-footer");
    const waBtn = document.createElement("button");
    waBtn.type = "button";
    waBtn.className = "crm-wa-update-btn";
    waBtn.dataset.crmWhatsapp = order.id;
    waBtn.append(createCrmChatSvg(), makeElement("span", "", "WhatsApp Update"));

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "crm-delete-btn";
    deleteBtn.dataset.crmDelete = order.id;
    deleteBtn.append(createCrmTrashSvg(), makeElement("span", "", "Delete"));

    footer.append(waBtn, deleteBtn);
    detailsInner.append(stepper, footer);
    detailsOuter.append(detailsInner);
    card.append(detailsOuter);
    crmOrdersListContainer.append(card);
  });

  if (didBackfillPhone) {
    persistCrmOrdersLocal();
  }
}

function toggleCrmOrderStage(orderId, stageKey) {
  if (!isOwnerMode) return;
  const order = crmOrdersList.find((item) => item.id === orderId);
  if (!order) return;

  if (isCrmOrderPinLocked(order)) {
    openCrmPinModal(order.id);
    return;
  }

  const now = Date.now();
  let stageActivated = false;

  let stageFields = {};
  if (stageKey === "confirmed") {
    const next = !order.stages.confirmed;
    order.stages.confirmed = next;
    order.stages.confirmedAt = next ? now : null;
    stageActivated = next;
    if (!next) {
      order.stages.packed = false;
      order.stages.packedAt = null;
      order.stages.dispatched = false;
      order.stages.dispatchedAt = null;
    }
    stageFields = {
      confirmed: order.stages.confirmed,
      confirmedAt: order.stages.confirmedAt,
      packed: order.stages.packed,
      packedAt: order.stages.packedAt,
      dispatched: order.stages.dispatched,
      dispatchedAt: order.stages.dispatchedAt,
      stages: { ...order.stages }
    };
  } else if (stageKey === "packed") {
    if (!order.stages.confirmed) return;
    const next = !order.stages.packed;
    order.stages.packed = next;
    order.stages.packedAt = next ? now : null;
    stageActivated = next;
    if (!next) {
      order.stages.dispatched = false;
      order.stages.dispatchedAt = null;
    }
    stageFields = {
      packed: order.stages.packed,
      packedAt: order.stages.packedAt,
      dispatched: order.stages.dispatched,
      dispatchedAt: order.stages.dispatchedAt,
      stages: { ...order.stages }
    };
  } else if (stageKey === "dispatched") {
    if (!order.stages.packed) return;
    const next = !order.stages.dispatched;
    order.stages.dispatched = next;
    order.stages.dispatchedAt = next ? now : null;
    stageActivated = next;
    stageFields = {
      dispatched: order.stages.dispatched,
      dispatchedAt: order.stages.dispatchedAt,
      stages: { ...order.stages }
    };
  }

  persistCrmOrdersLocal();
  renderCrmOrders();
  void updateCrmOrderFieldsInFirestore(order, stageFields);

  if (stageActivated && (stageKey === "confirmed" || stageKey === "dispatched")) {
    sendCrmStageWhatsApp(order, stageKey);
  }
}

function buildCrmStageMessage(order, stage) {
  const customerName = String(order.customerName || "Customer").trim() || "Customer";
  const rawId = String(order.id || "").trim();
  const orderId = rawId.startsWith("#") ? rawId : `#${rawId}`;
  const total = order.totalAmount || 0;
  if (stage === "dispatched") {
    return [
      `Hello ${customerName}! Your Sawai Masale order *${orderId}* has been dispatched and is on its way!`,
      "",
      "Thank you for shopping with *Sawai Masale, Tulshibaug*."
    ].join("\n");
  }
  if (stage === "confirmed" || stage === "packed") {
    return [
      `Hello ${customerName}! \uD83D\uDE0A`,
      "",
      `Your order *${orderId}* from *Sawai Masale* has been successfully confirmed.`,
      "",
      `Thank you for choosing Sawai Masale! \u2764\uFE0F We\u2019ll notify you as soon as your order is dispatched.`,
      "",
      "_Thank you for shopping with us. Happy Cooking!_"
    ].join("\n");
  }
  return `Hello ${customerName}, we have received your Sawai Masale order ${orderId} (Total: Rs ${total}) and will confirm it shortly.`;
}

function saveCrmOrderPhone(orderId, rawInput, { showToast = true } = {}) {
  const order = crmOrdersList.find((item) => item.id === orderId);
  if (!order) return "";
  const cleanTenDigit = extractTenDigitIndianPhone(rawInput) || extractIndianMobileFromText(rawInput);
  const waPhone = cleanTenDigit || normalizeCrmWhatsAppPhone(rawInput);
  if (!waPhone) return "";
  order.phone = cleanTenDigit || waPhone;
  editingCrmPhoneOrderId = null;
  shouldFocusCrmPhoneInput = false;
  persistCrmOrdersLocal();
  renderCrmOrders();
  void updateCrmOrderFieldsInFirestore(order, {
    phone: order.phone,
    customerPhone: order.phone
  });
  if (showToast) {
    showStoreToast("Phone number saved", { checkIcon: true });
  }
  return order.phone;
}

function sendCrmStageWhatsApp(order, stage) {
  if (!order) return;
  let resolvedPhone = resolveCrmOrderPhone(order);
  if (resolvedPhone && order.phone !== resolvedPhone) {
    order.phone = resolvedPhone;
    persistCrmOrdersLocal();
    void updateCrmOrderFieldsInFirestore(order, {
      phone: resolvedPhone,
      customerPhone: resolvedPhone
    });
  }

  if (!resolvedPhone) {
    const promptInput = window.prompt(
      "Customer phone number not found. Enter 10-digit mobile number to send WhatsApp update:"
    );
    if (promptInput === null) return;
    const trimmed = String(promptInput || "").trim();
    if (!trimmed) {
      showStoreToast("Enter a valid 10-digit mobile number.");
      return;
    }
    resolvedPhone = saveCrmOrderPhone(order.id, trimmed, { showToast: true });
    if (!resolvedPhone) {
      showStoreToast("Enter a valid 10-digit Indian mobile number.");
      return;
    }
  }

  const waTargetPhone = formatCrmWhatsAppUrlPhone(resolvedPhone);
  if (!waTargetPhone) return;
  const msg = buildCrmStageMessage(order, stage);
  window.open(
    `https://wa.me/${waTargetPhone}?text=${encodeURIComponent(msg)}`,
    "_blank",
    "noopener"
  );
}

function openCrmWhatsAppUpdate(orderId) {
  const order = crmOrdersList.find((item) => item.id === orderId);
  if (!order) return;
  let currentStage = "pending";
  if (order.stages.dispatched) {
    currentStage = "dispatched";
  } else if (order.stages.confirmed) {
    currentStage = "confirmed";
  }
  sendCrmStageWhatsApp(order, currentStage);
}

function deleteCrmOrder(orderId) {
  if (!isOwnerMode) return;
  const target = crmOrdersList.find((item) => item.id === orderId);
  if (!target) return;
  if (isCrmOrderPinLocked(target)) {
    openCrmPinModal(target.id, { pendingAction: "delete" });
    return;
  }
  if (!window.confirm(`Delete order #${target.id} for "${target.customerName}"?`)) return;

  unlockedOrderIds.delete(target.id);
  crmDeletedOrderIds.add(target.id);
  if (target.sourceLogId) {
    crmDeletedOrderIds.add(target.sourceLogId);
  }
  saveCrmDeletedOrderIds();

  crmOrdersList = crmOrdersList.filter((item) => item.id !== orderId);
  persistCrmOrdersLocal();
  renderCrmOrders();
  void deleteCrmOrderFromFirestore(target);
  showStoreToast("Order deleted", { checkIcon: true });
}

function syncCrmSearchClearButton() {
  if (!crmSearchClear || !crmSearchInput) return;
  crmSearchClear.hidden = !crmSearchInput.value.trim();
}

function normalizeFeedbackEntry(raw) {
  if (!raw || typeof raw !== "object") return null;
  const id = String(raw.id || raw.firestoreDocId || "").trim() || `FB-${Date.now().toString(36).toUpperCase()}`;
  const ratingNum = Math.min(5, Math.max(1, Math.round(Number(raw.rating) || 5)));
  const brand = String(raw.brand || "Sawai Masale").trim() || "Sawai Masale";
  const comment = String(raw.comment || "").trim();
  const createdAt = Number(raw.createdAt) > 0 ? Number(raw.createdAt) : Date.now();
  return {
    id,
    rating: ratingNum,
    brand,
    comment,
    createdAt,
    read: Boolean(raw.read),
    firestoreDocId: String(raw.firestoreDocId || id).trim(),
    sourceCollection: String(raw.sourceCollection || "").trim()
  };
}

function serializeFeedbackRecord(item) {
  return {
    id: item.id,
    rating: item.rating,
    brand: item.brand,
    comment: item.comment,
    createdAt: item.createdAt,
    read: Boolean(item.read)
  };
}

function loadInitialFeedbacks() {
  try {
    const raw = localStorage.getItem(FEEDBACKS_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set();
    const list = [];
    parsed.forEach((entry) => {
      const normalized = normalizeFeedbackEntry(entry);
      if (!normalized || seen.has(normalized.id) || deletedFeedbackIds.has(normalized.id)) return;
      seen.add(normalized.id);
      list.push(normalized);
    });
    return list.sort((a, b) => b.createdAt - a.createdAt);
  } catch (error) {
    console.warn("Could not read cached customer feedback.", error);
    return [];
  }
}

feedbacksList = loadInitialFeedbacks();

function persistFeedbacksLocal() {
  feedbacksList.sort((a, b) => b.createdAt - a.createdAt);
  try {
    localStorage.setItem(FEEDBACKS_CACHE_KEY, JSON.stringify(feedbacksList.map(serializeFeedbackRecord)));
  } catch (error) {
    console.warn("Could not cache customer feedback locally.", error);
  }
}

function updateFeedbackUnreadBadges() {
  // Unread badges removed; keep safe no-op for callers.
}

function rebuildFeedbacksFromSnapshots() {
  const mergedById = new Map();
  const ingest = (docsArr) => {
    docsArr.forEach(({ docId, sourceCollection, data }) => {
      if (!data || typeof data !== "object") return;
      const fbId = String(data.id || docId || "").trim();
      if (!fbId) return;
      const patch = feedbackPatchesMap[docId] || feedbackPatchesMap[fbId] || null;
      if (data.deleted === true || (patch && patch.deleted === true)) return;
      if (deletedFeedbackIds.has(fbId) || deletedFeedbackIds.has(docId)) return;
      const norm = normalizeFeedbackEntry({
        ...data,
        ...(patch || {}),
        id: fbId,
        firestoreDocId: docId,
        sourceCollection
      });
      if (norm) {
        mergedById.set(norm.id, norm);
      }
    });
  };

  ingest(feedbackCollectionDocs);
  ingest(ordersLogFeedbackDocs);

  // Preserve locally submitted feedbacks that have not surfaced in a remote snapshot yet
  feedbacksList.forEach((localItem) => {
    if (!localItem || !localItem.id || deletedFeedbackIds.has(localItem.id)) return;
    if (mergedById.has(localItem.id)) return;
    const patch = feedbackPatchesMap[localItem.id] || feedbackPatchesMap[localItem.firestoreDocId] || null;
    if (patch && patch.deleted === true) return;
    const hasSyncedDocs = feedbackCollectionDocs.length > 0 || ordersLogFeedbackDocs.length > 0;
    if (!hasSyncedDocs || !localItem.sourceCollection) {
      mergedById.set(localItem.id, normalizeFeedbackEntry({ ...localItem, ...(patch || {}) }));
    }
  });

  feedbacksList = Array.from(mergedById.values()).sort((a, b) => b.createdAt - a.createdAt);
  persistFeedbacksLocal();
  updateFeedbackUnreadBadges();
  if (crmOverlay && !crmOverlay.hidden && activeCrmTab === "feedback") {
    renderOwnerFeedbackList();
  }
}

function stopFeedbackRealtimeListener() {
  if (typeof feedbackUnsubscribe === "function") {
    feedbackUnsubscribe();
    feedbackUnsubscribe = null;
  }
}

function startFeedbackRealtimeListener() {
  if (!isOwnerMode || !firestoreDb) return;
  stopFeedbackRealtimeListener();
  feedbackUnsubscribe = firestoreDb
    .collection("feedbacks")
    .orderBy("createdAt", "desc")
    .limit(100)
    .onSnapshot(
      (snapshot) => {
        feedbackCollectionDocs = snapshot.docs.map((doc) => ({
          docId: doc.id,
          sourceCollection: "feedbacks",
          data: doc.data() || {}
        }));
        rebuildFeedbacksFromSnapshots();
      },
      (error) => {
        console.warn("Firestore feedbacks listener unavailable; using cache / fallback docs.", error);
      }
    );
}

async function submitCustomerFeedback({ rating, brand, comment }) {
  const newItem = normalizeFeedbackEntry({
    id: `FB-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    rating,
    brand,
    comment,
    createdAt: Date.now(),
    read: false
  });
  if (!newItem) return null;

  feedbacksList.unshift(newItem);
  persistFeedbacksLocal();
  updateFeedbackUnreadBadges();
  if (isOwnerMode && crmOverlay && !crmOverlay.hidden && activeCrmTab === "feedback") {
    renderOwnerFeedbackList();
  }

  if (firestoreDb) {
    const payload = serializeFeedbackRecord(newItem);
    try {
      await firestoreDb.collection("feedbacks").doc(newItem.id).set(payload);
      newItem.sourceCollection = "feedbacks";
      newItem.firestoreDocId = newItem.id;
    } catch (error) {
      if (error && error.code === "permission-denied") {
        try {
          const fallbackRef = await firestoreDb.collection("orders_log").add({
            ...payload,
            entryType: "customer_feedback"
          });
          newItem.sourceCollection = "orders_log";
          newItem.firestoreDocId = fallbackRef && fallbackRef.id ? fallbackRef.id : newItem.id;
        } catch (fallbackError) {
          console.warn("Customer feedback saved locally; cloud fallback failed.", fallbackError);
        }
      } else {
        console.warn("Customer feedback saved locally; Firestore sync failed.", error);
      }
    }
  }
  return newItem;
}

async function syncFeedbackPatchToFirestore(item, patchFields) {
  if (!isOwnerMode || !firestoreDb || !item || !patchFields) return;
  const colName = item.sourceCollection === "orders_log" ? "orders_log" : "feedbacks";
  const docId = String(item.firestoreDocId || item.id || "").trim();
  if (!docId) return;

  try {
    if (patchFields.deleted === true) {
      await firestoreDb.collection(colName).doc(docId).delete();
    } else {
      await firestoreDb.collection(colName).doc(docId).set(patchFields, { merge: true });
    }
  } catch (error) {
    if (error && error.code === "permission-denied") {
      try {
        await firestoreDb.collection("settings").doc("shopInfo").set(
          {
            feedbackPatches: {
              [docId]: {
                ...patchFields,
                updatedAt: Date.now()
              }
            }
          },
          { merge: true }
        );
      } catch (fallbackError) {
        console.warn("Could not persist feedback patch in settings.", fallbackError);
      }
    } else {
      console.warn("Could not update feedback document in Firestore.", error);
    }
  }
}

function renderOwnerFeedbackList() {
  if (!crmFeedbackList || !crmFeedbackEmptyMsg) return;
  updateFeedbackUnreadBadges();

  const visibleItems = feedbacksList.filter((item) => {
    if (deletedFeedbackIds.has(item.id)) return false;
    if (activeFeedbackFilter === "unread") return !item.read;
    return true;
  });

  const totalCount = feedbacksList.filter((item) => !deletedFeedbackIds.has(item.id)).length;
  if (crmFeedbackSummary) {
    crmFeedbackSummary.textContent = `${totalCount} ${totalCount === 1 ? "submission" : "submissions"}`;
  }

  crmFeedbackList.replaceChildren();
  crmFeedbackEmptyMsg.hidden = visibleItems.length > 0;
  if (visibleItems.length === 0) {
    crmFeedbackEmptyMsg.textContent = activeFeedbackFilter === "unread"
      ? "No unread feedback."
      : "No customer feedback received yet.";
    return;
  }

  visibleItems.forEach((item) => {
    const card = makeElement("article", `crm-feedback-card${item.read ? "" : " is-unread"}`);
    card.dataset.feedbackId = item.id;

    const top = makeElement("div", "crm-feedback-card-top");
    const badges = makeElement("div", "crm-feedback-badges");
    const starsStr = "\u2605".repeat(item.rating);
    badges.append(
      makeElement("span", "crm-feedback-rating-pill", `${item.rating} / 5 ${starsStr}`),
      makeElement("span", "crm-feedback-brand-pill", item.brand)
    );

    const dateEl = makeElement("span", "crm-feedback-date", formatCrmTimestamp(item.createdAt) || "Just now");
    top.append(badges, dateEl);

    const commentEl = makeElement(
      "p",
      `crm-feedback-comment${item.comment ? "" : " is-empty"}`,
      item.comment || "Star rating only (no written comment)."
    );

    const actions = makeElement("div", "crm-feedback-actions");
    const primaryBtn = document.createElement("button");
    primaryBtn.type = "button";
    if (item.read) {
      primaryBtn.className = "crm-feedback-copy-btn";
      primaryBtn.textContent = "Copy Feedback";
      primaryBtn.dataset.feedbackCopyId = item.id;
    } else {
      primaryBtn.className = "crm-feedback-read-btn";
      primaryBtn.textContent = "Mark Read";
      primaryBtn.dataset.feedbackReadId = item.id;
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "crm-delete-btn";
    deleteBtn.dataset.feedbackDeleteId = item.id;
    deleteBtn.append(createCrmTrashSvg(), makeElement("span", "", "Delete"));

    actions.append(primaryBtn, deleteBtn);
    card.append(top, commentEl, actions);
    crmFeedbackList.append(card);
  });
}

async function copyTextToClipboard(text) {
  const value = String(text || "");
  if (!value) return false;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch (error) {
      // Fall through to execCommand fallback
    }
  }
  try {
    const helper = document.createElement("textarea");
    helper.value = value;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.top = "-9999px";
    helper.style.left = "-9999px";
    document.body.appendChild(helper);
    helper.select();
    helper.setSelectionRange(0, helper.value.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(helper);
    return Boolean(copied);
  } catch (error) {
    return false;
  }
}

function formatFeedbackCopyText(item) {
  const dateText = formatCrmTimestamp(item.createdAt) || "Just now";
  const commentText = item.comment || "Star rating only (no written comment).";
  return [
    "Sawai Masale - Customer Feedback",
    `Rating: ${item.rating} / 5`,
    `Brand: ${item.brand}`,
    `Date: ${dateText}`,
    `Comment: ${commentText}`
  ].join("\n");
}

function setActiveCrmTab(nextTab) {
  activeCrmTab = nextTab === "feedback" ? "feedback" : "orders";
  if (crmSectionTabs) {
    crmSectionTabs.querySelectorAll(".crm-section-tab").forEach((tabBtn) => {
      const isActive = tabBtn.dataset.crmTab === activeCrmTab;
      tabBtn.classList.toggle("is-active", isActive);
      tabBtn.setAttribute("aria-selected", String(isActive));
    });
  }
  if (crmOrdersPane) crmOrdersPane.hidden = activeCrmTab !== "orders";
  if (crmFeedbackPane) crmFeedbackPane.hidden = activeCrmTab !== "feedback";
  if (activeCrmTab === "feedback") {
    renderOwnerFeedbackList();
  } else {
    renderCrmOrders();
    requestAnimationFrame(() => moveCrmFilterIndicator(getActiveCrmFilterPill(), true));
  }
}

function openCrmOverlay() {
  if (!isOwnerMode || !crmOverlay) return;
  savedCrmScrollY = window.scrollY || window.pageYOffset || 0;
  crmOverlay.hidden = false;
  crmOverlay.scrollTop = 0;
  document.body.style.overflow = "hidden";
  setActiveCrmTab(activeCrmTab);
  renderOwnerFeedbackList();
  if (!crmUnsubscribe) {
    startCrmRealtimeListener();
  }
  if (!feedbackUnsubscribe) {
    startFeedbackRealtimeListener();
  }
}

function closeCrmOverlay() {
  if (!crmOverlay || crmOverlay.hidden) return;
  editingCrmPhoneOrderId = null;
  shouldFocusCrmPhoneInput = false;
  closeCrmChecklistModal();
  closeCrmPinModal();
  crmOverlay.hidden = true;
  document.body.style.overflow = "";
  window.scrollTo(0, savedCrmScrollY);
}

function resolveCrmOrderAddressAndNote(order) {
  if (!order || typeof order !== "object") {
    return { addressText: "", noteText: "" };
  }

  let addressText = String(order.address || "").trim();
  let noteText = String(order.note || order.notes || order.additionalNote || "").trim();
  const combinedSource = String(order.itemsSummary || order.summary || "").trim();

  if (!addressText && combinedSource) {
    const addrParts = combinedSource.split(/(?:\|\s*)?Address:\s*/i);
    if (addrParts.length > 1) {
      addressText = addrParts.slice(1).join("Address: ").replace(/\s*\|\s*Note:[\s\S]*$/i, "").trim();
    }
  }
  if (addressText) {
    addressText = addressText.replace(/^Address:\s*/i, "").trim();
  }

  if (!noteText && combinedSource) {
    const noteMatch = combinedSource.match(/(?:^|\|)\s*Note:\s*([\s\S]+)$/i);
    if (noteMatch && noteMatch[1]) {
      noteText = noteMatch[1].replace(/(?:\|\s*)?Address:[\s\S]*$/i, "").trim();
    }
  }

  return { addressText, noteText };
}

function getCrmOrderChecklistData(order) {
  if (!order) return { items: [], isTruncatedLegacy: false };

  const arrayCandidates = [order.items, order.cartItems, order.products, order.lineItems];
  const fullArray = arrayCandidates.find((arr) => Array.isArray(arr) && arr.length > 0);
  if (fullArray) {
    const items = fullArray
      .map((entry, idx) => {
        if (!entry || typeof entry !== "object") return null;
        const name = String(entry.name || entry.title || "").trim();
        if (!name) return null;
        const size = String(entry.size || entry.unit || entry.packSize || "").trim();
        const qty = Math.max(1, Math.round(Number(entry.qty || entry.quantity) || 1));
        return {
          key: String(idx),
          label: size ? `${name} (${size})` : name,
          qty
        };
      })
      .filter(Boolean);
    if (items.length > 0) {
      return { items, isTruncatedLegacy: false };
    }
  }

  let rawSummary = String(
    order.fullItemsText || order.rawItems || order.itemsSummary || order.summary || ""
  ).trim();
  if (!rawSummary) return { items: [], isTruncatedLegacy: false };

  rawSummary = rawSummary.replace(/\s*\|\s*Note:[\s\S]*$/i, "").trim();
  rawSummary = rawSummary.replace(/\s*(?:\|\s*)?Address:[\s\S]*$/i, "").trim();
  const isTruncatedLegacy = /(?:,|\s)*\+\d+\s+more\s*$/i.test(rawSummary);
  if (isTruncatedLegacy) {
    rawSummary = rawSummary.replace(/(?:,|\s)*\+\d+\s+more\s*$/i, "").trim();
  }
  if (!rawSummary) return { items: [], isTruncatedLegacy };

  const segments = rawSummary.split(/\s*(?:,|\n|;)\s*/).map((part) => part.trim()).filter(Boolean);
  const items = segments.map((segment, idx) => {
    const cleanSeg = segment.replace(/(?:,|\s)*\+\d+\s+more\s*$/i, "").trim();
    const leadingQtyMatch = cleanSeg.match(/^(\d+)\s*[x×]\s*(.+)$/i);
    if (leadingQtyMatch) {
      return {
        key: String(idx),
        label: leadingQtyMatch[2].trim(),
        qty: Math.max(1, Number(leadingQtyMatch[1]) || 1)
      };
    }
    const trailingQtyMatch = cleanSeg.match(/^(.+?)\s*[x×]\s*(\d+)$/i);
    if (trailingQtyMatch) {
      return {
        key: String(idx),
        label: trailingQtyMatch[1].trim(),
        qty: Math.max(1, Number(trailingQtyMatch[2]) || 1)
      };
    }
    return {
      key: String(idx),
      label: cleanSeg,
      qty: 1
    };
  });

  return { items, isTruncatedLegacy };
}

function parseCrmOrderChecklistItems(order) {
  return getCrmOrderChecklistData(order).items;
}

function syncCrmChecklistProgress(order, checklistItems) {
  const totalCount = checklistItems.length;
  const checkedSet = new Set(Array.isArray(order && order.packedItemChecks) ? order.packedItemChecks : []);
  const packedCount = checklistItems.filter((item) => checkedSet.has(item.key)).length;
  const totalPackets = checklistItems.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
  const packedPackets = checklistItems.reduce(
    (sum, item) => (checkedSet.has(item.key) ? sum + (Number(item.qty) || 1) : sum),
    0
  );
  const pct = totalCount > 0 ? Math.round((packedCount / totalCount) * 100) : 0;
  const isAllChecked = totalCount > 0 && packedCount === totalCount;
  const isAlreadyPacked = Boolean(order && order.stages && order.stages.packed);

  if (crmChecklistProgressCount) {
    if (totalPackets > totalCount) {
      crmChecklistProgressCount.textContent = `${packedCount} / ${totalCount} varieties (${packedPackets} / ${totalPackets} packets packed)`;
    } else {
      crmChecklistProgressCount.textContent = `${packedCount} / ${totalCount} packed`;
    }
    crmChecklistProgressCount.classList.toggle("is-all-packed", isAllChecked || isAlreadyPacked);
  }
  if (crmChecklistProgressFill) {
    crmChecklistProgressFill.style.width = `${isAlreadyPacked && totalCount === 0 ? 100 : pct}%`;
    crmChecklistProgressFill.classList.toggle("is-all-packed", isAllChecked || isAlreadyPacked);
  }
  if (crmChecklistMarkPackedBtn) {
    crmChecklistMarkPackedBtn.classList.toggle("is-packed", isAlreadyPacked);
    crmChecklistMarkPackedBtn.classList.toggle("is-ready", !isAlreadyPacked && isAllChecked);
    crmChecklistMarkPackedBtn.textContent = isAlreadyPacked ? "Order Packed" : "Mark Order Packed";
  }
}

function openCrmChecklistModal(orderId) {
  if (!isOwnerMode || !crmChecklistModal) return;
  const order = crmOrdersList.find((item) => item.id === orderId);
  if (!order) return;

  activeCrmChecklistOrderId = order.id;
  if (crmChecklistOrderId) crmChecklistOrderId.textContent = `#${order.id}`;
  if (crmChecklistTotal) crmChecklistTotal.textContent = `₹${order.totalAmount}`;
  if (crmChecklistTitle) crmChecklistTitle.textContent = order.customerName;

  const resolvedPhone = resolveCrmOrderPhone(order);
  if (crmChecklistPhone) {
    if (resolvedPhone) {
      const waDigits = formatCrmWhatsAppUrlPhone(resolvedPhone);
      const parsed = parseExecutiveIndianMobile(waDigits || resolvedPhone);
      crmChecklistPhone.textContent = parsed ? formatPhoneDisplay(parsed.phone12) : resolvedPhone;
      crmChecklistPhone.hidden = false;
    } else {
      crmChecklistPhone.textContent = "";
      crmChecklistPhone.hidden = true;
    }
  }

  if (crmChecklistAddress) {
    if (order.address) {
      crmChecklistAddress.textContent = `Address: ${order.address}`;
      crmChecklistAddress.hidden = false;
    } else {
      crmChecklistAddress.textContent = "";
      crmChecklistAddress.hidden = true;
    }
  }

  const { items: checklistItems, isTruncatedLegacy } = getCrmOrderChecklistData(order);
  const checkedSet = new Set(Array.isArray(order.packedItemChecks) ? order.packedItemChecks : []);

  if (crmChecklistItemsContainer) {
    crmChecklistItemsContainer.replaceChildren();
    checklistItems.forEach((item) => {
      const isChecked = checkedSet.has(item.key);
      const row = makeElement("label", `crm-checklist-row${isChecked ? " is-checked" : ""}`);
      row.dataset.crmCheckKey = item.key;

      const left = makeElement("span", "crm-checklist-row-left");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "crm-checklist-checkbox";
      checkbox.checked = isChecked;
      checkbox.dataset.crmCheckKey = item.key;

      const nameEl = makeElement("span", "crm-checklist-item-name", item.label);
      left.append(checkbox, nameEl);

      const qtyBadge = makeElement("span", "crm-checklist-qty-badge", `× ${item.qty}`);
      row.append(left, qtyBadge);
      crmChecklistItemsContainer.append(row);
    });
  }

  if (crmChecklistLegacyNote) {
    crmChecklistLegacyNote.hidden = !isTruncatedLegacy;
  }
  if (crmChecklistEmpty) {
    crmChecklistEmpty.hidden = checklistItems.length > 0;
  }

  syncCrmChecklistProgress(order, checklistItems);
  crmChecklistModal.hidden = false;
  if (crmChecklistCloseBtn) {
    crmChecklistCloseBtn.focus({ preventScroll: true });
  }
}

function syncOpenCrmChecklistModalLive() {
  if (!crmChecklistModal || crmChecklistModal.hidden || !activeCrmChecklistOrderId) return;
  const order = crmOrdersList.find((item) => item.id === activeCrmChecklistOrderId);
  if (!order) {
    closeCrmChecklistModal();
    return;
  }

  const { items: checklistItems } = getCrmOrderChecklistData(order);
  const checkedSet = new Set(Array.isArray(order.packedItemChecks) ? order.packedItemChecks : []);
  if (crmChecklistItemsContainer) {
    crmChecklistItemsContainer.querySelectorAll(".crm-checklist-row").forEach((row) => {
      const key = String(row.dataset.crmCheckKey || "");
      const isChecked = checkedSet.has(key);
      row.classList.toggle("is-checked", isChecked);
      const cb = row.querySelector(".crm-checklist-checkbox");
      if (cb) {
        cb.checked = isChecked;
      }
    });
  }
  syncCrmChecklistProgress(order, checklistItems);
}

function closeCrmChecklistModal() {
  if (!crmChecklistModal || crmChecklistModal.hidden) return;
  crmChecklistModal.hidden = true;
  activeCrmChecklistOrderId = null;
}

function toggleCrmChecklistItem(orderId, itemKey, isChecked) {
  if (!isOwnerMode) return;
  const order = crmOrdersList.find((item) => item.id === orderId);
  if (!order) return;

  const nextChecks = new Set(Array.isArray(order.packedItemChecks) ? order.packedItemChecks : []);
  if (isChecked) {
    nextChecks.add(String(itemKey));
  } else {
    nextChecks.delete(String(itemKey));
  }
  order.packedItemChecks = [...nextChecks];

  const checklistItems = parseCrmOrderChecklistItems(order);
  if (crmChecklistItemsContainer) {
    const row = [...crmChecklistItemsContainer.querySelectorAll(".crm-checklist-row")]
      .find((el) => el.dataset.crmCheckKey === String(itemKey));
    if (row) {
      row.classList.toggle("is-checked", Boolean(isChecked));
    }
  }
  syncCrmChecklistProgress(order, checklistItems);
  persistCrmOrdersLocal();
  void updateCrmOrderFieldsInFirestore(order, {
    packedItemChecks: [...order.packedItemChecks]
  });
}

function markCrmOrderPackedFromChecklist() {
  if (!isOwnerMode || !activeCrmChecklistOrderId) return;
  const order = crmOrdersList.find((item) => item.id === activeCrmChecklistOrderId);
  if (!order) {
    closeCrmChecklistModal();
    return;
  }

  if (!order.stages.packed) {
    const now = Date.now();
    if (!order.stages.confirmed) {
      order.stages.confirmed = true;
      order.stages.confirmedAt = now;
    }
    order.stages.packed = true;
    order.stages.packedAt = now;
    persistCrmOrdersLocal();
    renderCrmOrders();
    void updateCrmOrderFieldsInFirestore(order, {
      confirmed: order.stages.confirmed,
      confirmedAt: order.stages.confirmedAt,
      packed: order.stages.packed,
      packedAt: order.stages.packedAt,
      stages: { ...order.stages }
    });
    showStoreToast("Order marked packed", { checkIcon: true });
  }

  closeCrmChecklistModal();
}

function initCrmFeature() {
  setCrmSyncStatus(navigator.onLine !== false);
  window.addEventListener("online", () => setCrmSyncStatus(true));
  window.addEventListener("offline", () => setCrmSyncStatus(false));

  if (ownerCrmBtn) {
    ownerCrmBtn.addEventListener("click", openCrmOverlay);
  }
  if (crmBackBtn) {
    crmBackBtn.addEventListener("click", closeCrmOverlay);
  }

  if (crmSearchInput) {
    crmSearchInput.addEventListener("input", (event) => {
      crmSearchQuery = event.target.value || "";
      syncCrmSearchClearButton();
      renderCrmOrders();
    });
  }
  if (crmSearchClear && crmSearchInput) {
    crmSearchClear.addEventListener("click", () => {
      crmSearchInput.value = "";
      crmSearchQuery = "";
      syncCrmSearchClearButton();
      renderCrmOrders();
      crmSearchInput.focus({ preventScroll: true });
    });
  }
  syncCrmSearchClearButton();

  if (crmFilterBar) {
    crmFilterBar.addEventListener("click", (event) => {
      const pill = event.target.closest("button[data-crm-filter]");
      if (!pill) return;
      const nextFilter = pill.dataset.crmFilter || "all";
      if (nextFilter === activeCrmFilter) return;

      activeCrmFilter = nextFilter;
      crmFilterBar.querySelectorAll("button[data-crm-filter]").forEach((btn) => {
        const isActive = btn === pill;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
      moveCrmFilterIndicator(pill, false);
      renderCrmOrders({ skipIndicatorMove: true });
    });
  }

  window.addEventListener("resize", () => {
    if (crmOverlay && !crmOverlay.hidden) {
      moveCrmFilterIndicator(getActiveCrmFilterPill(), true);
    }
  });

  if (crmOrdersListContainer) {
    crmOrdersListContainer.addEventListener("click", (event) => {
      const checklistBtn = event.target.closest("button[data-crm-open-checklist]");
      if (checklistBtn) {
        openCrmChecklistModal(checklistBtn.dataset.crmOpenChecklist);
        return;
      }

      const addPhoneBtn = event.target.closest("button[data-crm-add-phone]");
      if (addPhoneBtn) {
        editingCrmPhoneOrderId = addPhoneBtn.dataset.crmAddPhone || null;
        shouldFocusCrmPhoneInput = true;
        renderCrmOrders();
        return;
      }

      const cancelPhoneBtn = event.target.closest("button[data-crm-cancel-phone]");
      if (cancelPhoneBtn) {
        editingCrmPhoneOrderId = null;
        shouldFocusCrmPhoneInput = false;
        renderCrmOrders();
        return;
      }

      const savePhoneBtn = event.target.closest("button[data-crm-save-phone]");
      if (savePhoneBtn) {
        const orderId = savePhoneBtn.dataset.crmSavePhone;
        const editor = savePhoneBtn.closest(".crm-inline-phone-editor");
        const inputEl = editor ? editor.querySelector(".crm-inline-phone-input") : null;
        const saved = saveCrmOrderPhone(orderId, inputEl ? inputEl.value : "", { showToast: true });
        if (!saved) {
          showStoreToast("Enter a valid 10-digit Indian mobile number.");
          if (inputEl) inputEl.focus();
        }
        return;
      }

      const unlockBtn = event.target.closest("button[data-crm-unlock-order]");
      if (unlockBtn) {
        openCrmPinModal(unlockBtn.dataset.crmUnlockOrder);
        return;
      }

      const relockBtn = event.target.closest("button[data-crm-relock-order]");
      if (relockBtn) {
        const targetId = relockBtn.dataset.crmRelockOrder;
        if (targetId) {
          unlockedOrderIds.delete(targetId);
          renderCrmOrders({ skipIndicatorMove: true });
          showStoreToast("Order locked", { checkIcon: true });
        }
        return;
      }

      const stageBtn = event.target.closest("button[data-crm-stage-order]");
      if (stageBtn) {
        toggleCrmOrderStage(stageBtn.dataset.crmStageOrder, stageBtn.dataset.crmStageKey);
        return;
      }

      const waBtn = event.target.closest("button[data-crm-whatsapp]");
      if (waBtn) {
        openCrmWhatsAppUpdate(waBtn.dataset.crmWhatsapp);
        return;
      }

      const deleteBtn = event.target.closest("button[data-crm-delete]");
      if (deleteBtn) {
        deleteCrmOrder(deleteBtn.dataset.crmDelete);
        return;
      }

      const cardHeader = event.target.closest(".crm-card-header");
      if (!cardHeader) return;
      const toggleBtn = event.target.closest(".crm-expand-toggle");
      if (!toggleBtn && event.target.closest("a, button, input, .crm-inline-phone-editor")) return;
      const cardEl = cardHeader.closest(".crm-order-card");
      const targetOrderId = cardEl ? cardEl.dataset.orderId : "";
      if (!targetOrderId) return;

      if (expandedCrmOrderId === targetOrderId) {
        expandedCrmOrderId = null;
        renderCrmOrders({ skipIndicatorMove: true });
        return;
      }

      expandedCrmOrderId = targetOrderId;
      renderCrmOrders({ skipIndicatorMove: true });
      setTimeout(() => {
        const newlyExpanded = [...crmOrdersListContainer.querySelectorAll(".crm-order-card")]
          .find((el) => el.dataset.orderId === targetOrderId);
        if (newlyExpanded && window.innerWidth <= 768) {
          newlyExpanded.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 120);
    });

    crmOrdersListContainer.addEventListener("keydown", (event) => {
      const inputEl = event.target.closest(".crm-inline-phone-input");
      if (!inputEl) return;
      if (event.key === "Enter") {
        event.preventDefault();
        const saved = saveCrmOrderPhone(inputEl.dataset.crmPhoneInput, inputEl.value, { showToast: true });
        if (!saved) {
          showStoreToast("Enter a valid 10-digit Indian mobile number.");
          inputEl.focus();
        }
      } else if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        editingCrmPhoneOrderId = null;
        shouldFocusCrmPhoneInput = false;
        renderCrmOrders();
      }
    });
  }

  if (crmChecklistCloseBtn) {
    crmChecklistCloseBtn.addEventListener("click", closeCrmChecklistModal);
  }
  if (crmChecklistFooterClose) {
    crmChecklistFooterClose.addEventListener("click", closeCrmChecklistModal);
  }
  if (crmChecklistModal) {
    crmChecklistModal.addEventListener("click", (event) => {
      if (event.target === crmChecklistModal) {
        closeCrmChecklistModal();
      }
    });
  }
  if (crmChecklistItemsContainer) {
    crmChecklistItemsContainer.addEventListener("change", (event) => {
      const checkbox = event.target.closest(".crm-checklist-checkbox");
      if (!checkbox || !activeCrmChecklistOrderId) return;
      toggleCrmChecklistItem(activeCrmChecklistOrderId, checkbox.dataset.crmCheckKey, checkbox.checked);
    });
  }
  if (crmChecklistMarkPackedBtn) {
    crmChecklistMarkPackedBtn.addEventListener("click", markCrmOrderPackedFromChecklist);
  }

  if (crmPinCancelBtn) {
    crmPinCancelBtn.addEventListener("click", closeCrmPinModal);
  }
  if (crmPinModal) {
    crmPinModal.addEventListener("click", (event) => {
      if (event.target === crmPinModal) {
        closeCrmPinModal();
      }
    });
  }
  if (crmPinInput) {
    crmPinInput.addEventListener("input", () => {
      if (crmPinError) crmPinError.hidden = true;
    });
  }
  if (crmPinForm) {
    crmPinForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const enteredPin = String(crmPinInput ? crmPinInput.value : "").trim();
      if (enteredPin !== ORDER_UNLOCK_PIN) {
        if (crmPinError) {
          crmPinError.textContent = "Incorrect PIN. Please try again.";
          crmPinError.hidden = false;
        }
        if (crmPinInput) {
          crmPinInput.value = "";
          crmPinInput.focus({ preventScroll: true });
        }
        return;
      }

      const unlockedId = pendingPinUnlockOrderId;
      const nextAction = pendingPinUnlockAction;
      if (unlockedId) {
        unlockedOrderIds.add(unlockedId);
      }
      closeCrmPinModal();
      renderCrmOrders({ skipIndicatorMove: true });
      if (nextAction === "delete" && unlockedId) {
        deleteCrmOrder(unlockedId);
      } else {
        showStoreToast("Order unlocked for editing", { checkIcon: true });
      }
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && crmPinModal && !crmPinModal.hidden) {
      closeCrmPinModal();
    }
  });

  if (crmSectionTabs) {
    crmSectionTabs.addEventListener("click", (event) => {
      const tabBtn = event.target.closest("button[data-crm-tab]");
      if (!tabBtn) return;
      setActiveCrmTab(tabBtn.dataset.crmTab);
    });
  }

  if (crmFeedbackPane) {
    crmFeedbackPane.addEventListener("click", (event) => {
      const filterBtn = event.target.closest("button[data-feedback-filter]");
      if (filterBtn) {
        activeFeedbackFilter = filterBtn.dataset.feedbackFilter === "unread" ? "unread" : "all";
        crmFeedbackPane.querySelectorAll("button[data-feedback-filter]").forEach((btn) => {
          btn.classList.toggle("is-active", btn === filterBtn);
        });
        renderOwnerFeedbackList();
        return;
      }

      const readBtn = event.target.closest("button[data-feedback-read-id]");
      if (readBtn && isOwnerMode) {
        const fbId = readBtn.dataset.feedbackReadId;
        const target = feedbacksList.find((item) => item.id === fbId);
        if (!target) return;
        target.read = true;
        persistFeedbacksLocal();
        renderOwnerFeedbackList();
        void syncFeedbackPatchToFirestore(target, { read: true });
        return;
      }

      const copyBtn = event.target.closest("button[data-feedback-copy-id]");
      if (copyBtn && isOwnerMode) {
        const fbId = copyBtn.dataset.feedbackCopyId;
        const target = feedbacksList.find((item) => item.id === fbId);
        if (!target) return;
        copyTextToClipboard(formatFeedbackCopyText(target)).then((ok) => {
          if (!ok) {
            showStoreToast("Could not copy feedback.");
            return;
          }
          if (copyBtn._copiedResetTimer) {
            clearTimeout(copyBtn._copiedResetTimer);
          }
          copyBtn.textContent = "Copied!";
          copyBtn.classList.add("is-copied");
          copyBtn._copiedResetTimer = setTimeout(() => {
            copyBtn._copiedResetTimer = null;
            if (!copyBtn.isConnected) return;
            copyBtn.textContent = "Copy Feedback";
            copyBtn.classList.remove("is-copied");
          }, 1500);
        });
        return;
      }

      const delBtn = event.target.closest("button[data-feedback-delete-id]");
      if (delBtn && isOwnerMode) {
        const fbId = delBtn.dataset.feedbackDeleteId;
        const target = feedbacksList.find((item) => item.id === fbId);
        if (!target) return;
        if (!window.confirm("Delete this customer feedback entry?")) return;
        deletedFeedbackIds.add(target.id);
        if (target.firestoreDocId) deletedFeedbackIds.add(target.firestoreDocId);
        feedbacksList = feedbacksList.filter((item) => item.id !== fbId);
        persistFeedbacksLocal();
        renderOwnerFeedbackList();
        void syncFeedbackPatchToFirestore(target, { deleted: true });
        showStoreToast("Feedback deleted", { checkIcon: true });
      }
    });
  }

  updateFeedbackUnreadBadges();
}

initCrmFeature();
