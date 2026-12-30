/* ============================================================
   BARATH — Storefront State, Catalog, Recipes & Cart Engine
   ============================================================ */

const FREE_SHIPPING_THRESHOLD = 499;
const SHIPPING_FEE = 49;
const STORAGE_KEY = "BARATH_pantry_cart_v1";
const WHATSAPP_NUMBER = "917012983623";
const DISPLAY_PHONE = "+91 7012983623";
const OWNER_NAME = "MUHAMMED ALI";

let lastOrderMessage = "";

const PRODUCTS = [
  // ---------- SPICE POWDERS (8) ----------
  {
    id: "pepper-powder",
    name: "Malabar Black Pepper Powder",
    category: "powder",
    origin: "Wayanad, Malabar",
    badge: "Signature",
    badgeClass: "",
    signature: true,
    heat: 3,
    tastingNote: "Sharp citrus warmth, woody aroma & crisp bold crack.",
    description:
      "Harvested late on the vine from single-estate Malabar Tellicherry peppercorns and coarse stone-ground to release volatile piperine oils without dulling its bright citrus bite.",
    ingredients: "100% Whole Malabar Black Peppercorns (Piper nigrum)",
    bestFor: "Pepper chicken, rasam, eggs, soups, marinades",
    shelfLife: "12 months from milling",
    image: "images/pepper-powder.jpg",
    variants: [
      { size: "100g", price: 185 },
      { size: "250g", price: 425 },
      { size: "500g", price: 790 },
    ],
  },
  {
    id: "sambar-powder",
    name: "Classic Sambar Powder",
    category: "powder",
    origin: "Coimbatore Roast",
    badge: "Bestseller",
    badgeClass: "badge-hot",
    signature: true,
    heat: 2,
    tastingNote: "Slow-roasted lentils, curry leaves, coriander & red chili depth.",
    description:
      "Our house heirloom masala roasted separately by ingredient — golden coriander, chana dal, toor dal, fenugreek, dried red chilies, and crisp curry leaves — for authentic temple-style sambar aroma.",
    ingredients:
      "Coriander seeds, Guntur & Byadagi chilies, toor dal, chana dal, cumin, fenugreek, black pepper, turmeric, curry leaves, hing",
    bestFor: "Drumstick sambar, tiffin sambar, kara kuzhambu, roast veggies",
    shelfLife: "9 months from milling",
    image: "images/sambar-powder.jpg",
    variants: [
      { size: "100g", price: 120 },
      { size: "250g", price: 275 },
      { size: "500g", price: 510 },
    ],
  },
  {
    id: "turmeric-powder",
    name: "Erode Turmeric Powder",
    category: "powder",
    origin: "Erode, Tamil Nadu",
    badge: "High Curcumin",
    badgeClass: "",
    signature: false,
    heat: 1,
    tastingNote: "Earthy floral warmth with glowing sunlit golden color.",
    description:
      "Sun-cured heirloom Erode fingers naturally rich in curcumin, milled cool so a small pinch colors and perfumes curries, dals, and golden milk cleanly.",
    ingredients: "100% Pure Erode Heirloom Turmeric",
    bestFor: "Dals, curries, pickles, tadka, turmeric latte",
    shelfLife: "18 months from milling",
    image: "images/turmeric-powder.jpg",
    variants: [
      { size: "100g", price: 95 },
      { size: "250g", price: 215 },
      { size: "500g", price: 395 },
    ],
  },
  {
    id: "chili-powder",
    name: "Guntur Red Chili Powder",
    category: "powder",
    origin: "Guntur, Andhra",
    badge: "Fiery",
    badgeClass: "badge-hot",
    signature: false,
    heat: 3,
    tastingNote: "Clean radiant crimson heat with sun-dried fruity finish.",
    description:
      "Stemmed and sun-dried Guntur chilies stone-ground without added oils or artificial dyes. Vibrant heat that lifts everyday gravies, dry fries, and pickles.",
    ingredients: "100% Sun-Dried Guntur Red Chilies",
    bestFor: "Dry fries, fish curries, vindaloo, spice rubs",
    shelfLife: "12 months from milling",
    image: "images/chili-powder.jpg",
    variants: [
      { size: "100g", price: 110 },
      { size: "250g", price: 245 },
      { size: "500g", price: 455 },
    ],
  },
  {
    id: "rasam-powder",
    name: "Heritage Rasam Powder",
    category: "powder",
    origin: "Madurai Blend",
    badge: "Aromatic",
    badgeClass: "",
    signature: false,
    heat: 2,
    tastingNote: "Fragrant cracked pepper, roasted cumin & warm garlic-free dal.",
    description:
      "Coarsely milled specifically to steep clear and fragrant in hot tamarind broth — comforting, tangy-warm, and soothing on rainy evenings.",
    ingredients:
      "Black pepper, cumin, coriander seeds, toor dal, red chili, fenugreek, curry leaves, turmeric, hing",
    bestFor: "Tomato rasam, pepper rasam, lemon rasam, comforting broth",
    shelfLife: "9 months from milling",
    image: "images/rasam-powder.jpg",
    variants: [
      { size: "100g", price: 125 },
      { size: "250g", price: 285 },
      { size: "500g", price: 525 },
    ],
  },
  {
    id: "coriander-powder",
    name: "Roasted Coriander Powder",
    category: "powder",
    origin: "Indore Harvest",
    badge: "Daily Staple",
    badgeClass: "",
    signature: false,
    heat: 1,
    tastingNote: "Bright sweet-citrus nuttiness that gently thickens gravies.",
    description:
      "Plump, golden green-tinted coriander seeds gently dry-roasted before milling to unlock their lemony sweetness and full body.",
    ingredients: "100% Dry-Roasted Whole Coriander Seeds",
    bestFor: "Curries, kurma, dry sabzis, chutneys, marinades",
    shelfLife: "12 months from milling",
    image: "images/coriander-powder.jpg",
    variants: [
      { size: "100g", price: 85 },
      { size: "250g", price: 190 },
      { size: "500g", price: 345 },
    ],
  },
  {
    id: "cumin-powder",
    name: "Dry-Roasted Cumin Powder",
    category: "powder",
    origin: "Unjha, Gujarat",
    badge: "Small Batch",
    badgeClass: "",
    signature: false,
    heat: 1,
    tastingNote: "Deep smoky warmth with savory toasted jeera character.",
    description:
      "Bold Unjha cumin seeds toasted in small cast-iron pans until deeply fragrant, then finely milled to finish raitas, chaats, and rich lentils.",
    ingredients: "100% Dry-Roasted Whole Cumin Seeds",
    bestFor: "Raita, chaat, buttermilk, rajma, finishing tadka",
    shelfLife: "12 months from milling",
    image: "images/cumin-powder.jpg",
    variants: [
      { size: "100g", price: 135 },
      { size: "250g", price: 310 },
      { size: "500g", price: 575 },
    ],
  },
  {
    id: "garam-masala",
    name: "Royal Garam Masala Powder",
    category: "powder",
    origin: "Whole-Spice Blend",
    badge: "Fragrant",
    badgeClass: "",
    signature: false,
    heat: 2,
    tastingNote: "Velvety notes of green cardamom, clove, mace & cinnamon.",
    description:
      "A refined eleven-spice finishing blend crafted from whole aromatic barks and pods. Add at the very end of cooking to perfume gravies, Chettinad roasts, and pulaos.",
    ingredients:
      "Green cardamom, cinnamon, cloves, black cardamom, nutmeg, mace, bay leaf, star anise, cumin, coriander, black pepper",
    bestFor: "Paneer masala, biryani, pulao, festive curries",
    shelfLife: "9 months from milling",
    image: "images/garam-masala.jpg",
    variants: [
      { size: "100g", price: 195 },
      { size: "250g", price: 450 },
      { size: "500g", price: 840 },
    ],
  },

  // ---------- FRESH PASTES (4) ----------
  {
    id: "ginger-garlic-paste",
    name: "Fresh Ginger Garlic Paste",
    category: "paste",
    origin: "Cold-Ground Daily",
    badge: "Bestseller",
    badgeClass: "badge-paste",
    signature: true,
    heat: 2,
    tastingNote: "Clean fibrous brightness of farm ginger & country garlic.",
    description:
      "Equal parts young aromatic ginger and small-clove country garlic, cold-ground in small batches with a whisper of cold-pressed oil and sea salt. Zero synthetic preservatives or starch.",
    ingredients:
      "Fresh ginger (48%), fresh country garlic (44%), cold-pressed sunflower oil, sea salt, natural lime juice",
    bestFor: "Daily gravies, biryani, stir-fries, tandoori marinades",
    shelfLife: "6 months sealed · refrigerate after opening",
    image: "images/ginger-garlic-paste.jpg",
    variants: [
      { size: "200g", price: 135 },
      { size: "400g", price: 245 },
    ],
  },
  {
    id: "red-chili-garlic-paste",
    name: "Red Chili Garlic Paste",
    category: "paste",
    origin: "Coastal Recipe",
    badge: "Hot & Savory",
    badgeClass: "badge-hot",
    signature: false,
    heat: 3,
    tastingNote: "Fiery crimson chili folded with bold aromatic crushed garlic.",
    description:
      "Soaked whole red chilies ground velvety with fresh garlic cloves for instant depth in coastal curries, momo chutney, spicy noodles, and roasted paneer.",
    ingredients:
      "Soaked red chilies, fresh garlic, cold-pressed oil, sea salt, tamarind touch",
    bestFor: "Schezwan stir-fry, chutney, grilled fish, spicy eggs",
    shelfLife: "6 months sealed · refrigerate after opening",
    image: "images/red-chili-garlic-paste.jpg",
    variants: [
      { size: "200g", price: 155 },
      { size: "400g", price: 280 },
    ],
  },
  {
    id: "tamarind-paste",
    name: "Aged Tamarind Paste",
    category: "paste",
    origin: "Dharmapuri Grove",
    badge: "Thick Extract",
    badgeClass: "badge-paste",
    signature: false,
    heat: 1,
    tastingNote: "Glossy mahogany tang with mellow naturally aged sweetness.",
    description:
      "Seedless aged dark tamarind slowly steeped and strained into a smooth spoonable concentrate — no soaking, squeezing, or straining required on busy evenings.",
    ingredients: "Aged seedless tamarind pulp (85%), filtered water, sea salt",
    bestFor: "Sambar, rasam, pulihora, chaat chutneys, glazes",
    shelfLife: "12 months sealed",
    image: "images/tamarind-paste.jpg",
    variants: [
      { size: "200g", price: 145 },
      { size: "400g", price: 265 },
    ],
  },
  {
    id: "roasted-garlic-paste",
    name: "Country Garlic Paste",
    category: "paste",
    origin: "Kodaikanal Cloves",
    badge: "Small Batch",
    badgeClass: "badge-paste",
    signature: false,
    heat: 2,
    tastingNote: "Intense sweet-savory hill garlic crushed to a silky finish.",
    description:
      "Made solely from small, punchy mountain garlic cloves cold-ground with cold-pressed oil and sea salt. A single teaspoon transforms tadkas, soups, and roasted vegetables.",
    ingredients:
      "Hill country garlic (90%), cold-pressed sunflower oil, sea salt, lime juice",
    bestFor: "Garlic rasam, dal tadka, stir-fries, spreads, marinades",
    shelfLife: "6 months sealed · refrigerate after opening",
    image: "images/roasted-garlic-paste.jpg",
    variants: [
      { size: "200g", price: 150 },
      { size: "400g", price: 270 },
    ],
  },
];

const BUNDLE_PRODUCT = {
  id: "essentials-box",
  name: "Everyday Essentials Box (5 Jars)",
  size: "Bundle",
  price: 749,
  image: "images/sambar-powder.jpg",
};

const RECIPES = [
  {
    id: "pepper-roast",
    title: "Ghee Roast Black Pepper Chicken",
    time: "25 mins · Serves 3",
    summary:
      "Glossy, aromatic skillet chicken coated in cracked Malabar pepper and crisp curry leaves.",
    image: "images/pepper-powder.jpg",
    productIds: ["pepper-powder", "ginger-garlic-paste", "turmeric-powder"],
    ingredients: [
      "500g boneless chicken thighs, cubed",
      "1½ tbsp barath Malabar Black Pepper Powder",
      "1 tbsp barath Fresh Ginger Garlic Paste",
      "½ tsp barath Erode Turmeric Powder",
      "2 tbsp ghee, 1 sliced onion, fresh curry leaves, salt",
    ],
    steps: [
      "Warm ghee in a heavy skillet and sauté sliced onions with curry leaves until golden.",
      "Stir in barath Ginger Garlic Paste and cook 2 minutes until fragrant.",
      "Add chicken, turmeric, and salt; sear on medium-high until juices reduce and glaze.",
      "Finish generously with barath Black Pepper Powder and toss 2 more minutes before serving hot.",
    ],
  },
  {
    id: "temple-sambar",
    title: "Temple-Style Vegetable Sambar",
    time: "35 mins · Serves 4",
    summary:
      "Rich, deeply aromatic lentil stew layered with roasted sambar masala and tangy aged tamarind.",
    image: "images/sambar-powder.jpg",
    productIds: ["sambar-powder", "tamarind-paste", "turmeric-powder"],
    ingredients: [
      "¾ cup cooked toor dal, mashed smooth",
      "2 tbsp barath Classic Sambar Powder",
      "1 tbsp barath Aged Tamarind Paste dissolved in warm water",
      "½ tsp barath Erode Turmeric Powder",
      "Drumsticks, shallots, tomato, mustard seeds, curry leaves, ghee",
    ],
    steps: [
      "Simmer drumsticks, shallots, and tomato with turmeric and tamarind water until tender.",
      "Stir in mashed toor dal and barath Classic Sambar Powder; bring to a gentle frothy boil.",
      "Temper mustard seeds, dried chili, and curry leaves in hot ghee and pour right over the pot.",
    ],
  },
  {
    id: "coastal-chili-fry",
    title: "Coastal Red Chili Garlic Roast",
    time: "20 mins · Serves 3",
    summary:
      "Bold fiery weeknight roast powered by red chili garlic paste and warm fragrant garam masala.",
    image: "images/chettinad-masala.jpg",
    productIds: ["red-chili-garlic-paste", "chili-powder", "garam-masala"],
    ingredients: [
      "400g paneer cubes, mushrooms, or prawns",
      "2 tbsp barath Red Chili Garlic Paste",
      "½ tsp barath Guntur Red Chili Powder",
      "½ tsp barath Royal Garam Masala Powder",
      "1 sliced onion, curry leaves, coconut oil or ghee, lime wedge",
    ],
    steps: [
      "Heat oil and crisp curry leaves with sliced onions until lightly caramelized.",
      "Add barath Red Chili Garlic Paste and cook 2 minutes until oil separates glossy red.",
      "Toss in your protein or veggies with chili powder, sear until coated, and finish with garam masala and fresh lime.",
    ],
  },
];

// ---------- App State ----------
const state = {
  category: "all",
  search: "",
  sort: "featured",
  selectedVariants: {},
  cart: loadCart(),
  promoCode: null,
};

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // ignore storage errors
  }
}

function formatINR(amount) {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

function renderHeatDots(level) {
  let dots = "";
  for (let i = 1; i <= 3; i++) {
    dots += `<span class="heat-dot ${i <= level ? "on" : ""}"></span>`;
  }
  const label = level === 1 ? "Mild" : level === 2 ? "Medium" : "Hot";
  return `<span class="heat-meter" title="Heat level: ${label}" aria-label="Heat level: ${label}">${dots}</span>`;
}

// ---------- Render Signature Trio ----------
function renderSignature() {
  const container = document.getElementById("signatureGrid");
  const featured = PRODUCTS.filter((p) => p.signature);

  container.innerHTML = featured
    .map((p) => {
      const v = p.variants[0];
      return `
        <article class="sig-card">
          <div class="sig-media" data-quick-view="${p.id}">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            <span class="sig-tag">${p.badge}</span>
          </div>
          <div class="sig-body">
            <span class="sig-origin">${p.origin}</span>
            <h3 class="sig-title" data-quick-view="${p.id}">${p.name}</h3>
            <p class="sig-note">${p.tastingNote}</p>
            <div class="sig-foot">
              <div class="sig-price">${formatINR(v.price)} <span>/ ${v.size}</span></div>
              <button class="add-btn" data-quick-add="${p.id}">Add to Bag</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// ---------- Render Catalog ----------
function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchCat = state.category === "all" || p.category === state.category;
    if (!matchCat) return false;
    if (!query) return true;
    const hay = `${p.name} ${p.origin} ${p.tastingNote} ${p.category} ${p.ingredients}`.toLowerCase();
    return hay.includes(query);
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.variants[0].price - b.variants[0].price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.variants[0].price - a.variants[0].price);
  } else if (state.sort === "heat-desc") {
    list = [...list].sort((a, b) => b.heat - a.heat);
  } else if (state.sort === "name-asc") {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  }
  return list;
}

function renderCatalog() {
  const grid = document.getElementById("productGrid");
  const empty = document.getElementById("emptyState");
  const meta = document.getElementById("resultsMeta");

  const list = getFilteredProducts();
  meta.textContent = `Showing ${list.length} pantry ${list.length === 1 ? "item" : "items"}`;

  if (list.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");
  grid.innerHTML = list
    .map((p) => {
      const activeIdx = state.selectedVariants[p.id] ?? 0;
      const activeVariant = p.variants[activeIdx] || p.variants[0];
      const sizePills = p.variants
        .map(
          (v, idx) =>
            `<button type="button" class="size-pill ${idx === activeIdx ? "active" : ""}" data-select-size="${p.id}" data-variant-idx="${idx}">${v.size}</button>`
        )
        .join("");

      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="card-media" data-quick-view="${p.id}">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            <span class="card-badge ${p.badgeClass}">${p.badge}</span>
            <button type="button" class="quick-view-pill" data-quick-view="${p.id}">Quick View</button>
          </div>
          <div class="card-body">
            <div class="card-meta-row">
              <span class="card-origin">${p.origin}</span>
              ${renderHeatDots(p.heat)}
            </div>
            <h3 class="card-title" data-quick-view="${p.id}">${p.name}</h3>
            <p class="card-note">${p.tastingNote}</p>
            <div class="size-pills">${sizePills}</div>
            <div class="card-foot">
              <span class="card-price">${formatINR(activeVariant.price)}</span>
              <button type="button" class="add-btn" data-add-card="${p.id}">+ Add</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// ---------- Render Recipes ----------
function renderRecipes() {
  const grid = document.getElementById("recipesGrid");
  grid.innerHTML = RECIPES.map((r) => {
    const tags = r.productIds
      .map((id) => {
        const prod = PRODUCTS.find((p) => p.id === id);
        return prod
          ? `<span class="recipe-tag">${prod.name.replace(" Powder", "").replace(" Paste", "")}</span>`
          : "";
      })
      .join("");
    return `
      <article class="recipe-card" data-open-recipe="${r.id}">
        <img src="${r.image}" alt="${r.title}" loading="lazy" />
        <div class="recipe-card-body">
          <span class="recipe-meta">${r.time}</span>
          <h3>${r.title}</h3>
          <p>${r.summary}</p>
          <div class="recipe-tags">${tags}</div>
        </div>
      </article>
    `;
  }).join("");
}

// ---------- Cart Operations ----------
function addToCart(item, qty = 1) {
  const key = `${item.id}__${item.size}`;
  const existing = state.cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ ...item, key, qty });
  }
  saveCart();
  updateCartUI(true);
  showToast(`Added ${item.name} (${item.size}) to bag`);
}

function addProductToCart(productId, variantIdx = null, qty = 1) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;
  const idx = variantIdx !== null ? variantIdx : state.selectedVariants[p.id] ?? 0;
  const v = p.variants[idx] || p.variants[0];
  addToCart(
    {
      id: p.id,
      name: p.name,
      size: v.size,
      price: v.price,
      image: p.image,
    },
    qty
  );
}

function changeCartQty(key, delta) {
  const idx = state.cart.findIndex((c) => c.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
  updateCartUI(false);
}

function removeCartItem(key) {
  state.cart = state.cart.filter((c) => c.key !== key);
  saveCart();
  updateCartUI(false);
}

function computeTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = state.promoCode === "BARATH10" ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = subtotal - discount;
  const shipping = subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = afterDiscount + shipping;
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  return { subtotal, discount, afterDiscount, shipping, total, totalItems };
}

function updateCartUI(bumpBadge) {
  const countEl = document.getElementById("cartCount");
  const subtitleEl = document.getElementById("cartSubtitle");
  const itemsEl = document.getElementById("cartItems");
  const footerEl = document.getElementById("cartFooter");
  const shippingText = document.getElementById("shippingText");
  const shippingBar = document.getElementById("shippingBar");

  const { subtotal, discount, afterDiscount, shipping, total, totalItems } = computeTotals();

  countEl.textContent = totalItems;
  subtitleEl.textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"}`;

  if (bumpBadge) {
    countEl.classList.remove("bump");
    void countEl.offsetWidth;
    countEl.classList.add("bump");
  }

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const pct = Math.min(100, Math.round((afterDiscount / FREE_SHIPPING_THRESHOLD) * 100));
  shippingBar.style.width = `${pct}%`;
  if (subtotal === 0) {
    shippingText.innerHTML = `Add <strong>${formatINR(FREE_SHIPPING_THRESHOLD)}</strong> more for free shipping.`;
  } else if (remaining === 0) {
    shippingText.innerHTML = `You've unlocked <strong>free shipping</strong> on this order!`;
  } else {
    shippingText.innerHTML = `Add <strong>${formatINR(remaining)}</strong> more for free shipping.`;
  }

  if (state.cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <h3>Your bag is empty</h3>
        <p>Start with Malabar pepper powder, sambar powder, or fresh ginger garlic paste.</p>
        <button class="btn btn-primary btn-sm" id="emptyShopBtn">Browse Pantry</button>
      </div>
    `;
    footerEl.classList.add("hidden");
    const emptyShopBtn = document.getElementById("emptyShopBtn");
    if (emptyShopBtn) {
      emptyShopBtn.addEventListener("click", () => {
        closeCart();
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
      });
    }
    return;
  }

  footerEl.classList.remove("hidden");
  itemsEl.innerHTML = state.cart
    .map(
      (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <span class="cart-item-title">${item.name}</span>
              <button type="button" class="cart-item-remove" data-remove="${item.key}">Remove</button>
            </div>
            <span class="cart-item-size">${item.size}</span>
            <div class="cart-item-bottom">
              <div class="mini-stepper">
                <button type="button" data-qty-dec="${item.key}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-inc="${item.key}" aria-label="Increase quantity">+</button>
              </div>
              <span class="cart-item-price">${formatINR(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `
    )
    .join("");

  document.getElementById("cartSubtotal").textContent = formatINR(subtotal);
  document.getElementById("cartShipping").textContent = shipping === 0 ? "Free" : formatINR(shipping);
  document.getElementById("cartTotal").textContent = formatINR(total);

  const discountRow = document.getElementById("discountRow");
  if (discount > 0) {
    discountRow.classList.remove("hidden");
    document.getElementById("cartDiscount").textContent = `−${formatINR(discount)}`;
  } else {
    discountRow.classList.add("hidden");
  }
}

// ---------- Modals & Drawer Helpers ----------
function lockScroll(locked) {
  document.body.classList.toggle("lock-scroll", locked);
}

function openCart() {
  document.getElementById("cartBackdrop").classList.add("open");
  document.getElementById("cartBackdrop").setAttribute("aria-hidden", "false");
  lockScroll(true);
}

function closeCart() {
  document.getElementById("cartBackdrop").classList.remove("open");
  document.getElementById("cartBackdrop").setAttribute("aria-hidden", "true");
  lockScroll(false);
}

function openProductModal(productId) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;

  let modalVariantIdx = state.selectedVariants[p.id] ?? 0;
  let modalQty = 1;

  const body = document.getElementById("productModalBody");

  function draw() {
    const v = p.variants[modalVariantIdx] || p.variants[0];
    body.innerHTML = `
      <div class="modal-img-wrap">
        <img src="${p.image}" alt="${p.name}" />
      </div>
      <div class="modal-details">
        <div class="card-meta-row">
          <span class="eyebrow" style="margin:0;">${p.origin}</span>
          ${renderHeatDots(p.heat)}
        </div>
        <h2 id="modalProductTitle">${p.name}</h2>
        <div class="modal-price">${formatINR(v.price)} <span class="muted" style="font-size:0.88rem;font-weight:500;">/ ${v.size}</span></div>
        <p class="modal-desc">${p.description}</p>
        <div class="size-pills" style="margin-bottom:4px;">
          ${p.variants
            .map(
              (variant, idx) =>
                `<button type="button" class="size-pill ${idx === modalVariantIdx ? "active" : ""}" data-modal-size="${idx}">${variant.size} — ${formatINR(variant.price)}</button>`
            )
            .join("")}
        </div>
        <div class="modal-spec">
          <div><strong>Ingredients:</strong> ${p.ingredients}</div>
          <div><strong>Best For:</strong> ${p.bestFor}</div>
          <div><strong>Freshness:</strong> ${p.shelfLife}</div>
        </div>
        <div class="modal-qty-row">
          <div class="qty-stepper">
            <button type="button" id="modalQtyDec" aria-label="Decrease">−</button>
            <span id="modalQtyVal">${modalQty}</span>
            <button type="button" id="modalQtyInc" aria-label="Increase">+</button>
          </div>
          <button type="button" class="btn btn-primary" style="flex:1;" id="modalAddBtn">
            Add ${modalQty} to Bag · ${formatINR(v.price * modalQty)}
          </button>
        </div>
      </div>
    `;

    body.querySelectorAll("[data-modal-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        modalVariantIdx = Number(btn.dataset.modalSize);
        state.selectedVariants[p.id] = modalVariantIdx;
        renderCatalog();
        draw();
      });
    });

    body.querySelector("#modalQtyDec").addEventListener("click", () => {
      if (modalQty > 1) {
        modalQty--;
        draw();
      }
    });

    body.querySelector("#modalQtyInc").addEventListener("click", () => {
      modalQty++;
      draw();
    });

    body.querySelector("#modalAddBtn").addEventListener("click", () => {
      addProductToCart(p.id, modalVariantIdx, modalQty);
      closeProductModal();
      openCart();
    });
  }

  draw();
  const backdrop = document.getElementById("productModalBackdrop");
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  lockScroll(true);
}

function closeProductModal() {
  const backdrop = document.getElementById("productModalBackdrop");
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  lockScroll(false);
}

function openRecipeModal(recipeId) {
  const r = RECIPES.find((x) => x.id === recipeId);
  if (!r) return;

  const body = document.getElementById("recipeModalBody");
  body.innerHTML = `
    <img src="${r.image}" alt="${r.title}" class="recipe-modal-hero" />
    <div class="recipe-modal-content">
      <p class="eyebrow">${r.time}</p>
      <h2 id="recipeModalTitle">${r.title}</h2>
      <p class="muted" style="margin:6px 0 0;">${r.summary}</p>
      <div class="recipe-columns">
        <div>
          <h4>Ingredients</h4>
          <ul>${r.ingredients.map((i) => `<li>${i}</li>`).join("")}</ul>
        </div>
        <div>
          <h4>Method</h4>
          <ol>${r.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-full" id="addRecipeSpicesBtn">
        Add All ${r.productIds.length} barath Spices Used
      </button>
    </div>
  `;

  body.querySelector("#addRecipeSpicesBtn").addEventListener("click", () => {
    r.productIds.forEach((id) => addProductToCart(id, 0, 1));
    closeRecipeModal();
    openCart();
  });

  const backdrop = document.getElementById("recipeModalBackdrop");
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  lockScroll(true);
}

function closeRecipeModal() {
  const backdrop = document.getElementById("recipeModalBackdrop");
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  lockScroll(false);
}

// ---------- Toast ----------
function showToast(message) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  container.appendChild(el);
  requestAnimationFrame(() => el.classList.add("show"));
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 260);
  }, 2600);
}

// ---------- Category Filter Switch ----------
function setCategory(category) {
  state.category = category;
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    const active = tab.dataset.category === category;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });
  renderCatalog();
}

// ---------- Event Wiring ----------
function initEvents() {
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  });

  document.querySelectorAll("[data-filter-link]").forEach((link) => {
    link.addEventListener("click", () => {
      setCategory(link.dataset.filterLink);
      document.getElementById("mobileNavOverlay").classList.remove("open");
      lockScroll(false);
    });
  });

  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => setCategory(tab.dataset.category));
  });

  const catalogSearch = document.getElementById("catalogSearchInput");
  const headerSearch = document.getElementById("headerSearchInput");
  const headerSearchBar = document.getElementById("headerSearchBar");

  function syncSearch(val) {
    state.search = val;
    if (catalogSearch.value !== val) catalogSearch.value = val;
    if (headerSearch.value !== val) headerSearch.value = val;
    renderCatalog();
  }

  catalogSearch.addEventListener("input", (e) => syncSearch(e.target.value));
  headerSearch.addEventListener("input", (e) => {
    syncSearch(e.target.value);
    if (e.target.value.trim().length > 0) {
      document.getElementById("shop").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  document.getElementById("searchToggleBtn").addEventListener("click", () => {
    const open = headerSearchBar.classList.toggle("open");
    headerSearchBar.setAttribute("aria-hidden", open ? "false" : "true");
    if (open) setTimeout(() => headerSearch.focus(), 120);
  });

  document.getElementById("searchCloseBtn").addEventListener("click", () => {
    headerSearchBar.classList.remove("open");
    headerSearchBar.setAttribute("aria-hidden", "true");
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.search = "";
    catalogSearch.value = "";
    headerSearch.value = "";
    state.sort = "featured";
    document.getElementById("sortSelect").value = "featured";
    setCategory("all");
  });

  document.body.addEventListener("click", (e) => {
    const sizeBtn = e.target.closest("[data-select-size]");
    if (sizeBtn) {
      state.selectedVariants[sizeBtn.dataset.selectSize] = Number(sizeBtn.dataset.variantIdx);
      renderCatalog();
      return;
    }

    const addCardBtn = e.target.closest("[data-add-card]");
    if (addCardBtn) {
      addProductToCart(addCardBtn.dataset.addCard);
      return;
    }

    const quickAddBtn = e.target.closest("[data-quick-add]");
    if (quickAddBtn) {
      addProductToCart(quickAddBtn.dataset.quickAdd, 0, 1);
      return;
    }

    const quickViewBtn = e.target.closest("[data-quick-view]");
    if (quickViewBtn) {
      openProductModal(quickViewBtn.dataset.quickView);
      return;
    }

    const recipeCard = e.target.closest("[data-open-recipe]");
    if (recipeCard) {
      openRecipeModal(recipeCard.dataset.openRecipe);
      return;
    }

    const decBtn = e.target.closest("[data-qty-dec]");
    if (decBtn) {
      changeCartQty(decBtn.dataset.qtyDec, -1);
      return;
    }

    const incBtn = e.target.closest("[data-qty-inc]");
    if (incBtn) {
      changeCartQty(incBtn.dataset.qtyInc, 1);
      return;
    }

    const removeBtn = e.target.closest("[data-remove]");
    if (removeBtn) {
      removeCartItem(removeBtn.dataset.remove);
      return;
    }
  });

  document.getElementById("addBundleBtn").addEventListener("click", () => {
    addToCart(BUNDLE_PRODUCT, 1);
    openCart();
  });

  document.getElementById("cartOpenBtn").addEventListener("click", openCart);
  document.getElementById("cartCloseBtn").addEventListener("click", closeCart);
  document.getElementById("cartBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "cartBackdrop") closeCart();
  });

  const mobileOverlay = document.getElementById("mobileNavOverlay");
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    mobileOverlay.classList.add("open");
    lockScroll(true);
  });
  document.getElementById("mobileMenuCloseBtn").addEventListener("click", () => {
    mobileOverlay.classList.remove("open");
    lockScroll(false);
  });
  mobileOverlay.addEventListener("click", (e) => {
    if (e.target === mobileOverlay) {
      mobileOverlay.classList.remove("open");
      lockScroll(false);
    }
  });

  document.getElementById("productModalClose").addEventListener("click", closeProductModal);
  document.getElementById("productModalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "productModalBackdrop") closeProductModal();
  });
  document.getElementById("recipeModalClose").addEventListener("click", closeRecipeModal);
  document.getElementById("recipeModalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "recipeModalBackdrop") closeRecipeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart();
      closeProductModal();
      closeRecipeModal();
      mobileOverlay.classList.remove("open");
      document.getElementById("checkoutModalBackdrop").classList.remove("open");
      lockScroll(false);
    }
  });

  document.getElementById("promoForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("promoInput");
    const msg = document.getElementById("promoMsg");
    const code = input.value.trim().toUpperCase();
    if (code === "BARATH10") {
      state.promoCode = "BARATH10";
      msg.className = "promo-msg ok";
      msg.textContent = "BARATH10 applied — 10% off your order!";
      updateCartUI(false);
      showToast("Promo code BARATH10 applied");
    } else if (!code) {
      state.promoCode = null;
      msg.textContent = "";
      updateCartUI(false);
    } else {
      msg.className = "promo-msg err";
      msg.textContent = "Invalid code. Try BARATH10 for 10% off.";
    }
  });

  // Open WhatsApp Order Details Modal
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) return;
    const { subtotal, discount, shipping, total, totalItems } = computeTotals();
    document.getElementById("checkoutFormSummary").innerHTML = `
      <div class="total-row"><span>Items</span><strong>${totalItems}</strong></div>
      <div class="total-row"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
      ${discount > 0 ? `<div class="total-row"><span>Discount (${state.promoCode})</span><span class="discount-val">−${formatINR(discount)}</span></div>` : ""}
      <div class="total-row"><span>Shipping</span><span>${shipping === 0 ? "Free" : formatINR(shipping)}</span></div>
      <div class="total-row total-grand"><span>Total</span><span>${formatINR(total)}</span></div>
    `;
    document.getElementById("checkoutFormView").classList.remove("hidden");
    document.getElementById("checkoutSuccessView").classList.add("hidden");
    closeCart();
    const checkoutBackdrop = document.getElementById("checkoutModalBackdrop");
    checkoutBackdrop.classList.add("open");
    checkoutBackdrop.setAttribute("aria-hidden", "false");
    lockScroll(true);
    setTimeout(() => document.getElementById("custName").focus(), 140);
  });

  // Close WhatsApp modal
  function closeCheckoutModal() {
    const checkoutBackdrop = document.getElementById("checkoutModalBackdrop");
    checkoutBackdrop.classList.remove("open");
    checkoutBackdrop.setAttribute("aria-hidden", "true");
    lockScroll(false);
  }

  document.getElementById("checkoutModalClose").addEventListener("click", closeCheckoutModal);
  document.getElementById("checkoutModalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "checkoutModalBackdrop") closeCheckoutModal();
  });

  // Build WhatsApp message & send directly to 7012983623 (MUHAMMED ALI)
  document.getElementById("whatsappOrderForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("custName");
    const phoneEl = document.getElementById("custPhone");
    const addrEl = document.getElementById("custAddress");
    const notesEl = document.getElementById("custNotes");

    const name = nameEl.value.trim();
    const phone = phoneEl.value.trim();
    const address = addrEl.value.trim();
    const notes = notesEl.value.trim();

    if (!name) {
      showToast("Please enter your name");
      nameEl.focus();
      return;
    }
    if (!address) {
      showToast("Please enter your delivery address");
      addrEl.focus();
      return;
    }

    const { subtotal, discount, shipping, total, totalItems } = computeTotals();
    const orderNum = "BRT-" + Math.floor(1000 + Math.random() * 9000);
    const lines = state.cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.size}) x ${item.qty} = ${formatINR(item.price * item.qty)}`
    );

    const msgLines = [
      `Hello ${OWNER_NAME}, I would like to place an order from *barath.*`,
      ``,
      `*Order #${orderNum}*`,
      `------------------------`,
      ...lines,
      `------------------------`,
      `Subtotal: ${formatINR(subtotal)}`,
    ];
    if (discount > 0) {
      msgLines.push(`Discount (${state.promoCode}): -${formatINR(discount)}`);
    }
    msgLines.push(`Shipping: ${shipping === 0 ? "Free" : formatINR(shipping)}`);
    msgLines.push(`*Total: ${formatINR(total)}*`);
    msgLines.push(``);
    msgLines.push(`*Delivery Details:*`);
    msgLines.push(`Name: ${name}`);
    if (phone) msgLines.push(`Phone: ${phone}`);
    msgLines.push(`Address: ${address}`);
    if (notes) msgLines.push(`Notes: ${notes}`);

    lastOrderMessage = msgLines.join("\n");
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lastOrderMessage)}`;

    document.getElementById("checkoutOrderRef").textContent = `Order #${orderNum} · ${DISPLAY_PHONE}`;
    document.getElementById("checkoutSummary").innerHTML = `
      <div class="total-row"><span>Recipient</span><strong>${OWNER_NAME}</strong></div>
      <div class="total-row"><span>Items</span><strong>${totalItems}</strong></div>
      ${discount > 0 ? `<div class="total-row"><span>Discount</span><span class="discount-val">−${formatINR(discount)}</span></div>` : ""}
      <div class="total-row"><span>Shipping</span><span>${shipping === 0 ? "Free" : formatINR(shipping)}</span></div>
      <div class="total-row total-grand"><span>Total</span><span>${formatINR(total)}</span></div>
    `;
    document.getElementById("waDirectLink").setAttribute("href", waUrl);

    // Open WhatsApp immediately in user submit event
    window.open(waUrl, "_blank", "noopener,noreferrer");

    // Clear cart & switch to confirmation view
    state.cart = [];
    state.promoCode = null;
    saveCart();
    document.getElementById("promoInput").value = "";
    document.getElementById("promoMsg").textContent = "";
    document.getElementById("whatsappOrderForm").reset();
    updateCartUI(false);

    document.getElementById("checkoutFormView").classList.add("hidden");
    document.getElementById("checkoutSuccessView").classList.remove("hidden");
    showToast(`Order opened in WhatsApp for ${OWNER_NAME}`);
  });

  document.getElementById("copyOrderBtn").addEventListener("click", async () => {
    if (!lastOrderMessage) return;
    try {
      await navigator.clipboard.writeText(lastOrderMessage);
      showToast("Order message copied!");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = lastOrderMessage;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Order message copied!");
    }
  });

  document.getElementById("checkoutDoneBtn").addEventListener("click", closeCheckoutModal);

  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("newsletterEmail");
    const email = emailInput.value.trim();
    if (!email || !email.includes("@")) {
      showToast("Please enter a valid email address");
      emailInput.focus();
      return;
    }
    emailInput.value = "";
    showToast("Welcome to the barath Spice Dispatch!");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// ---------- Boot ----------
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("countAll").textContent = PRODUCTS.length;
  document.getElementById("countPowders").textContent = PRODUCTS.filter((p) => p.category === "powder").length;
  document.getElementById("countPastes").textContent = PRODUCTS.filter((p) => p.category === "paste").length;

  renderSignature();
  renderCatalog();
  renderRecipes();
  updateCartUI(false);
  initEvents();
});
