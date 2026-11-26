/* ==========================================================================
   GREEVO – Shared Core Application Script (Vanilla JS)
   Handles: Header/Footer rendering, Quick View Modal, Cart & Wishlist Drawers,
            Theme toggle, Demo User Session, Recently Viewed, & Product Cards.
   ========================================================================== */

(function () {
  const STORAGE_KEYS = {
    CART: "greevo_cart",
    WISHLIST: "greevo_wishlist",
    THEME: "greevo_theme",
    USER: "greevo_user",
    RECENT: "greevo_recently_viewed",
    ORDERS: "greevo_orders",
    NEWSLETTER: "greevo_newsletter"
  };

  const DEFAULT_USER = {
    name: "Aarav Sharma",
    email: "aarav.sharma@greevo-demo.in",
    phone: "+91 98765 43210",
    city: "Bengaluru, Karnataka",
    preferredCategories: ["Clothing", "Home & Kitchen"],
    budgetMax: 2500,
    ecoPriority: "high",
    loggedIn: false
  };

  const DEFAULT_ORDERS = [
    {
      id: "GRV-2026-1042",
      date: "14 Nov 2026",
      status: "Delivered (Sample)",
      items: [
        { id: "bg-01", qty: 1 },
        { id: "hk-02", qty: 1 }
      ],
      total: 1048,
      co2Saved: "4.6 kg CO₂e"
    },
    {
      id: "GRV-2026-1019",
      date: "02 Nov 2026",
      status: "In Transit (Sample)",
      items: [{ id: "cl-02", qty: 1 }],
      total: 1699,
      co2Saved: "4.3 kg CO₂e"
    }
  ];

  // -------------------- Storage Helpers --------------------
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors
    }
  }

  function formatINR(amount) {
    return "₹" + Number(amount || 0).toLocaleString("en-IN");
  }

  function getProducts() {
    return typeof GREEVO_PRODUCTS !== "undefined" ? GREEVO_PRODUCTS : [];
  }

  function getProductById(id) {
    return getProducts().find((p) => p.id === id) || null;
  }

  function getCart() {
    return readJSON(STORAGE_KEYS.CART, []);
  }

  function saveCart(cart) {
    writeJSON(STORAGE_KEYS.CART, cart);
    updateBadges();
    renderCartDrawer();
  }

  function getWishlist() {
    return readJSON(STORAGE_KEYS.WISHLIST, []);
  }

  function saveWishlist(list) {
    writeJSON(STORAGE_KEYS.WISHLIST, list);
    updateBadges();
    renderWishlistDrawer();
  }

  function getUser() {
    const stored = readJSON(STORAGE_KEYS.USER, null);
    return stored ? { ...DEFAULT_USER, ...stored } : { ...DEFAULT_USER };
  }

  function saveUser(userData) {
    const merged = { ...getUser(), ...userData };
    writeJSON(STORAGE_KEYS.USER, merged);
    updateHeaderUserLink();
    return merged;
  }

  function getOrders() {
    return readJSON(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
  }

  function saveOrders(orders) {
    writeJSON(STORAGE_KEYS.ORDERS, orders);
  }

  function getRecentlyViewed() {
    return readJSON(STORAGE_KEYS.RECENT, []);
  }

  function recordRecentlyViewed(id) {
    if (!getProductById(id)) return;
    let recent = getRecentlyViewed().filter((item) => item !== id);
    recent.unshift(id);
    if (recent.length > 6) recent = recent.slice(0, 6);
    writeJSON(STORAGE_KEYS.RECENT, recent);
  }

  // -------------------- Image Fallback --------------------
  window.greevoImgFallback = function (imgEl, category) {
    if (imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = "1";
    const label = (category || "GREEVO").replace(/&/g, "&amp;");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FAF9F4"/>
          <stop offset="100%" stop-color="#E8F0E5"/>
        </linearGradient>
      </defs>
      <rect width="600" height="450" fill="url(#g)"/>
      <circle cx="300" cy="195" r="56" fill="#123D2B" opacity="0.1"/>
      <path d="M300 155c24 0 42 18 42 42 0 22-18 40-42 40s-42-18-42-40c0-24 18-42 42-42z" fill="#236B45"/>
      <text x="300" y="295" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="#123D2B">${label}</text>
      <text x="300" y="325" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#5A655F">GREEVO Eco Product</text>
    </svg>`;
    imgEl.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  };

  // -------------------- Cart & Wishlist Actions --------------------
  function addToCart(id, qty = 1) {
    const product = getProductById(id);
    if (!product) return;
    const cart = getCart();
    const existing = cart.find((item) => item.id === id);
    const amount = Math.max(1, parseInt(qty, 10) || 1);
    if (existing) {
      existing.qty += amount;
    } else {
      cart.push({ id, qty: amount });
    }
    saveCart(cart);
    showToast(`Added "${product.name}" to your cart.`, "success");
  }

  function updateCartQty(id, delta) {
    const cart = getCart();
    const item = cart.find((c) => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      saveCart(cart.filter((c) => c.id !== id));
    } else {
      saveCart(cart);
    }
  }

  function removeFromCart(id) {
    const cart = getCart().filter((c) => c.id !== id);
    saveCart(cart);
    showToast("Item removed from cart.", "info");
  }

  function isWishlisted(id) {
    return getWishlist().includes(id);
  }

  function toggleWishlist(id) {
    const product = getProductById(id);
    if (!product) return false;
    let list = getWishlist();
    let added = false;
    if (list.includes(id)) {
      list = list.filter((x) => x !== id);
      showToast(`Removed "${product.name}" from wishlist.`, "info");
    } else {
      list.push(id);
      added = true;
      showToast(`Saved "${product.name}" to wishlist.`, "success");
    }
    saveWishlist(list);
    syncWishlistButtons();
    return added;
  }

  function syncWishlistButtons() {
    const list = getWishlist();
    document.querySelectorAll("[data-wishlist-id]").forEach((btn) => {
      const pid = btn.getAttribute("data-wishlist-id");
      const active = list.includes(pid);
      btn.classList.toggle("active", active);
      const icon = btn.querySelector("i");
      if (icon) {
        icon.className = active ? "bi bi-heart-fill" : "bi bi-heart";
      }
      if (btn.hasAttribute("data-wishlist-label")) {
        const span = btn.querySelector("span");
        if (span) span.textContent = active ? "Wishlisted" : "Add to Wishlist";
      }
    });
  }

  // -------------------- Quick View Modal --------------------
  function ensureQuickViewModal() {
    if (document.getElementById("greevoQuickViewModal")) return;
    const div = document.createElement("div");
    div.innerHTML = `
      <div class="modal fade" id="greevoQuickViewModal" tabindex="-1" aria-labelledby="qvModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered">
          <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
            <div class="modal-body p-0" id="qvModalBody"></div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(div);
  }

  function openQuickView(id) {
    const p = getProductById(id);
    if (!p) return;
    ensureQuickViewModal();
    recordRecentlyViewed(p.id);
    const body = document.getElementById("qvModalBody");
    const wishActive = isWishlisted(p.id);
    body.innerHTML = `
      <div class="row g-0">
        <div class="col-md-6 bg-light position-relative">
          <img src="${p.image}" alt="${p.name}" onerror="greevoImgFallback(this, '${p.category}')" class="w-100 h-100" style="min-height: 300px; object-fit: cover;">
          <span class="eco-score-pill position-absolute" style="top:14px;left:14px;">
            <span class="score-dot"></span> Eco ${p.sustainabilityScore}/100
          </span>
        </div>
        <div class="col-md-6 p-4 d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <span class="product-category-label">${p.category} • ${p.subCategory}</span>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <h3 class="h4 fw-bold mb-2" id="qvModalLabel">${p.name}</h3>
          <div class="d-flex align-items-center gap-3 mb-3">
            <span class="fs-4 fw-bold text-greevo-primary">${formatINR(p.price)}</span>
            <span class="small fw-semibold"><i class="bi bi-star-fill text-warning me-1"></i>${p.rating} (${p.reviews})</span>
          </div>
          <p class="small text-muted-greevo mb-3">${p.description}</p>
          <div class="p-3 rounded-3 section-cream border mb-3">
            <div class="small fw-bold mb-1"><i class="bi bi-recycle me-1 text-success"></i>${p.material}</div>
            <div class="small text-muted-greevo">Est. Footprint: <strong>${p.carbonFootprint}</strong> vs ${p.conventionalCarbon} conv. (Illustrative Demo)</div>
          </div>
          <div class="mt-auto d-flex flex-wrap gap-2">
            <button type="button" class="btn btn-greevo flex-grow-1" id="qvAddCartBtn">
              <i class="bi bi-bag-plus me-1"></i>Add to Cart
            </button>
            <button type="button" class="btn btn-greevo-outline" data-wishlist-id="${p.id}" aria-label="Toggle wishlist">
              <i class="bi ${wishActive ? "bi-heart-fill" : "bi-heart"}"></i>
            </button>
            <a href="product-details.html?id=${p.id}" class="btn btn-greevo-outline w-100 mt-1">View Full Product Details</a>
          </div>
        </div>
      </div>
    `;

    document.getElementById("qvAddCartBtn").addEventListener("click", () => {
      addToCart(p.id, 1);
    });
    syncWishlistButtons();

    if (window.bootstrap && bootstrap.Modal) {
      bootstrap.Modal.getOrCreateInstance(document.getElementById("greevoQuickViewModal")).show();
    }
  }

  // -------------------- Toast Notifications --------------------
  function ensureToastContainer() {
    let container = document.getElementById("greevo-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "greevo-toast-container";
      container.className = "toast-container position-fixed bottom-0 end-0 p-3";
      container.style.zIndex = "1090";
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message, variant = "success") {
    const container = ensureToastContainer();
    const bgMap = {
      success: "text-bg-success",
      info: "text-bg-dark",
      warning: "text-bg-warning",
      danger: "text-bg-danger"
    };
    const toastEl = document.createElement("div");
    toastEl.className = `toast align-items-center border-0 shadow ${bgMap[variant] || "text-bg-success"}`;
    toastEl.setAttribute("role", "alert");
    toastEl.setAttribute("aria-live", "assertive");
    toastEl.setAttribute("aria-atomic", "true");
    toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center gap-2">
          <i class="bi bi-leaf-fill"></i>
          <span>${message}</span>
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `;
    container.appendChild(toastEl);
    if (window.bootstrap && bootstrap.Toast) {
      const toast = new bootstrap.Toast(toastEl, { delay: 2500 });
      toast.show();
      toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
    } else {
      setTimeout(() => toastEl.remove(), 2500);
    }
  }

  // -------------------- Theme Toggle --------------------
  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    localStorage.setItem(STORAGE_KEYS.THEME, resolved);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const icon = btn.querySelector("i");
      if (icon) {
        icon.className = resolved === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
      }
      btn.setAttribute(
        "aria-label",
        resolved === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.setAttribute(
        "title",
        resolved === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
      );
    });
    window.dispatchEvent(new CustomEvent("greevo:theme-changed", { detail: { theme: resolved } }));
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  // -------------------- Header & Footer --------------------
  function getCurrentPageName() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.toLowerCase();
  }

  function renderHeader() {
    const host = document.getElementById("site-header");
    if (!host) return;
    const page = getCurrentPageName();
    const isCategory = ["clothing.html", "bags.html", "home-kitchen.html"].includes(page);

    host.innerHTML = `
      <div class="announcement-bar">
        <div class="container d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span><i class="bi bi-stars me-1"></i> <strong>Shop Smart. Choose Green.</strong> Illustrative demo eco-scores &amp; carbon metrics.</span>
          <span class="d-none d-md-inline">Plastic-free curated catalog • <a href="recommendations.html">Discover Smart Picks</a></span>
        </div>
      </div>

      <nav class="navbar navbar-expand-lg greevo-navbar sticky-top" aria-label="Main navigation">
        <div class="container">
          <a class="navbar-brand greevo-brand" href="index.html">
            <span class="brand-mark"><i class="bi bi-tree-fill"></i></span>
            <span>GREEVO</span>
          </a>

          <div class="d-flex align-items-center gap-2 order-lg-3">
            <form class="nav-search-form d-none d-xl-block" id="headerSearchForm" role="search">
              <input type="search" class="form-control" id="headerSearchInput" placeholder="Search eco products..." aria-label="Search products">
              <button type="submit" aria-label="Submit search"><i class="bi bi-search"></i></button>
            </form>

            <button class="nav-icon-btn" type="button" data-theme-toggle aria-label="Toggle theme">
              <i class="bi bi-moon-stars-fill"></i>
            </button>

            <button class="nav-icon-btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#wishlistOffcanvas" aria-controls="wishlistOffcanvas" aria-label="Open wishlist" title="Wishlist">
              <i class="bi bi-heart"></i>
              <span class="nav-count-badge" id="headerWishlistCount">0</span>
            </button>

            <button class="nav-icon-btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas" aria-controls="cartOffcanvas" aria-label="Open shopping cart" title="Shopping Cart">
              <i class="bi bi-bag"></i>
              <span class="nav-count-badge" id="headerCartCount">0</span>
            </button>

            <div class="dropdown">
              <button class="btn btn-sm btn-greevo-outline dropdown-toggle d-flex align-items-center gap-1" type="button" data-bs-toggle="dropdown" aria-expanded="false" id="headerAccountBtn">
                <i class="bi bi-person-circle"></i>
                <span class="d-none d-sm-inline" id="headerUserLabel">Account</span>
              </button>
              <ul class="dropdown-menu dropdown-menu-end">
                <li><a class="dropdown-item" href="login.html"><i class="bi bi-box-arrow-in-right me-2"></i>Login / Register</a></li>
                <li><a class="dropdown-item" href="dashboard.html"><i class="bi bi-speedometer2 me-2"></i>User Dashboard</a></li>
                <li><a class="dropdown-item" href="profile.html"><i class="bi bi-person-gear me-2"></i>User Profile</a></li>
              </ul>
            </div>

            <button class="navbar-toggler ms-1" type="button" data-bs-toggle="collapse" data-bs-target="#greevoNavMenu" aria-controls="greevoNavMenu" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
          </div>

          <div class="collapse navbar-collapse order-lg-2" id="greevoNavMenu">
            <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1">
              <li class="nav-item">
                <a class="nav-link ${page === "index.html" || page === "" ? "active" : ""}" href="index.html">Home</a>
              </li>
              <li class="nav-item">
                <a class="nav-link ${page === "shop.html" ? "active" : ""}" href="shop.html">Shop</a>
              </li>
              <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle ${isCategory ? "active" : ""}" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Categories
                </a>
                <ul class="dropdown-menu">
                  <li><a class="dropdown-item ${page === "clothing.html" ? "active" : ""}" href="clothing.html"><i class="bi bi-bag-heart me-2 text-success"></i>Clothing</a></li>
                  <li><a class="dropdown-item ${page === "bags.html" ? "active" : ""}" href="bags.html"><i class="bi bi-handbag me-2 text-success"></i>Bags</a></li>
                  <li><a class="dropdown-item ${page === "home-kitchen.html" ? "active" : ""}" href="home-kitchen.html"><i class="bi bi-house-heart me-2 text-success"></i>Home &amp; Kitchen</a></li>
                </ul>
              </li>
              <li class="nav-item">
                <a class="nav-link ${page === "recommendations.html" ? "active" : ""}" href="recommendations.html">AI Recommendations</a>
              </li>
              <li class="nav-item">
                <a class="nav-link ${page === "compare.html" ? "active" : ""}" href="compare.html">Compare</a>
              </li>
              <li class="nav-item">
                <a class="nav-link ${page === "about.html" ? "active" : ""}" href="about.html">About Us</a>
              </li>
            </ul>

            <form class="nav-search-form d-xl-none mt-2 mb-2" id="mobileHeaderSearchForm" role="search">
              <input type="search" class="form-control" id="mobileHeaderSearchInput" placeholder="Search eco products..." aria-label="Search products">
              <button type="submit" aria-label="Submit search"><i class="bi bi-search"></i></button>
            </form>
          </div>
        </div>
      </nav>
    `;

    ["headerSearchForm", "mobileHeaderSearchForm"].forEach((formId) => {
      const form = document.getElementById(formId);
      if (!form) return;
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector("input");
        const query = (input ? input.value : "").trim();
        window.location.href = query ? `shop.html?q=${encodeURIComponent(query)}` : "shop.html";
      });
    });

    host.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", toggleTheme);
    });

    updateHeaderUserLink();
  }

  function updateHeaderUserLink() {
    const label = document.getElementById("headerUserLabel");
    if (!label) return;
    const user = getUser();
    if (user.loggedIn && user.name) {
      label.textContent = user.name.split(" ")[0];
    } else {
      label.textContent = "Login / Profile";
    }
  }

  function renderFooter() {
    const host = document.getElementById("site-footer");
    if (!host) return;

    host.className = "greevo-footer mt-auto";
    host.innerHTML = `
      <div class="container">
        <div class="row g-4 pb-4 border-bottom border-light border-opacity-25">
          <div class="col-lg-4 col-md-6">
            <a class="d-inline-flex align-items-center gap-2 text-white text-decoration-none mb-3" href="index.html">
              <span class="brand-mark"><i class="bi bi-tree-fill"></i></span>
              <span class="fs-4 fw-bold font-display">GREEVO</span>
            </a>
            <p class="small mb-3">
              <strong>Shop Smart. Choose Green.</strong> Thoughtfully curated sustainable clothing, bags, and home essentials paired with illustrative eco-scores and smart comparison tools.
            </p>
            <div class="d-flex gap-2">
              <a href="about.html#contact-section" class="social-circle" aria-label="GREEVO Instagram"><i class="bi bi-instagram"></i></a>
              <a href="about.html#contact-section" class="social-circle" aria-label="GREEVO LinkedIn"><i class="bi bi-linkedin"></i></a>
              <a href="about.html#contact-section" class="social-circle" aria-label="GREEVO Twitter X"><i class="bi bi-twitter-x"></i></a>
              <a href="about.html#contact-section" class="social-circle" aria-label="GREEVO YouTube"><i class="bi bi-youtube"></i></a>
            </div>
          </div>

          <div class="col-lg-2 col-md-6 col-6">
            <h6 class="mb-3">Explore</h6>
            <ul class="list-unstyled small d-flex flex-column gap-2">
              <li><a href="index.html">Home</a></li>
              <li><a href="shop.html">Shop All</a></li>
              <li><a href="recommendations.html">AI Recommendations</a></li>
              <li><a href="compare.html">Compare Products</a></li>
              <li><a href="about.html">About Us</a></li>
            </ul>
          </div>

          <div class="col-lg-3 col-md-6 col-6">
            <h6 class="mb-3">Categories &amp; Account</h6>
            <ul class="list-unstyled small d-flex flex-column gap-2">
              <li><a href="clothing.html">Sustainable Clothing</a></li>
              <li><a href="bags.html">Eco-Friendly Bags</a></li>
              <li><a href="home-kitchen.html">Home &amp; Kitchen</a></li>
              <li><a href="dashboard.html">User Dashboard</a></li>
              <li><a href="profile.html">Shopping Preferences</a></li>
            </ul>
          </div>

          <div class="col-lg-3 col-md-6">
            <h6 class="mb-3">Connect With Us</h6>
            <ul class="list-unstyled small d-flex flex-column gap-2 mb-3">
              <li><i class="bi bi-geo-alt me-2 text-success"></i>Green Innovation Hub, Bengaluru</li>
              <li><i class="bi bi-envelope me-2 text-success"></i>hello@greevo-demo.in</li>
              <li><i class="bi bi-telephone me-2 text-success"></i>+91 80 4123 9876 (Demo)</li>
            </ul>
            <form id="footerNewsletterForm" class="d-flex gap-2" novalidate>
              <input type="email" class="form-control form-control-sm" placeholder="Email for green dispatch" aria-label="Newsletter email" required>
              <button class="btn btn-sm btn-greevo-fresh px-3" type="submit">Join</button>
            </form>
          </div>
        </div>

        <div class="d-flex flex-column flex-md-row justify-content-between align-items-center pt-3 gap-2 small text-white-50">
          <span>&copy; 2026 GREEVO. Sustainable Shopping Frontend Showcase.</span>
          <span>All sustainability scores, carbon estimates &amp; AI matches are illustrative demo data.</span>
        </div>
      </div>
    `;

    const nlForm = document.getElementById("footerNewsletterForm");
    if (nlForm) {
      nlForm.addEventListener("submit", handleNewsletterSubmit);
    }
  }

  function handleNewsletterSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.querySelector('input[type="email"]');
    const email = (input ? input.value : "").trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast("Please enter a valid email address.", "warning");
      if (input) input.focus();
      return;
    }
    const subs = readJSON(STORAGE_KEYS.NEWSLETTER, []);
    if (!subs.includes(email)) {
      subs.push(email);
      writeJSON(STORAGE_KEYS.NEWSLETTER, subs);
    }
    form.reset();
    showToast(`Subscribed ${email} to GREEVO eco updates (Demo).`, "success");
  }

  // -------------------- Cart & Wishlist Drawers --------------------
  function ensureDrawers() {
    if (document.getElementById("cartOffcanvas")) return;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <div class="offcanvas offcanvas-end" tabindex="-1" id="cartOffcanvas" aria-labelledby="cartOffcanvasLabel">
        <div class="offcanvas-header border-bottom">
          <h5 class="offcanvas-title fw-bold" id="cartOffcanvasLabel">
            <i class="bi bi-bag-check me-2 text-success"></i>Your Eco Cart
          </h5>
          <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body d-flex flex-column">
          <div id="cartDrawerBody" class="flex-grow-1 overflow-auto"></div>
          <div id="cartDrawerFooter" class="border-top pt-3 mt-3"></div>
        </div>
      </div>

      <div class="offcanvas offcanvas-end" tabindex="-1" id="wishlistOffcanvas" aria-labelledby="wishlistOffcanvasLabel">
        <div class="offcanvas-header border-bottom">
          <h5 class="offcanvas-title fw-bold" id="wishlistOffcanvasLabel">
            <i class="bi bi-heart-fill me-2 text-danger"></i>Saved Wishlist
          </h5>
          <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body" id="wishlistDrawerBody"></div>
      </div>
    `;
    document.body.appendChild(wrapper);
  }

  function updateBadges() {
    const cartCount = getCart().reduce((sum, item) => sum + item.qty, 0);
    const wishCount = getWishlist().length;
    const cartEl = document.getElementById("headerCartCount");
    const wishEl = document.getElementById("headerWishlistCount");
    if (cartEl) cartEl.textContent = cartCount;
    if (wishEl) wishEl.textContent = wishCount;
  }

  function renderCartDrawer() {
    const body = document.getElementById("cartDrawerBody");
    const footer = document.getElementById("cartDrawerFooter");
    if (!body || !footer) return;

    const cart = getCart();
    if (!cart.length) {
      body.innerHTML = `
        <div class="text-center py-5">
          <i class="bi bi-bag fs-1 text-muted-greevo"></i>
          <h6 class="mt-3 fw-bold">Your cart is empty</h6>
          <p class="small text-muted-greevo">Explore sustainable clothing, bags, and home essentials.</p>
          <a href="shop.html" class="btn btn-greevo btn-sm mt-2">Explore Collection</a>
        </div>
      `;
      footer.innerHTML = "";
      return;
    }

    let subtotal = 0;
    let totalCarbonSaved = 0;

    body.innerHTML = cart
      .map((item) => {
        const p = getProductById(item.id);
        if (!p) return "";
        subtotal += p.price * item.qty;
        const convVal = parseFloat(p.conventionalCarbon) || 4.0;
        const saved = Math.max(0, convVal - (p.carbonValue || 1.0)) * item.qty;
        totalCarbonSaved += saved;
        return `
          <div class="d-flex gap-3 align-items-center py-3 border-bottom">
            <img src="${p.image}" alt="${p.name}" onerror="greevoImgFallback(this, '${p.category}')" class="rounded-3" style="width:68px;height:68px;object-fit:cover;">
            <div class="flex-grow-1 min-w-0">
              <a href="product-details.html?id=${p.id}" class="fw-semibold small d-block text-truncate">${p.name}</a>
              <div class="small text-muted-greevo">${formatINR(p.price)} • Eco ${p.sustainabilityScore}/100</div>
              <div class="d-flex align-items-center gap-2 mt-2">
                <button class="btn btn-outline-secondary btn-sm py-0 px-2 rounded-pill" type="button" data-cart-dec="${p.id}" aria-label="Decrease quantity">-</button>
                <span class="small fw-bold">${item.qty}</span>
                <button class="btn btn-outline-secondary btn-sm py-0 px-2 rounded-pill" type="button" data-cart-inc="${p.id}" aria-label="Increase quantity">+</button>
                <button class="btn btn-link btn-sm text-danger ms-auto p-0" type="button" data-cart-del="${p.id}" aria-label="Remove item"><i class="bi bi-trash"></i></button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    footer.innerHTML = `
      <div class="d-flex justify-content-between mb-1">
        <span class="text-muted-greevo">Subtotal</span>
        <span class="fw-bold fs-5">${formatINR(subtotal)}</span>
      </div>
      <div class="small text-success mb-3">
        <i class="bi bi-cloud-check me-1"></i>Est. ${totalCarbonSaved.toFixed(1)} kg CO₂e saved vs conventional (Illustrative)
      </div>
      <div class="d-grid gap-2">
        <button class="btn btn-greevo" type="button" id="demoCheckoutBtn">
          <i class="bi bi-check2-circle me-1"></i>Place Demo Order
        </button>
        <button class="btn btn-outline-secondary btn-sm rounded-pill" type="button" id="clearCartBtn">Clear Cart</button>
      </div>
    `;

    body.querySelectorAll("[data-cart-dec]").forEach((btn) =>
      btn.addEventListener("click", () => updateCartQty(btn.dataset.cartDec, -1))
    );
    body.querySelectorAll("[data-cart-inc]").forEach((btn) =>
      btn.addEventListener("click", () => updateCartQty(btn.dataset.cartInc, 1))
    );
    body.querySelectorAll("[data-cart-del]").forEach((btn) =>
      btn.addEventListener("click", () => removeFromCart(btn.dataset.cartDel))
    );

    const checkoutBtn = document.getElementById("demoCheckoutBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        const orders = getOrders();
        const newOrder = {
          id: "GRV-2026-" + Math.floor(1100 + Math.random() * 8800),
          date: "Today (Demo)",
          status: "Confirmed (Sample)",
          items: getCart(),
          total: subtotal,
          co2Saved: `${totalCarbonSaved.toFixed(1)} kg CO₂e`
        };
        orders.unshift(newOrder);
        saveOrders(orders);
        saveCart([]);
        showToast(`Demo order ${newOrder.id} placed! View it in Dashboard.`, "success");
      });
    }

    const clearBtn = document.getElementById("clearCartBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        saveCart([]);
        showToast("Cart cleared.", "info");
      });
    }
  }

  function renderWishlistDrawer() {
    const body = document.getElementById("wishlistDrawerBody");
    if (!body) return;
    const list = getWishlist();

    if (!list.length) {
      body.innerHTML = `
        <div class="text-center py-5">
          <i class="bi bi-heart fs-1 text-muted-greevo"></i>
          <h6 class="mt-3 fw-bold">No wishlist items yet</h6>
          <p class="small text-muted-greevo">Tap the heart icon on any product to save it for later.</p>
          <a href="shop.html" class="btn btn-greevo btn-sm mt-2">Explore Products</a>
        </div>
      `;
      return;
    }

    body.innerHTML = list
      .map((id) => {
        const p = getProductById(id);
        if (!p) return "";
        return `
          <div class="d-flex gap-3 align-items-center py-3 border-bottom">
            <img src="${p.image}" alt="${p.name}" onerror="greevoImgFallback(this, '${p.category}')" class="rounded-3" style="width:68px;height:68px;object-fit:cover;">
            <div class="flex-grow-1 min-w-0">
              <a href="product-details.html?id=${p.id}" class="fw-semibold small d-block text-truncate">${p.name}</a>
              <div class="small text-muted-greevo mb-2">${formatINR(p.price)} • Eco ${p.sustainabilityScore}/100</div>
              <div class="d-flex gap-2">
                <button class="btn btn-greevo btn-sm py-1 px-3" type="button" data-wish-to-cart="${p.id}">Move to Cart</button>
                <button class="btn btn-outline-danger btn-sm py-1 px-2 rounded-pill" type="button" data-wish-remove="${p.id}" aria-label="Remove from wishlist"><i class="bi bi-x-lg"></i></button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    body.querySelectorAll("[data-wish-to-cart]").forEach((btn) =>
      btn.addEventListener("click", () => addToCart(btn.dataset.wishToCart, 1))
    );
    body.querySelectorAll("[data-wish-remove]").forEach((btn) =>
      btn.addEventListener("click", () => toggleWishlist(btn.dataset.wishRemove))
    );
  }

  // -------------------- Redesigned Premium Product Card --------------------
  function renderProductCard(product, colClass = "col-sm-6 col-lg-4", extraBadge = "") {
    const wishActive = isWishlisted(product.id);
    const ecoHighlight = extraBadge
      ? `<span class="eco-highlight-pill">${extraBadge}</span>`
      : product.sustainabilityScore >= 92
      ? `<span class="eco-highlight-pill"><i class="bi bi-award-fill text-success me-1"></i>Top Eco Pick</span>`
      : product.reviews >= 150
      ? `<span class="eco-highlight-pill"><i class="bi bi-fire text-success me-1"></i>Best Seller</span>`
      : "";

    return `
      <div class="${colClass}">
        <article class="product-card">
          <div class="product-img-wrap">
            <a href="product-details.html?id=${product.id}" class="d-block h-100">
              <img src="${product.image}" alt="${product.name}" onerror="greevoImgFallback(this, '${product.category}')" loading="lazy">
            </a>
            <div class="product-badge-stack">
              <span class="eco-score-pill" title="Illustrative Sustainability Score">
                <span class="score-dot"></span> Eco ${product.sustainabilityScore}/100
              </span>
              ${ecoHighlight}
            </div>
            <div class="product-float-actions">
              <button type="button"
                class="wishlist-float-btn ${wishActive ? "active" : ""}"
                data-wishlist-id="${product.id}"
                aria-label="Toggle wishlist for ${product.name}"
                title="Save to Wishlist">
                <i class="bi ${wishActive ? "bi-heart-fill" : "bi-heart"}"></i>
              </button>
              <button type="button"
                class="quickview-float-btn"
                data-quickview-id="${product.id}"
                aria-label="Quick view ${product.name}"
                title="Quick View">
                <i class="bi bi-eye"></i>
              </button>
            </div>
          </div>

          <div class="product-card-body">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <span class="product-category-label">${product.category} • ${product.subCategory}</span>
              <span class="small fw-semibold">
                <i class="bi bi-star-fill text-warning me-1"></i>${product.rating}
              </span>
            </div>

            <a href="product-details.html?id=${product.id}" class="product-title-link mb-2">${product.name}</a>

            <p class="small text-muted-greevo mb-2 text-truncate" title="${product.material}">
              <i class="bi bi-recycle me-1 text-success"></i>${product.material}
            </p>

            <div class="mb-3 d-flex flex-wrap gap-1">
              <span class="carbon-chip" title="Illustrative Demo Carbon Footprint">
                <i class="bi bi-cloud-check text-success"></i> Est. ${product.carbonFootprint} (Demo)
              </span>
            </div>

            <div class="mt-auto pt-3 border-top d-flex align-items-center justify-content-between gap-2">
              <div>
                <span class="product-price d-block lh-1">${formatINR(product.price)}</span>
                <a href="product-details.html?id=${product.id}" class="small text-muted-greevo text-decoration-underline">Details</a>
              </div>
              <div class="d-flex gap-1 align-items-center">
                <a href="compare.html?p1=${product.id}" class="btn btn-sm btn-greevo-outline px-2" title="Compare product" aria-label="Compare ${product.name}">
                  <i class="bi bi-arrow-left-right"></i>
                </a>
                <button type="button" class="btn btn-sm btn-greevo" data-add-cart="${product.id}">
                  <i class="bi bi-bag-plus me-1"></i>Add to Cart
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  // Delegate clicks on dynamically rendered product cards
  document.addEventListener("click", (e) => {
    const cartBtn = e.target.closest("[data-add-cart]");
    if (cartBtn) {
      addToCart(cartBtn.getAttribute("data-add-cart"), 1);
      return;
    }
    const wishBtn = e.target.closest("[data-wishlist-id]");
    if (wishBtn) {
      toggleWishlist(wishBtn.getAttribute("data-wishlist-id"));
      return;
    }
    const qvBtn = e.target.closest("[data-quickview-id]");
    if (qvBtn) {
      openQuickView(qvBtn.getAttribute("data-quickview-id"));
    }
  });

  // -------------------- Initialization --------------------
  document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
    renderHeader();
    renderFooter();
    ensureDrawers();
    applyTheme(savedTheme);
    updateBadges();
    renderCartDrawer();
    renderWishlistDrawer();
    syncWishlistButtons();
  });

  window.GreevoApp = {
    STORAGE_KEYS,
    formatINR,
    getProducts,
    getProductById,
    getCart,
    addToCart,
    updateCartQty,
    removeFromCart,
    getWishlist,
    toggleWishlist,
    isWishlisted,
    syncWishlistButtons,
    openQuickView,
    getUser,
    saveUser,
    getOrders,
    saveOrders,
    getRecentlyViewed,
    recordRecentlyViewed,
    renderProductCard,
    showToast,
    handleNewsletterSubmit,
    applyTheme,
    toggleTheme
  };
})();
