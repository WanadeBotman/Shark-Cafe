// Placeholder numbers: swap in the real WhatsApp and phone numbers before going live
const WHATSAPP_NUMBER = "27000000000";
const CALL_NUMBER = "+27000000000";

const DELIVERY_FEE = 25; // ZAR
let deliveryOn = false;

const menuItems = [
  // Burgers
  {
    id: "burger_beef",
    category: "burgers",
    name: "Beef Smash Burger",
    desc: "Double smash, melted cheese, caramelised onions.",
    price: 69,
    img: "thumbnails/beef-burger.jpg",
    alt: "A juicy beef burger with melted cheese",
    tag: "Popular"
  },
  {
    id: "burger_chicken",
    category: "burgers",
    name: "Chicken Burger",
    desc: "Crispy chicken, pickles, creamy Shark sauce.",
    price: 59,
    img: "thumbnails/chicken-burger.jpg",
    alt: "A crispy chicken burger with sauce"
  },

  // Braai
  {
    id: "braai_wors",
    category: "braai",
    name: "Boerewors Coil",
    desc: "Farm-style wors flame-grilled on the coals, with tomato and onion relish.",
    price: 79,
    img: "thumbnails/boerewors.jpg",
    alt: "A coil of boerewors on a braai grid next to a potjie pot"
  },
  {
    id: "braai_sosaties",
    category: "braai",
    name: "Chicken Sosaties (2)",
    desc: "Marinated chicken skewers, charred over open coals.",
    price: 75,
    img: "thumbnails/sosaties.jpg",
    alt: "Chicken skewers grilling over hot charcoal"
  },
  {
    id: "braai_chops",
    category: "braai",
    name: "Lamb Chops (3)",
    desc: "Karoo-style lamb chops, salt, pepper and a smoky crust.",
    price: 139,
    img: "thumbnails/lamb-chops.jpg",
    alt: "Seasoned lamb chops on a grill with cherry tomatoes",
    tag: "Chef's pick"
  },
  {
    id: "braai_platter",
    category: "braai",
    name: "Braai Platter for Two",
    desc: "Lamb chops, boerewors and grilled chicken, straight off the fire.",
    price: 289,
    img: "thumbnails/braai-platter.jpg",
    alt: "A platter of lamb chops, sausages and grilled chicken",
    tag: "Sharing"
  },

  // Wraps
  {
    id: "wrap_chicken",
    category: "wraps",
    name: "Chicken Wrap",
    desc: "Saucy chicken, fresh slaw, soft wrap — no mess.",
    price: 55,
    img: "thumbnails/chicken-wrap.jpg",
    alt: "A chicken wrap cut open showing filling"
  },

  // Sides
  {
    id: "side_fries",
    category: "sides",
    name: "Fries",
    desc: "Golden fries, crisp edges.",
    price: 25,
    img: "thumbnails/fries.jpg",
    alt: "Golden crispy fries"
  },
  {
    id: "side_loaded",
    category: "sides",
    name: "Loaded Fries",
    desc: "Cheese, sauce, crispy bits — the upgrade.",
    price: 40,
    img: "thumbnails/loaded-fries.jpg",
    alt: "Loaded fries topped with sauce and cheese"
  },
  {
    id: "side_wings",
    category: "sides",
    name: "Crispy Wings (6)",
    desc: "Crunchy, juicy, dunk-ready.",
    price: 65,
    img: "thumbnails/wings.jpg",
    alt: "Crispy chicken wings with dipping sauce"
  },
  {
    id: "side_ribs",
    category: "braai",
    name: "BBQ Ribs",
    desc: "Sticky glaze, charred edges, serious flavour.",
    price: 99,
    img: "thumbnails/ribs.jpg",
    alt: "BBQ ribs glazed and ready to eat"
  },

  // Drinks
  {
    id: "drink_soda",
    category: "drinks",
    name: "Ice-Cold Soda",
    desc: "Classic fizzy favourites, served ice-cold. Pick your flavour.",
    price: 18,
    img: "thumbnails/soda.jpg",
    alt: "A glass of iced cola",
    options: ["Cola", "Cream Soda", "Orange", "Lemon-Lime", "Granadilla", "Ginger Beer"]
  },
  {
    id: "drink_2l",
    category: "drinks",
    name: "2L Cold Drink",
    desc: "A big bottle for the table, ice-cold. Pick your flavour.",
    price: 38,
    img: "thumbnails/coke-2l.jpg",
    alt: "A 2 litre bottle of Coca-Cola",
    tag: "Sharing",
    options: ["Coke", "Cream Soda", "Orange", "Lemon-Lime", "Granadilla", "Ginger Beer"]
  },
  {
    id: "drink_icedtea",
    category: "drinks",
    name: "Iced Tea",
    desc: "Brewed rooibos over ice, lightly sweet.",
    price: 32,
    img: "thumbnails/iced-tea.jpg",
    alt: "A glass of iced tea with lemon",
    options: ["Lemon", "Peach"]
  },
  {
    id: "drink_oj",
    category: "drinks",
    name: "Fresh Orange Juice",
    desc: "Squeezed oranges, nothing added.",
    price: 35,
    img: "thumbnails/orange-juice.jpg",
    alt: "A glass of fresh orange juice next to cut oranges"
  },
  {
    id: "drink_icedcoffee",
    category: "drinks",
    name: "Iced Coffee",
    desc: "Double espresso, cold milk and plenty of ice.",
    price: 42,
    img: "thumbnails/iced-coffee.jpg",
    alt: "Milk being poured into a tall glass of iced coffee"
  },
  {
    id: "drink_water",
    category: "drinks",
    name: "Bottled Water (500ml)",
    desc: "Cold from the fridge.",
    price: 20,
    img: "thumbnails/water.jpg",
    alt: "A glass of sparkling water",
    options: ["Still", "Sparkling"]
  },

  // Sweet
  {
    id: "sweet_milkshake",
    category: "sweet",
    name: "Milkshake",
    desc: "Thick, cold, sweet finish.",
    price: 45,
    img: "thumbnails/milkshake.jpg",
    alt: "A chocolate milkshake with whipped cream"
  }
];


// ====== State ======
const ORDER_KEY = "sc_order";
const SEQ_KEY = "sc_order_seq";
const order = new Map(JSON.parse(localStorage.getItem(ORDER_KEY) || "[]")); // id -> qty
let activeFilter = "all";

const $ = (id) => document.getElementById(id);
const menuGrid = $("menuGrid");
const orderList = $("orderList");
const formError = $("formError");
const clientNameInput = $("clientName");
const orderForm = $("orderForm");
const deliveryFields = $("deliveryFields");
const deliveryAddress = $("deliveryAddress");

["callLinkTop", "callLinkInline"].forEach(id => { const a = $(id); if (a) a.href = `tel:${CALL_NUMBER}`; });

const icon = (name) => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const moneyZar = (n) => `R${Number(n).toLocaleString("en-ZA", { maximumFractionDigits: 0 })}`;
const findItem = (key) => menuItems.find(i => i.id === String(key).split(":")[0]);
const flavourOf = (key) => String(key).split(":")[1] || "";
const lineName = (key) => { const f = flavourOf(key); return findItem(key).name + (f ? ` · ${f}` : ""); };

// The flavour picked on each card, first option by default
const picked = {};
const keyFor = (item) => item.options ? `${item.id}:${picked[item.id] || item.options[0]}` : item.id;
const pad = (n) => String(n).padStart(3, "0");

function peekOrderNumber() {
  const current = Number.parseInt(localStorage.getItem(SEQ_KEY) || "0", 10) || 0;
  return `SC-${pad(current + 1)}`;
}
function nextOrderNumber() {
  const current = Number.parseInt(localStorage.getItem(SEQ_KEY) || "0", 10) || 0;
  localStorage.setItem(SEQ_KEY, String(current + 1));
  return `SC-${pad(current + 1)}`;
}

// ====== Toast ======
const toast = $("toast");
const toastText = $("toastText");
let toastTimer = null;
function showToast(msg) {
  toastText.textContent = msg;
  toast.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-show"), 2200);
}

// ====== Quantities ======
const getQty = (id) => order.get(id) || 0;

function setQty(id, qty) {
  if (qty <= 0) order.delete(id);
  else order.set(id, qty);
  localStorage.setItem(ORDER_KEY, JSON.stringify([...order]));
  renderControls();
  renderOrder();
}
function addOne(id) {
  setQty(id, getQty(id) + 1);
  if (findItem(id)) showToast(`${lineName(id)} added`);
}
function removeOne(id) { setQty(id, getQty(id) - 1); }

// One click handler for every add, plus and minus button on the page
document.addEventListener("click", (e) => {
  const flav = e.target.closest("[data-flavour]");
  if (flav) {
    picked[flav.dataset.item] = flav.dataset.flavour;
    renderControls();
    return;
  }
  const btn = e.target.closest("[data-add], [data-inc], [data-dec]");
  if (!btn) return;
  if (btn.dataset.add) addOne(btn.dataset.add);
  else if (btn.dataset.inc) addOne(btn.dataset.inc);
  else removeOne(btn.dataset.dec);
});

// ====== Menu ======
const pills = [...document.querySelectorAll(".pill")];
pills.forEach(btn => {
  const n = btn.dataset.filter === "all" ? menuItems.length : menuItems.filter(i => i.category === btn.dataset.filter).length;
  btn.insertAdjacentHTML("beforeend", ` <span class="pill-count">${n}</span>`);
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

function setFilter(f) {
  activeFilter = f;
  pills.forEach(b => b.classList.toggle("is-active", b.dataset.filter === f));
  renderMenu();
}

function controlHTML(item) {
  const key = keyFor(item);
  const qty = getQty(key);
  const label = lineName(key);
  const current = item.options ? (picked[item.id] || item.options[0]) : "";
  const flavours = item.options ? `
    <div class="flavours" role="radiogroup" aria-label="${item.name} flavour">
      ${item.options.map(o => {
        const on = current === o;
        const n = getQty(`${item.id}:${o}`);
        return `<button type="button" class="flavour${on ? " is-on" : ""}" role="radio" aria-checked="${on}" data-item="${item.id}" data-flavour="${o}">${o}${n ? `<span>${n}</span>` : ""}</button>`;
      }).join("")}
    </div>` : "";
  const ctl = qty ? `
    <div class="stepper" aria-label="Quantity of ${label}">
      <button type="button" data-dec="${key}" aria-label="One less ${label}">${icon("minus")}</button>
      <span>${qty}</span>
      <button type="button" data-inc="${key}" aria-label="One more ${label}">${icon("plus")}</button>
    </div>` : `
    <button type="button" class="add-btn" data-add="${key}">${icon("plus")}Add${current ? ` ${current}` : ""}</button>`;
  return flavours + ctl;
}

function renderMenu() {
  const items = menuItems.filter(i => activeFilter === "all" || i.category === activeFilter);
  menuGrid.innerHTML = items.map((item, i) => `
    <article class="card" style="--i:${i}">
      <div class="card-media">
        <img loading="lazy" decoding="async" src="${item.img}" alt="${item.alt}" />
        ${item.tag ? `<span class="badge">${item.tag}</span>` : ""}
      </div>
      <div class="card-body">
        <div class="card-top">
          <h3 class="card-title">${item.name}</h3>
          <span class="price">${moneyZar(item.price)}</span>
        </div>
        <p class="card-desc">${item.desc}</p>
        <div class="card-ctl" data-ctl="${item.id}">${controlHTML(item)}</div>
      </div>
    </article>`).join("");
  menuGrid.querySelectorAll("img").forEach(img => {
    if (img.complete) img.classList.add("is-loaded");
    else img.addEventListener("load", () => img.classList.add("is-loaded"), { once: true });
  });
}

function renderControls() {
  document.querySelectorAll("[data-ctl]").forEach(el => { el.innerHTML = controlHTML(findItem(el.dataset.ctl)); });
  // The hero plate shows a tick once the burger is on the order
  const plate = document.querySelector(".plate-add");
  if (plate) {
    const on = getQty(plate.dataset.add) > 0;
    plate.classList.toggle("is-on", on);
    plate.innerHTML = icon(on ? "check" : "plus");
  }
}

// ====== Delivery ======
const DELIVERY_FEE_LABEL = $("deliveryFeeLabel");
if (DELIVERY_FEE_LABEL) DELIVERY_FEE_LABEL.textContent = `+ ${moneyZar(DELIVERY_FEE)}`;
const segs = [...document.querySelectorAll(".seg")];

function setDelivery(on, quiet) {
  deliveryOn = !!on;
  segs.forEach(s => {
    const sel = (s.dataset.mode === "delivery") === deliveryOn;
    s.classList.toggle("is-on", sel);
    s.setAttribute("aria-checked", sel ? "true" : "false");
  });
  deliveryFields.hidden = !deliveryOn;
  if (!quiet) showToast(deliveryOn ? `Delivery added, + ${moneyZar(DELIVERY_FEE)}` : "Set to collect");
  renderOrder();
}
segs.forEach(s => s.addEventListener("click", () => {
  const want = s.dataset.mode === "delivery";
  if (want === deliveryOn) return;
  setDelivery(want);
  if (want) deliveryAddress.focus();
}));

// ====== Totals and the ticket ======
function computeTotals() {
  let subtotal = 0, count = 0;
  for (const [id, qty] of order) {
    const item = findItem(id);
    if (!item) continue;
    subtotal += item.price * qty;
    count += qty;
  }
  const delivery = deliveryOn ? DELIVERY_FEE : 0;
  return { subtotal, delivery, total: subtotal + delivery, count };
}

function renderOrder() {
  const { subtotal, delivery, total, count } = computeTotals();

  $("orderCount").textContent = count;
  $("subtotalValue").textContent = moneyZar(subtotal);
  $("totalValue").textContent = moneyZar(total);
  $("deliveryRow").hidden = !deliveryOn;
  $("deliveryValue").textContent = moneyZar(delivery);
  $("ticketNum").textContent = `#${peekOrderNumber()}`;

  const lines = [...order].map(([id, qty]) => {
    const item = findItem(id);
    if (!item) return "";
    return `
      <li class="t-line">
        <span class="t-qty">${qty}&times;</span>
        <span class="t-name">${item.name}${flavourOf(id) ? `<small>${flavourOf(id)}</small>` : ""}</span>
        <span class="t-price">${moneyZar(item.price * qty)}</span>
        <span class="t-ctl">
          <button type="button" data-dec="${id}" aria-label="One less ${lineName(id)}">${icon("minus")}</button>
          <button type="button" data-inc="${id}" aria-label="One more ${lineName(id)}">${icon("plus")}</button>
        </span>
      </li>`;
  }).join("");

  orderList.innerHTML = lines || `<li class="t-empty">${icon("receipt")}<span>No items yet. Add something from the menu.</span></li>`;
  $("orderHint").textContent = count ? "We'll open WhatsApp with this order written out" : "Add items from the menu above";

  // Header and dock badges
  $("headerCount").textContent = count;
  $("headerCount").classList.toggle("has-items", count > 0);
  const dockCount = $("dockCount");
  dockCount.hidden = count === 0;
  dockCount.textContent = count;
  $("dockLabel").textContent = count ? moneyZar(total) : "Order";
}

// ====== WhatsApp ======
function buildWhatsAppMessage({ orderNumber, clientName }) {
  const { total } = computeTotals();
  const lines = ["Hello Shark Café", "", `Order number: #${orderNumber}`, `Name: ${clientName}`, ""];
  lines.push(deliveryOn ? "Delivery: Yes" : "Collection: Yes");
  if (deliveryOn) {
    const addr = deliveryAddress.value.trim();
    if (addr) lines.push(`Address: ${addr}`);
    lines.push(`Delivery fee: ${moneyZar(DELIVERY_FEE)}`);
  }
  lines.push("", "Order:");
  for (const [id, qty] of order) {
    const item = findItem(id);
    if (item) lines.push(`- ${qty} x ${lineName(id)} (${moneyZar(item.price * qty)})`);
  }
  lines.push("", `Total: ${moneyZar(total)}`, "", "Thank you");
  return lines.join("\n");
}
function openWhatsApp(message) {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}
const setError = (msg) => { formError.textContent = msg || ""; };

// ====== Modal ======
const successModal = $("successModal");
let lastFocusEl = null;
function openModal(orderNumber) {
  lastFocusEl = document.activeElement;
  $("modalOrderNum").textContent = `#${orderNumber}`;
  successModal.classList.add("is-open");
  successModal.setAttribute("aria-hidden", "false");
  successModal.querySelector(".modal-close").focus();
  document.body.style.overflow = "hidden";
}
function closeModal() {
  successModal.classList.remove("is-open");
  successModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusEl && lastFocusEl.focus) lastFocusEl.focus();
}
successModal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && successModal.classList.contains("is-open")) closeModal(); });

// ====== Submit ======
orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  setError("");
  const name = clientNameInput.value.trim();
  const { count } = computeTotals();

  if (!name) { setError("Please enter your name"); clientNameInput.focus(); return; }
  if (count === 0) { setError("Add at least one item from the menu"); $("menu").scrollIntoView({ behavior: "smooth" }); return; }
  if (deliveryOn && !deliveryAddress.value.trim()) { setError("Add a delivery address, or switch to collect"); deliveryAddress.focus(); return; }

  const orderNumber = nextOrderNumber();
  openWhatsApp(buildWhatsAppMessage({ orderNumber, clientName: name }));
  openModal(orderNumber);

  order.clear();
  localStorage.removeItem(ORDER_KEY);
  deliveryAddress.value = "";
  setDelivery(false, true);
  renderControls();
});

// ====== Open now, in Johannesburg time ======
const OPEN = 10 * 60, CLOSE = 20 * 60 + 30;
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
function joburgNow() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Johannesburg", weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date()).map(p => [p.type, p.value]));
  return { day: parts.weekday, mins: +parts.hour * 60 + +parts.minute };
}
function renderStatus() {
  const { day, mins } = joburgNow();
  const open = mins >= OPEN && mins < CLOSE;
  const head = open ? "Open now" : "Closed";
  const more = open ? ", until 20:30" : mins < OPEN ? ", opens at 10:00" : ", opens tomorrow 10:00";
  document.querySelectorAll("[data-status]").forEach(el => {
    el.classList.toggle("is-open", open);
    el.querySelector(".status-text").innerHTML = `${head}<span class="status-more">${more}</span>`;
  });
  $("hoursList").innerHTML = DAYS.map(d => `
    <li class="${d === day ? "is-today" : ""}"><span>${d}${d === day ? ' <em>Today</em>' : ""}</span><span>10:00 – 20:30</span></li>`).join("");
  $("ticketWhen").textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Johannesburg", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date());
}
renderStatus();
setInterval(renderStatus, 60000);

// ====== Footer links jump to a filter ======
document.querySelectorAll("[data-jump]").forEach(a => a.addEventListener("click", () => setFilter(a.dataset.jump)));

// ====== Header shadow once scrolled ======
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ====== Mobile dock highlight ======
const dockItems = [...document.querySelectorAll(".dock-item")];
const setDockActive = (key) => dockItems.forEach(a => a.classList.toggle("is-active", a.dataset.dock === key));
document.querySelector('.dock-item[data-dock="home"]').addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(en => { if (en.isIntersecting) setDockActive(en.target.dataset.section); });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("[data-section]").forEach(s => sectionObs.observe(s));

// ====== Reveal on scroll ======
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); revealObs.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

// ====== First render ======
renderMenu();
renderControls();
renderOrder();
