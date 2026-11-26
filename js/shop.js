/* ==========================================================================
   GREEVO – Catalog Filter, Search & Sort Controller
   Shared by shop.html, clothing.html, bags.html, and home-kitchen.html
   ========================================================================== */

(function () {
  function initCatalogPage(config) {
    const {
      fixedCategory = "All",
      gridId = "catalogGrid",
      countId = "catalogResultCount",
      searchInputId = "catalogSearchInput",
      categorySelectId = "catalogCategoryFilter",
      subCategoryWrapId = "subCategoryPills",
      priceFilterId = "catalogPriceFilter",
      ecoFilterId = "catalogEcoFilter",
      sortSelectId = "catalogSortSelect",
      resetBtnId = "catalogResetBtn"
    } = config;

    const grid = document.getElementById(gridId);
    if (!grid) return;

    const allProducts = window.GreevoApp.getProducts();
    const state = {
      query: "",
      category: fixedCategory,
      subCategory: "All",
      priceRange: "all",
      minEco: 0,
      sort: "featured"
    };

    // Pre-fill query from URL (?q=...)
    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) {
      state.query = params.get("q").trim();
    }
    if (fixedCategory === "All" && params.get("category")) {
      state.category = params.get("category");
    }

    const searchEl = document.getElementById(searchInputId);
    const catEl = document.getElementById(categorySelectId);
    const subWrap = document.getElementById(subCategoryWrapId);
    const priceEl = document.getElementById(priceFilterId);
    const ecoEl = document.getElementById(ecoFilterId);
    const sortEl = document.getElementById(sortSelectId);
    const resetEl = document.getElementById(resetBtnId);
    const countEl = document.getElementById(countId);

    if (searchEl && state.query) searchEl.value = state.query;
    if (catEl && state.category) catEl.value = state.category;

    // Build subcategory pills if container exists
    function renderSubCategoryPills() {
      if (!subWrap) return;
      const base = fixedCategory === "All"
        ? allProducts
        : allProducts.filter((p) => p.category === fixedCategory);
      const subs = ["All", ...new Set(base.map((p) => p.subCategory).filter(Boolean))];
      subWrap.innerHTML = subs
        .map(
          (sub) => `
          <button type="button" class="filter-pill-btn ${state.subCategory === sub ? "active" : ""}" data-subcat="${sub}">
            ${sub}
          </button>`
        )
        .join("");

      subWrap.querySelectorAll("[data-subcat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.subCategory = btn.dataset.subcat;
          renderSubCategoryPills();
          renderProducts();
        });
      });
    }

    function matchesPrice(price, range) {
      switch (range) {
        case "under-600":
          return price < 600;
        case "600-1500":
          return price >= 600 && price <= 1500;
        case "1500-2500":
          return price > 1500 && price <= 2500;
        case "over-2500":
          return price > 2500;
        default:
          return true;
      }
    }

    function renderProducts() {
      let filtered = allProducts.filter((p) => {
        if (state.category !== "All" && p.category !== state.category) return false;
        if (state.subCategory !== "All" && p.subCategory !== state.subCategory) return false;
        if (!matchesPrice(p.price, state.priceRange)) return false;
        if (p.sustainabilityScore < state.minEco) return false;
        if (state.query) {
          const q = state.query.toLowerCase();
          const haystack = `${p.name} ${p.category} ${p.subCategory} ${p.material} ${p.description} ${(p.ecoTags || []).join(" ")}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });

      switch (state.sort) {
        case "price-asc":
          filtered.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          filtered.sort((a, b) => b.price - a.price);
          break;
        case "name-asc":
          filtered.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case "name-desc":
          filtered.sort((a, b) => b.name.localeCompare(a.name));
          break;
        case "eco-desc":
          filtered.sort((a, b) => b.sustainabilityScore - a.sustainabilityScore);
          break;
        default:
          break;
      }

      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} sustainable product${filtered.length === 1 ? "" : "s"}`;
      }

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="col-12">
            <div class="greevo-card p-5 text-center">
              <i class="bi bi-search fs-1 text-muted-greevo"></i>
              <h5 class="mt-3 fw-bold">No matching products found</h5>
              <p class="text-muted-greevo mb-3">Try clearing your search keyword or adjusting the price and eco filters.</p>
              <button type="button" class="btn btn-greevo" id="emptyResetFiltersBtn">Reset All Filters</button>
            </div>
          </div>
        `;
        const emptyBtn = document.getElementById("emptyResetFiltersBtn");
        if (emptyBtn) emptyBtn.addEventListener("click", resetFilters);
        return;
      }

      grid.innerHTML = filtered
        .map((p) => window.GreevoApp.renderProductCard(p, "col-sm-6 col-xl-4"))
        .join("");
      window.GreevoApp.syncWishlistButtons();
    }

    function resetFilters() {
      state.query = "";
      state.category = fixedCategory;
      state.subCategory = "All";
      state.priceRange = "all";
      state.minEco = 0;
      state.sort = "featured";

      if (searchEl) searchEl.value = "";
      if (catEl) catEl.value = fixedCategory;
      if (priceEl) priceEl.value = "all";
      if (ecoEl) ecoEl.value = "0";
      if (sortEl) sortEl.value = "featured";

      renderSubCategoryPills();
      renderProducts();
    }

    if (searchEl) {
      searchEl.addEventListener("input", () => {
        state.query = searchEl.value.trim();
        renderProducts();
      });
    }
    if (catEl) {
      catEl.addEventListener("change", () => {
        state.category = catEl.value;
        state.subCategory = "All";
        renderProducts();
      });
    }
    if (priceEl) {
      priceEl.addEventListener("change", () => {
        state.priceRange = priceEl.value;
        renderProducts();
      });
    }
    if (ecoEl) {
      ecoEl.addEventListener("change", () => {
        state.minEco = parseInt(ecoEl.value, 10) || 0;
        renderProducts();
      });
    }
    if (sortEl) {
      sortEl.addEventListener("change", () => {
        state.sort = sortEl.value;
        renderProducts();
      });
    }
    if (resetEl) {
      resetEl.addEventListener("click", resetFilters);
    }

    renderSubCategoryPills();
    renderProducts();
  }

  window.GreevoCatalog = { initCatalogPage };
})();
