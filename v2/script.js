/* Dhaka Restaurant Budapest — Inertial Turntable Motion & Real Menu Engine */

const DISHES = [
  {
    id: "biryani",
    name: "Chicken Biryani",
    category: "mains",
    categoryLabel: "Main dishes",
    spice: "Medium heat",
    price: "2,890 Ft",
    image: window.ASSETS.dish1,
    alt: "Overhead bowl of spiced chicken biryani topped with green chilies, cilantro, and raita",
    description: "Fragrant saffron basmati layered with tender spiced chicken, green chilies, cilantro, and cool raita.",
    notes: "100% halal. Available mild, medium, or classic Dhaka heat."
  },
  {
    id: "bhuna",
    name: "Vegetable Tomato Bhuna",
    category: "starters",
    categoryLabel: "Starters",
    spice: "Mild heat",
    price: "2,490 Ft",
    image: window.ASSETS.dish2,
    alt: "Wooden bowl of rich red vegetable tomato bhuna topped with fresh herbs",
    description: "Slow simmered tomato, potato, and garden vegetables finished with fresh parsley and warm dill.",
    notes: "Vegetarian friendly. Pairs well with steamed basmati rice or crispy samosas."
  },
  {
    id: "lamb-chops",
    name: "Grilled Lamb Chops",
    category: "grill",
    categoryLabel: "Grill",
    spice: "Medium heat",
    price: "3,590 Ft",
    image: window.ASSETS.dish3,
    alt: "White plate of grilled lamb chops with roasted potatoes, broccoli, tomatoes, and herb dip",
    description: "Chargrilled spiced lamb chops plated with roasted potatoes, greens, cherry tomatoes, and herb sauce.",
    notes: "Prepared fresh on the grill. 100% halal lamb."
  },
  {
    id: "seekh-kebab",
    name: "Seekh Kebab Rice Plate",
    category: "grill",
    categoryLabel: "Grill",
    spice: "Classic heat",
    price: "2,890 Ft",
    image: window.ASSETS.dish4,
    alt: "White plate with two grilled seekh kebabs, spiced red pilaf rice, and cherry tomatoes",
    description: "Two flame seared spiced kebabs resting beside toasted red pilaf rice and sweet cherry tomatoes.",
    notes: "Popular individual dinner plate or easy center dish to share."
  },
  {
    id: "chicken-curry",
    name: "Butter Chicken & Rice",
    category: "mains",
    categoryLabel: "Main dishes",
    spice: "Mild heat",
    price: "3,190 Ft",
    image: window.ASSETS.dish5,
    alt: "Black bowl split evenly between butter chicken curry and herb topped basmati rice",
    description: "Velvety tomato spiced butter chicken paired side by side with fluffy herb dusted basmati rice.",
    notes: "100% halal chicken. Smooth and balanced for every diner."
  },
  {
    id: "samosas",
    name: "Crispy Samosas",
    category: "starters",
    categoryLabel: "Starters",
    spice: "Mild heat",
    price: "1,190 Ft",
    image: window.ASSETS.dish6,
    alt: "Wooden platter of golden crispy samosas with green mint chutney and red chutney",
    description: "Golden pastry triangles served warm on parchment paper with house green mint and red chutneys.",
    notes: "Vegetarian starter tray ideal for sharing while mains cook."
  }
];

const CLASSICS = [
  {
    name: "Kacchi Biryani",
    tag: "House signature",
    price: "3,590 Ft",
    image: window.ASSETS.dish1,
    description: "Slow cooked marinated mutton layered with fragrant basmati rice, potato, and aromatic spices."
  },
  {
    name: "Beef Biryani",
    tag: "Biryani classic",
    price: "3,490 Ft",
    image: window.ASSETS.dish4,
    description: "Tender spiced beef folded through long grain rice toasted with whole cardamom and cumin."
  },
  {
    name: "Morog Polao",
    tag: "Festive plate",
    price: "3,290 Ft",
    image: window.ASSETS.dish5,
    description: "Celebration chicken pilaf steeped in golden spices, light ghee, and caramelized onions."
  },
  {
    name: "Spicy Jhal Goru",
    tag: "Bold curry",
    price: "2,950 Ft",
    image: window.ASSETS.dish2,
    description: "Deeply spiced Bangladeshi beef curry simmered slowly with chilies, garlic, and ginger."
  },
  {
    name: "Mutton Biryani",
    tag: "Slow cooked",
    price: "3,890 Ft",
    image: window.ASSETS.dish3,
    description: "Rich tender mutton pieces paired with aromatic steamed basmati rice and fresh herbs."
  },
  {
    name: "Prawn Biryani",
    tag: "Coastal favorite",
    price: "4,290 Ft",
    image: window.ASSETS.dish1,
    description: "Juicy spiced prawns tossed lightly into fluffy fragrant rice with cilantro and lime."
  },
  {
    name: "Shahi Firni",
    tag: "Sweet finish",
    price: "1,290 Ft",
    image: window.ASSETS.dish6,
    description: "Chilled traditional Bengali rice pudding scented gently with cardamom and saffron notes."
  }
];

const REVIEWS = [
  {
    dishImage: window.ASSETS.dish3,
    dishName: "Grilled Lamb Chops",
    quote: "Generous portions with deep, comforting spices on the lamb and chicken dishes.",
    author: "Guest dining highlight · Dhaka Restaurant Budapest"
  },
  {
    dishImage: window.ASSETS.dish2,
    dishName: "Vegetable Tomato Bhuna",
    quote: "Rich thick sauces and balanced seasoning that feel genuinely homemade every visit.",
    author: "Curry & Bhorta highlight · Wesselényi utca 35"
  },
  {
    dishImage: window.ASSETS.dish4,
    dishName: "Seekh Kebab Rice Plate",
    quote: "Fast friendly service for both dine in tables and Budapest delivery across town.",
    author: "Delivery & dine in highlight · 4.4 / 5 rated"
  }
];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const STORAGE_TRAY_KEY = "dhaka_shortlist_v1";
const STORAGE_COOKIE_KEY = "dhaka_cookie_ack_v1";

let activeCategory = "all";
let searchQuery = "";
let currentModalDishId = null;
let shortlistIds = loadShortlist();

function loadShortlist() {
  try {
    const raw = localStorage.getItem(STORAGE_TRAY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => DISHES.some((d) => d.id === id)) : [];
  } catch {
    return [];
  }
}

function saveShortlist() {
  try {
    localStorage.setItem(STORAGE_TRAY_KEY, JSON.stringify(shortlistIds));
  } catch {
    /* ignore */
  }
}

/* --------------------------------------------------------------------------
 * Interactive Orbital 6-Dish Hero Turntable (real mathematical polar rotation)
 * -------------------------------------------------------------------------- */
const turntableCard = document.getElementById("turntableCard");
const turntableViewport = document.getElementById("turntableViewport");
const turntableRing = document.getElementById("turntableRing");
const turntableDialSvg = document.getElementById("turntableDialSvg");
const turntableCenterImg = document.getElementById("turntableCenterImg");
const turntableName = document.getElementById("turntableName");
const turntableMeta = document.getElementById("turntableMeta");

let activeDialIndex = 0;
let dialTargetAngle = 0;
let dialCurrentAngle = 0;
let centerSpinTarget = 0;
let centerSpinCurrent = 0;
let satelliteEls = [];

function getOrbitRadius() {
  if (!turntableViewport) return 148;
  return turntableViewport.clientWidth <= 320 ? 116 : 150;
}

function buildSatellites() {
  if (!turntableRing) return;
  turntableRing.innerHTML = "";
  satelliteEls = DISHES.map((dish, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `orbit-satellite${idx === activeDialIndex ? " is-active" : ""}`;
    btn.setAttribute("aria-label", `Show ${dish.name}`);
    btn.innerHTML = `<img src="${dish.image}" alt="${dish.name}" width="84" height="84">`;
    btn.addEventListener("click", () => rotateDialTo(idx));
    turntableRing.appendChild(btn);
    return btn;
  });
  layoutSatellites(0);
}

function layoutSatellites(extraAngleDeg) {
  const radius = getOrbitRadius();
  const step = 360 / DISHES.length;
  satelliteEls.forEach((btn, idx) => {
    const angleDeg = idx * step + dialCurrentAngle + extraAngleDeg - 90;
    const rad = (angleDeg * Math.PI) / 180;
    const x = Math.cos(rad) * radius;
    const y = Math.sin(rad) * radius;
    const selfScale = idx === activeDialIndex ? 1.12 : 1;
    btn.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${selfScale})`;
  });
}

function rotateDialTo(newIndex, deltaSteps = null) {
  const count = DISHES.length;
  const normalized = ((newIndex % count) + count) % count;
  const stepDeg = 360 / count;

  if (deltaSteps !== null) {
    dialTargetAngle -= deltaSteps * stepDeg;
    centerSpinTarget += deltaSteps * 120;
  } else {
    let diff = normalized - activeDialIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    dialTargetAngle -= diff * stepDeg;
    centerSpinTarget += diff === 0 ? 120 : diff * 90;
  }

  activeDialIndex = normalized;
  const dish = DISHES[activeDialIndex];

  satelliteEls.forEach((btn, idx) => btn.classList.toggle("is-active", idx === activeDialIndex));

  if (turntableCenterImg) {
    turntableCenterImg.classList.add("is-swapping");
    setTimeout(() => {
      turntableCenterImg.src = dish.image;
      turntableCenterImg.alt = dish.alt;
      turntableCenterImg.classList.remove("is-swapping");
    }, prefersReducedMotion ? 0 : 180);
  }
  if (turntableName) turntableName.textContent = dish.name;
  if (turntableMeta) turntableMeta.textContent = `${dish.categoryLabel} · ${dish.price}`;
  startAnimationLoop();
}

const dialPrevBtn = document.getElementById("dialPrevBtn");
const dialNextBtn = document.getElementById("dialNextBtn");
if (dialPrevBtn) dialPrevBtn.addEventListener("click", () => rotateDialTo(activeDialIndex - 1, -1));
if (dialNextBtn) dialNextBtn.addEventListener("click", () => rotateDialTo(activeDialIndex + 1, 1));

/* Subtle 3D tilt following cursor on hero turntable card */
let tiltTargetX = 0;
let tiltTargetY = 0;
let tiltCurrentX = 0;
let tiltCurrentY = 0;

if (turntableCard && !prefersReducedMotion) {
  turntableCard.addEventListener("pointermove", (e) => {
    const r = turntableCard.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tiltTargetY = px * 8;
    tiltTargetX = -py * 8;
    startAnimationLoop();
  });
  turntableCard.addEventListener("pointerleave", () => {
    tiltTargetX = 0;
    tiltTargetY = 0;
    startAnimationLoop();
  });
}

/* --------------------------------------------------------------------------
 * Menu Rendering (Inertial Rotating Food Plates)
 * -------------------------------------------------------------------------- */
const menuGrid = document.getElementById("menuGrid");
const menuSearch = document.getElementById("menuSearch");
let menuRotators = [];
let renderTimer = null;

function renderSkeletons(count) {
  if (!menuGrid) return;
  menuGrid.innerHTML = Array.from({ length: count })
    .map(
      () => `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton-block skeleton-circle"></div>
        <div class="skeleton-block skeleton-line-lg"></div>
        <div class="skeleton-block skeleton-line-sm"></div>
      </div>`
    )
    .join("");
  menuRotators = [];
}

function getFilteredDishes() {
  const q = searchQuery.trim().toLowerCase();
  return DISHES.filter((dish) => {
    const matchesCat = activeCategory === "all" || dish.category === activeCategory;
    const matchesQuery =
      !q ||
      dish.name.toLowerCase().includes(q) ||
      dish.description.toLowerCase().includes(q) ||
      dish.categoryLabel.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });
}

function renderDishes() {
  if (!menuGrid) return;
  const filtered = getFilteredDishes();

  if (filtered.length === 0) {
    menuGrid.innerHTML = `
      <div class="empty-state">
        <svg width="28" height="28" viewBox="0 0 256 256" fill="currentColor" style="color: var(--text-muted);" aria-hidden="true">
          <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z"/>
        </svg>
        <h3 class="heading-6">No matching dishes found</h3>
        <p class="body-6">Clear your search or switch back to all plates to browse our full featured selection.</p>
        <button type="button" class="btn-secondary button-sm" id="resetMenuBtn">Show all dishes</button>
      </div>`;
    const resetBtn = document.getElementById("resetMenuBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        searchQuery = "";
        if (menuSearch) menuSearch.value = "";
        selectCategory("all");
      });
    }
    menuRotators = [];
    return;
  }

  menuGrid.innerHTML = filtered
    .map((dish, idx) => {
      const saved = shortlistIds.includes(dish.id);
      const dir = idx % 2 === 0 ? 1 : -1;
      return `
      <article class="dish-card">
        <div class="dish-plate">
          <div class="dish-plate-rotator" data-spin-dir="${dir}" data-current-angle="0">
            <img src="${dish.image}" alt="${dish.alt}" width="200" height="200" loading="lazy">
          </div>
        </div>
        <div class="dish-meta">
          <span class="category-tag caption-3">${dish.categoryLabel}</span>
          <span class="spice-tag caption-3">${dish.spice}</span>
        </div>
        <h3 class="dish-title heading-6">${dish.name}</h3>
        <p class="dish-desc body-6">${dish.description}</p>
        <div class="dish-footer">
          <span class="dish-price title-3">${dish.price}</span>
          <div class="dish-actions">
            <button type="button" class="btn-ghost button-sm" data-inspect="${dish.id}">Details</button>
            <button type="button" class="${saved ? "btn-secondary" : "btn-primary"} button-sm" data-toggle-save="${dish.id}">
              ${saved ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </article>`;
    })
    .join("");

  menuGrid.querySelectorAll("[data-inspect]").forEach((btn) => {
    btn.addEventListener("click", () => openDishModal(btn.dataset.inspect));
  });

  menuGrid.querySelectorAll("[data-toggle-save]").forEach((btn) => {
    btn.addEventListener("click", () => toggleShortlist(btn.dataset.toggleSave));
  });

  menuRotators = Array.from(menuGrid.querySelectorAll(".dish-plate-rotator"));
  startAnimationLoop();
}

function positionTabSlider() {
  const group = document.getElementById("menuTabGroup");
  const slider = document.getElementById("tabSlider");
  const activeTab = group ? group.querySelector('.tab-btn[aria-selected="true"]') : null;
  if (!group || !slider || !activeTab) return;

  const groupRect = group.getBoundingClientRect();
  const tabRect = activeTab.getBoundingClientRect();
  const offsetX = tabRect.left - groupRect.left - group.clientLeft;
  const offsetY = tabRect.top - groupRect.top - group.clientTop;
  slider.style.width = `${tabRect.width}px`;
  slider.style.height = `${tabRect.height}px`;
  slider.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
}

function selectCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.setAttribute("aria-selected", String(btn.dataset.category === category));
  });
  positionTabSlider();

  if (renderTimer) clearTimeout(renderTimer);
  if (prefersReducedMotion) {
    renderDishes();
    return;
  }

  renderSkeletons(category === "all" ? 6 : 2);
  renderTimer = setTimeout(renderDishes, 180);
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => selectCategory(btn.dataset.category));
});

if (menuSearch) {
  menuSearch.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderDishes();
  });
}

window.addEventListener("resize", () => {
  positionTabSlider();
  layoutSatellites(scrollSmoothY * 0.08);
});

/* --------------------------------------------------------------------------
 * Signature Classics Board (dhakarestaurant.com favorites)
 * -------------------------------------------------------------------------- */
const classicsBoard = document.getElementById("classicsBoard");
const boardPreviewImg = document.getElementById("boardPreviewImg");
const boardPreviewTag = document.getElementById("boardPreviewTag");
const boardPreviewTitle = document.getElementById("boardPreviewTitle");
const boardPreviewDesc = document.getElementById("boardPreviewDesc");
const boardPreviewPrice = document.getElementById("boardPreviewPrice");
let previewSpin = 0;

if (classicsBoard) {
  classicsBoard.innerHTML = CLASSICS.map(
    (item, idx) => `
    <button type="button" class="board-row${idx === 0 ? " is-active" : ""}" data-classic-idx="${idx}">
      <div class="board-row-text">
        <h3 class="title-2">${item.name}</h3>
        <p class="body-6">${item.description}</p>
      </div>
      <span class="board-row-price title-2">${item.price}</span>
    </button>`
  ).join("");

  const rows = Array.from(classicsBoard.querySelectorAll(".board-row"));
  rows.forEach((row) => {
    const activate = () => {
      const idx = Number(row.dataset.classicIdx);
      const item = CLASSICS[idx];
      if (!item) return;
      rows.forEach((r) => r.classList.toggle("is-active", r === row));
      previewSpin += 90;

      if (boardPreviewImg) {
        boardPreviewImg.style.opacity = "0";
        boardPreviewImg.style.transform = `rotate(${previewSpin - 40}deg) scale(0.86)`;
        setTimeout(() => {
          boardPreviewImg.src = item.image;
          boardPreviewImg.alt = item.name;
          boardPreviewImg.style.opacity = "1";
          boardPreviewImg.style.transform = `rotate(${previewSpin}deg) scale(1)`;
        }, prefersReducedMotion ? 0 : 140);
      }
      if (boardPreviewTag) boardPreviewTag.textContent = item.tag;
      if (boardPreviewTitle) boardPreviewTitle.textContent = item.name;
      if (boardPreviewDesc) boardPreviewDesc.textContent = item.description;
      if (boardPreviewPrice) boardPreviewPrice.textContent = item.price;
    };
    row.addEventListener("mouseenter", activate);
    row.addEventListener("focus", activate);
    row.addEventListener("click", activate);
  });
}

/* --------------------------------------------------------------------------
 * Continuous Inertial Scroll Animation Engine (smooth lerp every frame)
 * Rotates dish PNGs ONLY around their true center for silky turntable motion
 * -------------------------------------------------------------------------- */
const reviewDialRing = document.getElementById("reviewDialRing");
const reviewDishRotator = document.getElementById("reviewDishRotator");
const taglineEl = document.getElementById("taglineReveal");
let taglineWords = [];

if (taglineEl) {
  const lines = taglineEl.innerHTML.split(/<br\s*\/?>/i);
  taglineEl.innerHTML = lines
    .map((line) =>
      line
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => `<span class="reveal-word">${word}</span>`)
        .join(" ")
    )
    .join("<br>");
  taglineWords = Array.from(taglineEl.querySelectorAll(".reveal-word"));
  if (prefersReducedMotion) {
    taglineWords.forEach((w) => w.classList.add("is-lit"));
  }
}

let scrollTargetY = window.scrollY || 0;
let scrollSmoothY = scrollTargetY;
let loopRunning = false;

window.addEventListener(
  "scroll",
  () => {
    scrollTargetY = window.scrollY || window.pageYOffset || 0;
    startAnimationLoop();
  },
  { passive: true }
);

function startAnimationLoop() {
  if (!loopRunning) {
    loopRunning = true;
    window.requestAnimationFrame(stepAnimation);
  }
}

function stepAnimation() {
  const lerp = prefersReducedMotion ? 1 : 0.11;
  scrollSmoothY += (scrollTargetY - scrollSmoothY) * lerp;
  dialCurrentAngle += (dialTargetAngle - dialCurrentAngle) * lerp;
  centerSpinCurrent += (centerSpinTarget - centerSpinCurrent) * lerp;
  tiltCurrentX += (tiltTargetX - tiltCurrentX) * lerp;
  tiltCurrentY += (tiltTargetY - tiltCurrentY) * lerp;

  const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  const progress = Math.min(Math.max(scrollSmoothY / maxScroll, 0), 1);
  document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));

  if (!prefersReducedMotion) {
    /* 1. Hero Orbital Dial + Center Plate + Compass Ring */
    const heroScrollSpin = scrollSmoothY * 0.18;
    layoutSatellites(heroScrollSpin * 0.45);
    if (turntableCenterImg) {
      turntableCenterImg.style.transform = `rotate(${(centerSpinCurrent + heroScrollSpin).toFixed(2)}deg)`;
    }
    if (turntableDialSvg) {
      turntableDialSvg.style.transform = `rotate(${(-heroScrollSpin * 0.65).toFixed(2)}deg)`;
    }
    if (turntableCard) {
      turntableCard.style.transform = `perspective(1000px) rotateX(${tiltCurrentX.toFixed(2)}deg) rotateY(${tiltCurrentY.toFixed(2)}deg)`;
    }

    /* 2. Menu Grid — crisp smooth rotation of every food PNG inside its stationary pedestal */
    const vh = window.innerHeight;
    menuRotators.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const norm = (vh * 0.5 - center) / vh;
      const dir = parseFloat(el.dataset.spinDir || "1");
      const targetRot = Math.max(-1.6, Math.min(1.6, norm)) * 110 * dir;
      const prev = parseFloat(el.dataset.currentAngle || "0");
      const next = prev + (targetRot - prev) * 0.14;
      el.dataset.currentAngle = next.toFixed(3);
      el.style.transform = `rotate(${next.toFixed(2)}deg)`;
    });

    /* 3. Review plate & counter-rotating dashed dial */
    if (reviewDishRotator) {
      const rect = reviewDishRotator.getBoundingClientRect();
      const norm = (vh * 0.5 - (rect.top + rect.height / 2)) / vh;
      reviewDishRotator.style.transform = `rotate(${(norm * 130).toFixed(2)}deg)`;
    }
    if (reviewDialRing) {
      reviewDialRing.style.transform = `rotate(${(-scrollSmoothY * 0.12).toFixed(2)}deg)`;
    }

    /* 4. Tagline continuous word-by-word scroll scrub */
    if (taglineEl && taglineWords.length > 0) {
      const rect = taglineEl.getBoundingClientRect();
      const start = vh * 0.85;
      const end = vh * 0.28;
      const rawT = (start - rect.top) / Math.max(start - end, 1);
      const t = Math.max(0, Math.min(1, rawT));
      const litCount = Math.round(t * taglineWords.length);
      taglineWords.forEach((word, idx) => {
        word.classList.toggle("is-lit", idx < litCount);
      });
    }
  }

  /* Keep running while any inertial value is still settling */
  const stillMoving =
    Math.abs(scrollTargetY - scrollSmoothY) > 0.2 ||
    Math.abs(dialTargetAngle - dialCurrentAngle) > 0.08 ||
    Math.abs(centerSpinTarget - centerSpinCurrent) > 0.08 ||
    Math.abs(tiltTargetX - tiltCurrentX) > 0.05 ||
    Math.abs(tiltTargetY - tiltCurrentY) > 0.05;

  if (stillMoving) {
    window.requestAnimationFrame(stepAnimation);
  } else {
    loopRunning = false;
  }
}

/* --------------------------------------------------------------------------
 * Shortlist Drawer & Dish Modal
 * -------------------------------------------------------------------------- */
const trayCountEl = document.getElementById("trayCount");
const trayBodyEl = document.getElementById("trayBody");
const trayDrawer = document.getElementById("trayDrawer");
const dishModal = document.getElementById("dishModal");
const backdrop = document.getElementById("backdrop");

function updateTrayUI(bump = false) {
  if (trayCountEl) {
    trayCountEl.textContent = String(shortlistIds.length);
    if (bump) {
      trayCountEl.classList.remove("is-bump");
      void trayCountEl.offsetWidth;
      trayCountEl.classList.add("is-bump");
    }
  }
  if (!trayBodyEl) return;

  if (shortlistIds.length === 0) {
    trayBodyEl.innerHTML = `
      <div class="tray-empty">
        <svg width="28" height="28" viewBox="0 0 256 256" fill="currentColor" style="color: var(--text-muted);" aria-hidden="true">
          <path d="M216,64H176a48,48,0,0,0-96,0H40A16,16,0,0,0,24,80V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64ZM128,32a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm88,168H40V80H80V96a8,8,0,0,0,16,0V80h64V96a8,8,0,0,0,16,0V80h40Z"/>
        </svg>
        <h3 class="title-2">Your shortlist is empty</h3>
        <p class="body-6">Save dishes from our menu so you can share your picks smoothly when seated.</p>
      </div>`;
    return;
  }

  trayBodyEl.innerHTML = shortlistIds
    .map((id) => {
      const dish = DISHES.find((d) => d.id === id);
      if (!dish) return "";
      return `
      <div class="tray-item">
        <img src="${dish.image}" alt="${dish.alt}" width="56" height="56">
        <div class="tray-item-info">
          <p class="title-4">${dish.name}</p>
          <p class="caption-2" style="color: var(--text-secondary);">${dish.spice} · ${dish.price}</p>
        </div>
        <button type="button" class="icon-close" data-remove-id="${dish.id}" aria-label="Remove ${dish.name}">
          <svg width="14" height="14" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
            <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/>
          </svg>
        </button>
      </div>`;
    })
    .join("");

  trayBodyEl.querySelectorAll("[data-remove-id]").forEach((btn) => {
    btn.addEventListener("click", () => toggleShortlist(btn.dataset.removeId));
  });
}

function toggleShortlist(id) {
  if (shortlistIds.includes(id)) {
    shortlistIds = shortlistIds.filter((item) => item !== id);
  } else {
    shortlistIds.push(id);
  }
  saveShortlist();
  updateTrayUI(true);
  renderDishes();

  if (currentModalDishId === id) {
    const addBtn = document.getElementById("modalAddBtn");
    if (addBtn) addBtn.textContent = shortlistIds.includes(id) ? "Remove from shortlist" : "Add to shortlist";
  }
}

function openBackdrop() {
  if (!backdrop) return;
  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
}

function closeOverlays() {
  if (backdrop) {
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
  }
  if (dishModal) {
    dishModal.classList.remove("is-open");
    dishModal.setAttribute("aria-hidden", "true");
  }
  if (trayDrawer) {
    trayDrawer.classList.remove("is-open");
    trayDrawer.setAttribute("aria-hidden", "true");
  }
  currentModalDishId = null;
}

function openDishModal(id) {
  const dish = DISHES.find((d) => d.id === id);
  if (!dish || !dishModal) return;
  currentModalDishId = id;

  document.getElementById("modalTitle").textContent = dish.name;
  const img = document.getElementById("modalImg");
  img.src = dish.image;
  img.alt = dish.alt;
  document.getElementById("modalCategory").textContent = dish.categoryLabel;
  document.getElementById("modalSpice").textContent = dish.spice;
  document.getElementById("modalDesc").textContent = dish.description;
  document.getElementById("modalNotes").textContent = dish.notes;
  document.getElementById("modalPrice").textContent = dish.price;

  const addBtn = document.getElementById("modalAddBtn");
  addBtn.textContent = shortlistIds.includes(id) ? "Remove from shortlist" : "Add to shortlist";

  openBackdrop();
  dishModal.classList.add("is-open");
  dishModal.setAttribute("aria-hidden", "false");
  document.getElementById("closeModalBtn").focus();
}

function openTray() {
  if (!trayDrawer) return;
  updateTrayUI(false);
  openBackdrop();
  trayDrawer.classList.add("is-open");
  trayDrawer.setAttribute("aria-hidden", "false");
  document.getElementById("closeTrayBtn").focus();
}

const openTrayBtn = document.getElementById("openTrayBtn");
const closeTrayBtn = document.getElementById("closeTrayBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalAddBtn = document.getElementById("modalAddBtn");
const clearTrayBtn = document.getElementById("clearTrayBtn");
const trayReserveBtn = document.getElementById("trayReserveBtn");

if (openTrayBtn) openTrayBtn.addEventListener("click", openTray);
if (closeTrayBtn) closeTrayBtn.addEventListener("click", closeOverlays);
if (closeModalBtn) closeModalBtn.addEventListener("click", closeOverlays);
if (backdrop) backdrop.addEventListener("click", closeOverlays);
if (trayReserveBtn) trayReserveBtn.addEventListener("click", closeOverlays);
if (modalAddBtn) {
  modalAddBtn.addEventListener("click", () => {
    if (currentModalDishId) toggleShortlist(currentModalDishId);
  });
}
if (clearTrayBtn) {
  clearTrayBtn.addEventListener("click", () => {
    shortlistIds = [];
    saveShortlist();
    updateTrayUI(false);
    renderDishes();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeOverlays();
    setMobileMenu(false);
  }
});

/* --------------------------------------------------------------------------
 * Mobile Navigation
 * -------------------------------------------------------------------------- */
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

function setMobileMenu(open) {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  mobileMenu.classList.toggle("is-open", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    setMobileMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });
}

/* Active nav tracking & section reveals */
const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
const observedSections = navLinks.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length > 0) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((l) => l.setAttribute("aria-current", String(l.getAttribute("href") === `#${id}`)));
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );
  observedSections.forEach((s) => navObserver.observe(s));
}

const revealSections = document.querySelectorAll(".reveal-section");
if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealSections.forEach((el) => el.classList.add("is-visible"));
} else {
  const secObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealSections.forEach((el) => secObserver.observe(el));
}

/* Review switcher with plate spin */
const reviewDishImg = document.getElementById("reviewDishImg");
const reviewDishName = document.getElementById("reviewDishName");
const reviewQuote = document.getElementById("reviewQuote");
const reviewAuthor = document.getElementById("reviewAuthor");

document.querySelectorAll(".reviewer-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const item = REVIEWS[Number(chip.dataset.review)];
    if (!item) return;

    document.querySelectorAll(".reviewer-chip").forEach((el) => {
      el.setAttribute("aria-selected", String(el === chip));
    });

    if (reviewDishImg) reviewDishImg.classList.add("is-swapping");
    if (reviewQuote) reviewQuote.classList.add("is-swapping");
    if (reviewAuthor) reviewAuthor.classList.add("is-swapping");

    setTimeout(() => {
      if (reviewDishImg) {
        reviewDishImg.src = item.dishImage;
        reviewDishImg.alt = item.dishName;
        reviewDishImg.classList.remove("is-swapping");
      }
      if (reviewDishName) reviewDishName.textContent = item.dishName;
      if (reviewQuote) {
        reviewQuote.textContent = item.quote;
        reviewQuote.classList.remove("is-swapping");
      }
      if (reviewAuthor) {
        reviewAuthor.textContent = item.author;
        reviewAuthor.classList.remove("is-swapping");
      }
    }, prefersReducedMotion ? 0 : 220);
  });
});

/* FAQ accordion */
document.querySelectorAll(".faq-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    const isOpen = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", String(!isOpen));
    if (panel) panel.classList.toggle("is-open", !isOpen);
  });
});

/* Client side form validation */
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const reserveForm = document.getElementById("reserveForm");
if (reserveForm) {
  const dateInput = document.getElementById("visitDate");
  if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

  reserveForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameEl = document.getElementById("guestName");
    const emailEl = document.getElementById("guestEmail");
    const countEl = document.getElementById("guestCount");
    const dateEl = document.getElementById("visitDate");
    const nameErr = document.getElementById("guestNameError");
    const emailErr = document.getElementById("guestEmailError");
    const dateErr = document.getElementById("visitDateError");
    const statusEl = document.getElementById("reserveStatus");

    let valid = true;
    nameErr.textContent = "";
    emailErr.textContent = "";
    dateErr.textContent = "";
    [nameEl, emailEl, dateEl].forEach((el) => el.setAttribute("aria-invalid", "false"));
    statusEl.hidden = true;

    if (!nameEl.value.trim()) {
      nameErr.textContent = "Enter your full name to hold the table.";
      nameEl.setAttribute("aria-invalid", "true");
      valid = false;
    }
    if (!emailRegex.test(emailEl.value.trim())) {
      emailErr.textContent = "Enter a valid email address so we can confirm.";
      emailEl.setAttribute("aria-invalid", "true");
      valid = false;
    }
    if (!dateEl.value) {
      dateErr.textContent = "Choose a preferred visit date.";
      dateEl.setAttribute("aria-invalid", "true");
      valid = false;
    }
    if (!valid) return;

    const dishNote = shortlistIds.length > 0
      ? ` with ${shortlistIds.length} shortlisted ${shortlistIds.length === 1 ? "dish" : "dishes"}`
      : "";
    statusEl.textContent = `Table request ready for ${nameEl.value.trim()} (${countEl.value} guests on ${dateEl.value}${dishNote}). Call +36 30 456 3433 for immediate seating.`;
    statusEl.hidden = false;
    reserveForm.reset();
  });
}

const newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailEl = document.getElementById("newsEmail");
    const errEl = document.getElementById("newsEmailError");
    const statusEl = document.getElementById("newsStatus");

    errEl.textContent = "";
    statusEl.hidden = true;
    emailEl.setAttribute("aria-invalid", "false");

    const value = emailEl.value.trim();
    if (!emailRegex.test(value)) {
      errEl.textContent = "Enter a valid email address to subscribe.";
      emailEl.setAttribute("aria-invalid", "true");
      return;
    }
    statusEl.textContent = `Subscribed ${value} for weekly menu notes from Dhaka Restaurant.`;
    statusEl.hidden = false;
    newsletterForm.reset();
  });
}

/* Cookie bar */
const cookieBar = document.getElementById("cookieBar");
const cookieAcceptBtn = document.getElementById("cookieAcceptBtn");
if (cookieBar && cookieAcceptBtn) {
  let ack = false;
  try {
    ack = localStorage.getItem(STORAGE_COOKIE_KEY) === "yes";
  } catch {
    ack = false;
  }
  if (!ack) setTimeout(() => cookieBar.classList.add("is-visible"), 700);
  cookieAcceptBtn.addEventListener("click", () => {
    cookieBar.classList.remove("is-visible");
    try {
      localStorage.setItem(STORAGE_COOKIE_KEY, "yes");
    } catch {
      /* ignore */
    }
  });
}

/* Boot */
buildSatellites();
updateTrayUI(false);
renderDishes();
positionTabSlider();
startAnimationLoop();
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(positionTabSlider);
}
