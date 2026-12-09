/* Watch Store: shared data, cart and page logic for the static HTML site. */

/* ---------- Site settings: edit these ---------- */
const SITE = {
  name: "Watch Store",
  phoneDisplay: "+91 77366 70950",
  phoneHref: "tel:+917736670950",
  whatsappDisplay: "+91 77366 70950",
  // WhatsApp links need the full international number, digits only (country code, no "+").
  whatsappNumber: "917736670950",
  instagramHandle: "@iyaz_li_",
  instagramUrl: "https://instagram.com/iyaz_li_",
  email: "iyaskanichirakkal.y@gmail.com",
  currency: "₹",
  locale: "en-IN",
};

/* ---------- Products ----------
   price: a number shows the price and "Add to Cart". Prices marked SAMPLE are placeholders.
          null shows "Price on request" and an "Enquire on WhatsApp" button.
   image: a file in the images/ folder, or null for a placeholder.
   own:   true for your own Watch Store products. */
const PRODUCTS = [
  {
    id: "aurelia-steel", own: true, brand: "Watch Store", name: "Aurelia Steel", category: "Dress", price: 6999, // SAMPLE price: replace with yours
    image: "images/own-aurelia-steel.png",
    summary: "Silver Sunray Dial · Steel Bracelet",
    description: "A silver sunray dial framed by a fluted steel bezel, with a date window and a brushed-and-polished steel bracelet.",
    variant: "Steel bracelet",
    specs: [["Dial", "Silver sunray"], ["Bezel", "Fluted steel"], ["Bracelet", "Stainless steel"], ["Complication", "Date"]],
  },
  {
    id: "aviator-blue", own: true, brand: "Watch Store", name: "Aviator Blue", category: "Sports", price: 5499, // SAMPLE price: replace with yours
    image: "images/own-aviator-blue.jpg",
    summary: "Blue Dial · Black Leather Strap",
    description: "A blue pilot-style watch with large Arabic numerals, an inner 24-hour scale, a date window and a black leather strap.",
    variant: "Black leather strap",
    specs: [["Dial", "Blue, Arabic numerals, 24-hour scale"], ["Case", "Blue"], ["Strap", "Black leather"], ["Complication", "Date"]],
  },
  {
    id: "skeleton-chronograph-gold", own: true, brand: "Watch Store", name: "Skeleton Chronograph Gold", category: "Chronograph", price: 8999, // SAMPLE price: replace with yours
    image: "images/own-skeleton-chronograph-gold.jpg",
    summary: "Gold Case · Skeleton Dial",
    description: "A gold chronograph with a white Roman-numeral dial, three sub-dials over an open skeleton centre, and a black leather strap.",
    variant: "Black leather strap",
    specs: [["Case", "Gold tone"], ["Dial", "White, Roman numerals, skeleton centre"], ["Sub-dials", "Three"], ["Strap", "Black leather"]],
  },
  {
    id: "heritage-dress-gold", own: true, brand: "Watch Store", name: "Heritage Dress Gold", category: "Dress", price: 7499, // SAMPLE price: replace with yours
    image: "images/own-heritage-dress-gold.jpg",
    summary: "White Dial · Black Leather Strap",
    description: "A slim gold dress watch with a clean white dial, three sub-dials and gold hands, on a black croc-pattern leather strap.",
    variant: "Black leather strap",
    specs: [["Case", "Gold tone"], ["Dial", "White, three sub-dials"], ["Strap", "Black croc-pattern leather"]],
  },
  {
    id: "citizen-automatic-open-heart", brand: "Citizen", name: "Automatic Open Heart, Two-Tone", category: "Automatic", price: 24999, // SAMPLE price: replace with yours
    image: "images/citizen-automatic-open-heart-2.jpg",
    summary: "Open Heart Dial · Two-Tone Bracelet",
    description: "A patterned silver dial with gold Roman numerals and an open-heart window onto the automatic movement, on a two-tone steel and gold bracelet.",
    variant: "Two-tone bracelet",
    specs: [["Movement", "Automatic"], ["Dial", "Silver, gold Roman numerals, open heart"], ["Bracelet", "Two-tone steel and gold"]],
  },
  {
    id: "pagani-design-day-date-gold", brand: "Pagani Design", name: "Automatic Day-Date, Gold", category: "Automatic", price: 12999, // SAMPLE price: replace with yours
    image: "images/pagani-design-day-date-gold.jpg",
    summary: "White Dial · Gold Bracelet",
    description: "A gold watch with a fluted bezel, a white dial with gold Roman numerals, day and date windows, and a gold link bracelet.",
    variant: "Gold bracelet",
    specs: [["Movement", "Automatic"], ["Water Resistance", "100m / 330ft"], ["Dial", "White, Roman numerals"], ["Complications", "Day and date"], ["Bracelet", "Gold tone"]],
  },
  {
    id: "pagani-design-day-date-meteorite", brand: "Pagani Design", name: "Automatic Day-Date, Meteorite", category: "Automatic", price: 13999, // SAMPLE price: replace with yours
    image: "images/pagani-design-day-date-silver.jpg",
    summary: "Meteorite Dial · Steel Bracelet",
    description: "A fluted steel bezel and a textured meteorite-style silver dial with baton markers, day and date windows, on a steel bracelet.",
    variant: "Steel bracelet",
    specs: [["Movement", "Automatic"], ["Water Resistance", "100m / 330ft"], ["Dial", "Silver meteorite pattern"], ["Complications", "Day and date"], ["Bracelet", "Stainless steel"]],
  },
  {
    id: "britime-open-balance-green", brand: "Britime London", name: "Open Balance, Green", category: "Dress", price: 8499, // SAMPLE price: replace with yours
    image: "images/britime-open-balance-green.jpg",
    summary: "Green Dial · Green Leather Strap",
    description: "A gold case and green Roman-numeral dial, with a small hours-and-minutes dial above an open balance-wheel window, on a green leather strap.",
    variant: "Green leather strap",
    specs: [["Case", "Gold tone"], ["Dial", "Green, Roman numerals, open balance"], ["Strap", "Green leather"]],
  },
  {
    id: "matrix-day-date-teal", brand: "Matrix", name: "Day-Date, Teal", category: "Sports", price: 2999, // SAMPLE price: replace with yours
    image: "images/matrix-day-date-teal.webp",
    summary: "Teal Dial · Steel Bracelet",
    description: "A teal sunray dial with day and date windows and a small sub-dial, in a polished steel case on a steel link bracelet.",
    variant: "Steel bracelet",
    specs: [["Dial", "Teal sunray, sub-dial"], ["Complications", "Day and date"], ["Bracelet", "Stainless steel"]],
  },
  {
    id: "rolex-submariner-date", brand: "Rolex", name: "Submariner Date", category: "Sports", price: 1150000, // SAMPLE price: replace with yours
    image: null,
    summary: "Black Dial · Steel Bracelet",
    description: "Black dial and black rotating diver's bezel with a date window, on a steel bracelet.",
    variant: "Steel bracelet",
    specs: [["Dial", "Black"], ["Bezel", "Black rotating"], ["Bracelet", "Stainless steel"]],
  },
  {
    id: "rolex-gmt-master-pepsi", brand: "Rolex", name: "GMT-Master “Pepsi” (Vintage)", category: "Sports", price: 1800000, // SAMPLE price: replace with yours
    image: null,
    summary: "Blue & Red Bezel · Steel Bracelet",
    description: "A vintage GMT-Master with the blue and red 24-hour bezel, black dial and steel bracelet.",
    variant: "Steel bracelet",
    specs: [["Dial", "Black"], ["Bezel", "Blue and red 24-hour"], ["Bracelet", "Stainless steel"]],
  },
];
const CATEGORIES = ["Automatic", "Chronograph", "Dress", "Sports"];
const FEATURED_IDS = ["citizen-automatic-open-heart", "pagani-design-day-date-gold", "britime-open-balance-green"];

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
const pick = (ids) => ids.map(getProduct).filter(Boolean);
const brands = () => [...new Set(PRODUCTS.map((p) => p.brand))];
const fullName = (p) => `${p.brand} ${p.name}`;
const formatPrice = (n) => SITE.currency + n.toLocaleString(SITE.locale);
const priceLabel = (p) => (typeof p.price === "number" ? formatPrice(p.price) : "Price on request");
const icon = (name, cls = "") => `<span aria-hidden="true" class="material-symbols-outlined ${cls}">${name}</span>`;
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
const placeholder = (label) =>
  `<div class="img-fallback absolute inset-0" role="img" aria-label="${esc(label)}">${icon("watch", "text-[40px]")}</div>`;
/* Product photos are shot on white, so show them whole on a white background. */
const productImg = (p, extra = "") =>
  p.image
    ? `<img src="${p.image}" alt="${esc(fullName(p))}" loading="lazy" class="absolute inset-0 w-full h-full object-contain p-gutter-md ${extra}">`
    : placeholder(fullName(p) + " (photo coming soon)");

function whatsappUrl(text) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
function enquire(id) {
  const p = getProduct(id);
  if (!p) return;
  window.open(whatsappUrl(`Hello ${SITE.name}, I have a question about the ${fullName(p)}.`), "_blank", "noopener");
}

/* Missing photo files show a quiet placeholder instead of a broken image. */
document.addEventListener(
  "error",
  (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || img.dataset.failed) return;
    img.dataset.failed = "1";
    const ph = document.createElement("div");
    ph.className = "img-fallback absolute inset-0";
    ph.setAttribute("role", "img");
    ph.setAttribute("aria-label", img.alt);
    ph.innerHTML = icon("watch", "text-[40px]");
    img.replaceWith(ph);
  },
  true,
);

/* ---------- Cart (saved in localStorage) ---------- */
const CART_KEY = "watch_store_cart";
function getCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    // Keep only items that still exist and have a price.
    return Array.isArray(parsed) ? parsed.filter((i) => typeof getProduct(i.id)?.price === "number") : [];
  } catch (e) {
    return [];
  }
}
function saveCart(cart) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
  updateBadge();
}
const cartCount = () => getCart().reduce((s, i) => s + i.qty, 0);
const cartSubtotal = () => getCart().reduce((s, i) => s + i.price * i.qty, 0);

function addProductToCart(id) {
  const p = getProduct(id);
  if (!p || typeof p.price !== "number") return;
  const cart = getCart();
  const existing = cart.find((i) => i.id === p.id);
  if (existing) existing.qty += 1;
  else cart.push({ id: p.id, name: fullName(p), price: p.price, variant: p.variant, image: p.image, qty: 1 });
  saveCart(cart);
  return p;
}
/* Add a watch, then go to the cart page (the cart shows "added" once it opens). */
function addAndOpenCart(id) {
  const p = addProductToCart(id);
  if (!p) return;
  try { sessionStorage.setItem("watch_store_added", fullName(p)); } catch (e) {}
  location.href = "cart.html";
}
function updateQty(index, delta) {
  const cart = getCart();
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveCart(cart);
}
function removeItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

let toastTimer;
function showToast(message) {
  let toast = $("#toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.setAttribute("role", "status");
    toast.className = "hidden fixed bottom-6 right-6 z-50 bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded-sm border border-light-outline-variant items-center gap-gutter-sm";
    document.body.appendChild(toast);
  }
  toast.innerHTML = icon("check_circle", "text-[18px]") + `<span class="font-body text-label-lg">${esc(message)}</span>`;
  toast.classList.remove("hidden");
  toast.classList.add("flex");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
    toast.classList.remove("flex");
  }, 2400);
}

/* ---------- Header & footer ---------- */
const NAV = [
  { href: "index.html", label: "Home", pages: ["home"] },
  { href: "shop.html", label: "Shop", pages: ["shop", "product"] },
  { href: "contact.html", label: "Contact", pages: ["contact"] },
];

function renderHeader(page) {
  const el = $("#site-header");
  if (!el) return;
  const desktop = NAV.map((n) =>
    n.pages.includes(page)
      ? `<a href="${n.href}" aria-current="page" class="font-body text-label-lg uppercase tracking-widest text-light-primary border-b border-light-primary pb-1">${n.label}</a>`
      : `<a href="${n.href}" class="font-body text-label-lg uppercase tracking-widest text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-200">${n.label}</a>`,
  ).join("");
  const mobileItems = [NAV[0], NAV[1], { href: "cart.html", label: "Cart", pages: ["cart"] }, NAV[2]];
  const mobile = mobileItems
    .map((n) => `<a href="${n.href}" class="font-body text-label-lg uppercase tracking-widest ${n.pages.includes(page) ? "text-light-primary" : "text-light-on-surface-variant"}">${n.label}</a>`)
    .join("");
  const cartActive = page === "cart" ? "bg-light-surface-container" : "hover:bg-light-surface-container";

  const hero = page === "home" ? $("[data-hero]") : null;
  // Over the home hero the header floats on top of the banner (fixed); elsewhere it is sticky.
  el.className = `site-header ${hero ? "fixed inset-x-0" : "sticky"} top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant`;
  el.innerHTML = `
    <div class="header-bar max-w-[1360px] mx-auto px-gutter-lg h-20 flex items-center justify-between gap-gutter-lg">
      <a href="index.html" class="font-headline text-title-lg sm:text-headline-md tracking-wider sm:tracking-widest uppercase whitespace-nowrap text-light-on-surface">${SITE.name}</a>
      <nav aria-label="Primary" class="hidden md:flex items-center gap-gutter-xl">${desktop}</nav>
      <div class="flex items-center gap-gutter-sm">
        <a href="shop.html" aria-label="Search collection" class="header-icon inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-200">${icon("search", "text-[20px]")}</a>
        <a href="cart.html" aria-label="Cart" class="header-icon relative inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface transition-colors duration-200 ${cartActive}">
          ${icon("shopping_cart", "text-[20px]")}
          <span id="nav-bag-count" class="header-badge hidden absolute top-1 right-1 min-w-4 h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-mono text-[11px] items-center justify-center tabular-nums"></span>
        </a>
        <button id="mobile-menu-btn" type="button" aria-label="Toggle navigation menu" aria-expanded="false" class="header-icon md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-200">${icon("menu", "text-[22px]")}</button>
      </div>
    </div>
    <div id="mobile-menu" class="hidden md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-gutter-md">
      <nav class="flex flex-col gap-gutter-md">${mobile}</nav>
    </div>`;

  let menuOpen = false;
  // Transparent while the hero is behind the header (and the mobile menu is closed).
  const updateTransparency = () => {
    const overHero = hero && window.scrollY < hero.offsetHeight - el.offsetHeight;
    el.classList.toggle("is-transparent", Boolean(overHero) && !menuOpen);
  };
  if (hero) {
    window.addEventListener("scroll", updateTransparency, { passive: true });
    window.addEventListener("resize", updateTransparency);
    updateTransparency();
  }

  $("#mobile-menu-btn").addEventListener("click", (e) => {
    menuOpen = $("#mobile-menu").classList.toggle("hidden") === false;
    e.currentTarget.setAttribute("aria-expanded", String(menuOpen));
    e.currentTarget.innerHTML = icon(menuOpen ? "close" : "menu", "text-[22px]");
    updateTransparency();
  });
  updateBadge();
}

function updateBadge() {
  const badge = $("#nav-bag-count");
  if (!badge) return;
  const n = cartCount();
  badge.textContent = n;
  badge.classList.toggle("hidden", n === 0);
  badge.classList.toggle("flex", n > 0);
}

function renderFooter() {
  const el = $("#site-footer");
  if (!el) return;
  const links = [["index.html", "Home"], ["shop.html", "Shop Collection"], ["cart.html", "Cart"], ["contact.html", "Contact Us"]]
    .map(([h, l]) => `<a href="${h}" class="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary">${l}</a>`)
    .join("");
  el.className = "bg-light-primary-container text-light-on-primary-container border-t border-light-outline-variant";
  el.innerHTML = `
    <div class="max-w-[1360px] mx-auto px-gutter-lg py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
      <div class="md:col-span-5 flex flex-col gap-gutter-md">
        <span class="font-headline text-headline-md tracking-widest uppercase text-light-on-primary">${SITE.name}</span>
        <p class="font-body text-body-md text-light-inverse-primary max-w-prose">Watches from leading brands, alongside our own Watch Store collection. Order or ask about any watch directly on WhatsApp.</p>
      </div>
      <div class="md:col-span-3 flex flex-col gap-gutter-sm">
        <h3 class="font-body text-label-lg uppercase tracking-widest text-light-on-primary mb-gutter-xs">Navigation</h3>
        ${links}
      </div>
      <div class="md:col-span-4 flex flex-col gap-gutter-sm">
        <h3 class="font-body text-label-lg uppercase tracking-widest text-light-on-primary mb-gutter-xs">Contact</h3>
        <p class="font-body text-body-md text-light-inverse-primary">Phone: ${SITE.phoneDisplay}</p>
        <p class="font-body text-body-md text-light-inverse-primary">WhatsApp Orders: ${SITE.whatsappDisplay}</p>
        <p class="font-body text-body-md text-light-inverse-primary">Instagram: ${SITE.instagramHandle}</p>
        <p class="font-body text-body-md text-light-inverse-primary break-all">Email: ${SITE.email}</p>
      </div>
    </div>
    <div class="border-t border-light-outline-variant/30 py-gutter-md px-gutter-lg max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
      <span class="font-body text-label-md text-light-inverse-primary">© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</span>
      <span class="font-body text-label-md text-light-inverse-primary">Brand names and logos belong to their owners.</span>
    </div>`;
}

/* ---------- Product card ---------- */
function productAction(p, size = "md") {
  const pad = size === "lg" ? "px-gutter-xl py-gutter-md text-label-lg" : "px-gutter-md py-gutter-sm text-label-md";
  return typeof p.price === "number"
    ? `<button type="button" data-add="${p.id}" class="${pad} bg-light-primary text-light-on-primary rounded-sm font-body uppercase tracking-widest transition-colors duration-200 hover:bg-light-primary-container inline-flex items-center justify-center gap-gutter-xs">${icon("add_shopping_cart", "text-[16px]")}Add to Cart</button>`
    : `<button type="button" data-enquire="${p.id}" class="${pad} inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary rounded-sm font-body uppercase tracking-widest transition-colors duration-200 hover:bg-light-primary-container">${icon("chat", "text-[16px]")}Enquire</button>`;
}

function productCard(p) {
  const href = `product.html?id=${p.id}`;
  return `
    <article class="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-light-primary">
      <a href="${href}" class="relative block bg-white aspect-[4/5] overflow-hidden">
        ${productImg(p, "transition-transform duration-[450ms] ease-card-hover group-hover:scale-105")}
      </a>
      <div class="p-gutter-lg flex flex-col gap-gutter-sm">
        <header class="flex flex-col gap-gutter-xs">
          <span class="font-mono text-mono-md uppercase text-light-on-surface-variant">${esc(p.brand)}</span>
          <a href="${href}" class="hover:underline"><h3 class="font-headline text-title-lg text-light-on-surface">${esc(p.name)}</h3></a>
          <p class="font-body text-body-md text-light-on-surface-variant">${esc(p.summary)}</p>
        </header>
        <footer class="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
          <span class="font-body text-title-md text-light-on-surface tabular-nums">${priceLabel(p)}</span>
          ${productAction(p)}
        </footer>
      </div>
    </article>`;
}

document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) return addAndOpenCart(add.dataset.add);
  const enq = e.target.closest("[data-enquire]");
  if (enq) enquire(enq.dataset.enquire);
});

/* ---------- Pages ---------- */
function initHome() {
  $("#featured-grid").innerHTML = pick(FEATURED_IDS).map(productCard).join("");
  $("#own-grid").innerHTML = PRODUCTS.filter((p) => p.own).map(productCard).join("");
}

function initShop() {
  const params = new URLSearchParams(location.search);
  let category = CATEGORIES.includes(params.get("category")) ? params.get("category") : "All";
  const search = $("#shop-search");
  const sort = $("#shop-sort");
  const brandSel = $("#shop-brand");
  const chips = $("#filter-chips");

  brandSel.innerHTML = `<option value="">All brands</option>` + brands().map((b) => `<option value="${esc(b)}">${esc(b)}</option>`).join("");
  if (brands().includes(params.get("brand"))) brandSel.value = params.get("brand");

  function renderChips() {
    chips.innerHTML = ["All", ...CATEGORIES]
      .map((c) => {
        const active = c === category;
        const cls = active
          ? "bg-light-primary text-light-on-primary border-light-primary"
          : "bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary";
        return `<button type="button" data-filter="${c}" aria-pressed="${active}" class="inline-flex items-center px-gutter-md py-gutter-sm border rounded-full font-body text-label-md uppercase tracking-widest transition-colors duration-200 ${cls}">${c}</button>`;
      })
      .join("");
  }

  function render() {
    const q = search.value.toLowerCase().trim();
    const list = PRODUCTS.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const brandOk = !brandSel.value || p.brand === brandSel.value;
      const qOk = !q || [p.brand, p.name, p.summary].some((v) => v.toLowerCase().includes(q));
      return catOk && brandOk && qOk;
    });
    const priceOf = (p, fallback) => (typeof p.price === "number" ? p.price : fallback);
    if (sort.value === "price-asc") list.sort((a, b) => priceOf(a, Infinity) - priceOf(b, Infinity));
    if (sort.value === "price-desc") list.sort((a, b) => priceOf(b, -Infinity) - priceOf(a, -Infinity));
    if (sort.value === "name") list.sort((a, b) => fullName(a).localeCompare(fullName(b)));

    $("#result-count").textContent = list.length + (list.length === 1 ? " WATCH" : " WATCHES");
    $("#product-grid").innerHTML = list.length
      ? list.map(productCard).join("")
      : `<div class="col-span-full py-section text-center border border-light-outline-variant bg-light-surface-container-lowest rounded-sm">
           <p class="font-headline text-headline-md text-light-on-surface mb-gutter-sm">No watches match your selection</p>
           <button type="button" id="reset-filters" class="font-body text-label-lg uppercase tracking-widest underline underline-offset-4 text-light-on-surface">Reset Filters</button>
         </div>`;
  }

  chips.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    category = b.dataset.filter;
    renderChips();
    render();
  });
  $("#product-grid").addEventListener("click", (e) => {
    if (e.target.id !== "reset-filters") return;
    search.value = "";
    brandSel.value = "";
    category = "All";
    renderChips();
    render();
  });
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  brandSel.addEventListener("change", render);
  renderChips();
  render();
}

function initProduct() {
  const p = getProduct(new URLSearchParams(location.search).get("id") || "");
  const root = $("#product-root");
  if (!p) {
    document.title = "Watch not found — " + SITE.name;
    root.innerHTML = `
      <div class="py-section-lg flex flex-col items-center text-center gap-gutter-md">
        <h1 class="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">Watch not found</h1>
        <a href="shop.html" class="mt-gutter-sm px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest">Explore the Collection</a>
      </div>`;
    return;
  }
  document.title = `${fullName(p)} — ${SITE.name}`;
  const priced = typeof p.price === "number";
  const actions = `${priced ? `<button type="button" data-add="${p.id}" class="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200 hover:bg-light-primary-container">${icon("add_shopping_cart", "text-[18px]")}Add to Cart</button>` : ""}
       <button type="button" data-enquire="${p.id}" class="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md ${priced ? "bg-light-surface-container-lowest text-light-on-surface border border-light-primary hover:bg-light-surface-container-low" : "bg-light-primary text-light-on-primary hover:bg-light-primary-container"} rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200">${icon("chat", "text-[18px]")}Ask on WhatsApp</button>`;

  root.innerHTML = `
    <nav aria-label="Breadcrumb" class="mb-gutter-xl flex flex-wrap items-center gap-gutter-sm font-body text-label-md uppercase tracking-widest text-light-on-surface-variant">
      <a href="index.html" class="hover:text-light-on-surface">Home</a><span aria-hidden="true">/</span>
      <a href="shop.html" class="hover:text-light-on-surface">Shop</a><span aria-hidden="true">/</span>
      <span class="text-light-on-surface" aria-current="page">${esc(fullName(p))}</span>
    </nav>
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      <div class="lg:col-span-7">
        <div class="relative bg-white border border-light-outline-variant rounded-sm aspect-square overflow-hidden">${productImg(p)}</div>
      </div>
      <div class="lg:col-span-5 flex flex-col gap-gutter-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl">
        <div class="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-lg">
          <a href="shop.html?brand=${encodeURIComponent(p.brand)}" class="font-mono text-mono-md uppercase text-light-on-surface-variant hover:underline">${esc(p.brand)}${p.own ? " · Our Collection" : ""}</a>
          <h1 class="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">${esc(p.name)}</h1>
          <p class="font-body text-title-lg text-light-on-surface tabular-nums pt-gutter-xs">${priceLabel(p)}</p>
        </div>
        <p class="font-body text-body-lg text-light-on-surface-variant text-pretty">${esc(p.description)}</p>
        <div class="flex flex-col sm:flex-row gap-gutter-md pt-gutter-sm">${actions}</div>
        ${priced ? `<p class="font-body text-body-md text-light-on-surface-variant -mt-gutter-sm">Questions about this watch? Ask us on WhatsApp.</p>` : ""}
        <div class="border-t border-light-outline-variant pt-gutter-lg mt-gutter-xs flex flex-col gap-gutter-sm">
          <h2 class="font-body text-label-lg uppercase tracking-widest text-light-on-surface mb-gutter-xs">Details</h2>
          ${p.specs
            .map(
              ([label, value], i) => `<div class="flex justify-between gap-gutter-md py-gutter-xs ${i < p.specs.length - 1 ? "border-b border-light-outline-variant/50" : ""}">
                <span class="font-body text-body-md text-light-on-surface-variant">${esc(label)}</span>
                <span class="font-mono text-mono-md text-light-on-surface text-right">${esc(value)}</span></div>`,
            )
            .join("")}
        </div>
      </div>
    </div>`;

}

function initCart() {
  const form = $("#order-form");
  const orderBtn = $("#order-btn");

  function itemRow(item, idx) {
    return `
        <article class="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg">
          <div class="flex items-center gap-gutter-lg">
            <a href="product.html?id=${item.id}" class="relative w-24 h-28 bg-white border border-light-outline-variant rounded-sm overflow-hidden shrink-0">
              ${item.image ? `<img src="${item.image}" alt="${esc(item.name)}" class="absolute inset-0 w-full h-full object-contain p-gutter-xs">` : placeholder(item.name)}
            </a>
            <div class="flex flex-col gap-gutter-xs">
              <a href="product.html?id=${item.id}" class="hover:underline"><h3 class="font-headline text-title-lg text-light-on-surface">${esc(item.name)}</h3></a>
              <p class="font-body text-body-md text-light-on-surface-variant">${esc(item.variant)}</p>
              <span class="font-body text-title-md text-light-on-surface tabular-nums">${formatPrice(item.price)}</span>
            </div>
          </div>
          <div class="flex items-center gap-gutter-lg self-end sm:self-center">
            <div class="inline-flex items-center border border-light-outline-variant rounded-sm">
              <button type="button" data-qty="${idx}" data-delta="-1" aria-label="One less ${esc(item.name)}" class="w-9 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors duration-200">${icon("remove", "text-[18px]")}</button>
              <span class="w-10 text-center font-mono text-mono-md text-light-on-surface tabular-nums" aria-label="Quantity">${item.qty}</span>
              <button type="button" data-qty="${idx}" data-delta="1" aria-label="One more ${esc(item.name)}" class="w-9 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors duration-200">${icon("add", "text-[18px]")}</button>
            </div>
            <span class="font-body text-title-md text-light-on-surface tabular-nums min-w-[96px] text-right">${formatPrice(item.price * item.qty)}</span>
            <button type="button" data-remove="${idx}" aria-label="Remove ${esc(item.name)}" class="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface-variant hover:text-light-error hover:bg-light-surface-container transition-colors duration-200">${icon("delete", "text-[18px]")}</button>
          </div>
        </article>`;
  }

  function render() {
    const cart = getCart();
    const count = cartCount();
    const subtotal = cartSubtotal();
    $("#summary-count").textContent = `Subtotal (${count} ${count === 1 ? "watch" : "watches"})`;
    $("#cart-subtotal").textContent = formatPrice(subtotal);
    $("#cart-total").textContent = formatPrice(subtotal);
    orderBtn.disabled = cart.length === 0;
    $("#details-section").classList.toggle("hidden", cart.length === 0);
    $("#add-more").classList.toggle("hidden", cart.length === 0);
    $("#cart-items").innerHTML = cart.length
      ? cart.map(itemRow).join("")
      : `<div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
           ${icon("shopping_cart", "text-[40px] text-light-on-surface-variant")}
           <p class="font-headline text-headline-md text-light-on-surface">Your cart is empty</p>
           <p class="font-body text-body-md text-light-on-surface-variant max-w-prose">Tap “Add to Cart” on any watch and it will appear here.</p>
           <a href="shop.html" class="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest hover:bg-light-primary-container">${icon("add", "text-[18px]")}Add watches</a>
         </div>`;
  }

  $("#cart-items").addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.qty !== undefined) updateQty(Number(t.dataset.qty), Number(t.dataset.delta));
    else if (t.dataset.remove !== undefined) removeItem(Number(t.dataset.remove));
    render();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const items = getCart();
    if (!items.length) return;
    const f = new FormData(form);
    const get = (k) => String(f.get(k) || "").trim();
    const lines = [
      `Hello ${SITE.name}, I would like to place an order:`,
      "",
      ...items.map((i) => `• ${i.name} x${i.qty} — ${formatPrice(i.price * i.qty)}`),
      "",
      `Total: ${formatPrice(cartSubtotal())}`,
      "",
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email")}`,
      `Address: ${[get("address"), get("city"), get("zip")].filter(Boolean).join(", ")}`,
      ...(get("note") ? [`Note: ${get("note")}`] : []),
    ];
    const url = whatsappUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener");
    // Order sent: empty the cart and show the thank-you panel.
    saveCart([]);
    form.reset();
    $("#order-reopen").setAttribute("href", url);
    $("#cart-layout").classList.add("hidden");
    $("#order-done").classList.remove("hidden");
    $("#order-done").classList.add("flex");
    window.scrollTo(0, 0);
  });

  render();

  let added = null;
  try {
    added = sessionStorage.getItem("watch_store_added");
    sessionStorage.removeItem("watch_store_added");
  } catch (e) {}
  if (added) showToast(added + " added to your cart");
}

/* The old checkout page now lives inside the cart page. */
function initCheckout() {
  location.replace("cart.html");
}

function initContact() {
  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k) => String(f.get(k) || "").trim();
    const body = `${get("message")}\n\n— ${get("name")} (${get("email")})`;
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(get("subject"))}&body=${encodeURIComponent(body)}`;
    $("#contact-success").classList.remove("hidden");
  });
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  // Fill contact details marked with data-site / data-site-href from SITE.
  const links = { ...SITE, emailHref: "mailto:" + SITE.email, whatsappHref: "https://wa.me/" + SITE.whatsappNumber };
  document.querySelectorAll("[data-site]").forEach((el) => (el.textContent = links[el.dataset.site] || ""));
  document.querySelectorAll("[data-site-href]").forEach((el) => el.setAttribute("href", links[el.dataset.siteHref] || "#"));
  renderHeader(page);
  renderFooter();
  const init = { home: initHome, shop: initShop, product: initProduct, cart: initCart, checkout: initCheckout, contact: initContact }[page];
  if (init) init();
});
window.addEventListener("storage", (e) => {
  if (e.key === CART_KEY) updateBadge();
});
