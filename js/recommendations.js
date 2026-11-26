/* ==========================================================================
   GREEVO – Simulated AI Recommendation Engine (Frontend Demo Only)
   Includes Chart.js sustainability score visualization & loading feedback.
   ========================================================================== */

(function () {
  let scoreChartInstance = null;

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("aiRecommendForm");
    if (!form) return;

    const resultsGrid = document.getElementById("aiResultsGrid");
    const altGrid = document.getElementById("greenerAlternativesGrid");
    const scoreFallback = document.getElementById("aiScoreComparison");
    const summaryBanner = document.getElementById("aiMatchSummary");
    const loadingEl = document.getElementById("aiLoadingState");
    const submitBtn = document.getElementById("aiSubmitBtn");
    const chartCanvas = document.getElementById("aiScoreChart");

    const products = window.GreevoApp.getProducts();
    let lastTopPicks = [];

    function scoreProduct(product, prefs) {
      let score = 52;
      const reasons = [];

      if (prefs.category === "All" || product.category === prefs.category) {
        score += 22;
        if (prefs.category !== "All") reasons.push(`Matches ${prefs.category}`);
      } else {
        score -= 20;
      }

      if (product.price <= prefs.budget) {
        score += 18;
        reasons.push("Within budget");
      } else if (product.price <= prefs.budget * 1.2) {
        score += 4;
      } else {
        score -= 18;
      }

      if (prefs.ecoPriority === "ultra" && product.sustainabilityScore >= 90) {
        score += 16;
        reasons.push("90+ Eco Score");
      } else if (prefs.ecoPriority === "balanced" && product.sustainabilityScore >= 85) {
        score += 10;
        reasons.push("Strong Eco Balance");
      } else {
        score += Math.round((product.sustainabilityScore - 80) * 0.6);
      }

      const tagsText = `${product.material} ${(product.ecoTags || []).join(" ")}`.toLowerCase();
      if (prefs.goal === "low-carbon" && product.carbonValue <= 1.5) {
        score += 12;
        reasons.push("Ultra-low carbon");
      } else if (prefs.goal === "recycled" && (tagsText.includes("recycled") || tagsText.includes("upcycled") || tagsText.includes("rpet"))) {
        score += 14;
        reasons.push("Recycled / upcycled");
      } else if (prefs.goal === "plastic-free" && (tagsText.includes("plastic-free") || tagsText.includes("bamboo") || tagsText.includes("jute") || tagsText.includes("organic"))) {
        score += 12;
        reasons.push("Plastic-free fiber");
      } else if (prefs.goal === "budget-eco" && product.price <= 1200 && product.sustainabilityScore >= 88) {
        score += 14;
        reasons.push("High eco value ≤₹1,200");
      }

      const matchPct = Math.max(58, Math.min(98, score));
      return {
        product,
        matchPct,
        reason: reasons.slice(0, 2).join(" • ") || "High overall sustainability score"
      };
    }

    function renderChart(topPicks) {
      if (!chartCanvas || typeof window.Chart === "undefined") {
        if (chartCanvas && chartCanvas.parentElement) chartCanvas.parentElement.style.display = "none";
        return;
      }
      if (chartCanvas.parentElement) chartCanvas.parentElement.style.display = "block";

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const textColor = isDark ? "#EFF4EE" : "#242B27";
      const gridColor = isDark ? "rgba(232,240,229,0.12)" : "rgba(18,61,43,0.09)";

      const labels = topPicks.map(({ product }) =>
        product.name.length > 26 ? product.name.slice(0, 24) + "…" : product.name
      );
      const ecoScores = topPicks.map(({ product }) => product.sustainabilityScore);
      const matchScores = topPicks.map(({ matchPct }) => matchPct);

      if (scoreChartInstance) {
        scoreChartInstance.destroy();
      }

      scoreChartInstance = new window.Chart(chartCanvas, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: "Sustainability Score (Demo / 100)",
              data: ecoScores,
              backgroundColor: "#123D2B",
              borderRadius: 8
            },
            {
              label: "Preference Match (% Demo)",
              data: matchScores,
              backgroundColor: "#75A85A",
              borderRadius: 8
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: textColor, font: { family: "'Plus Jakarta Sans', sans-serif", size: 12 } }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              ticks: { color: textColor },
              grid: { color: gridColor }
            },
            x: {
              ticks: { color: textColor, font: { size: 11 } },
              grid: { display: false }
            }
          }
        }
      });
    }

    function runRecommendations() {
      const category = document.getElementById("aiCategorySelect").value;
      const budget = parseInt(document.getElementById("aiBudgetSelect").value, 10) || 2500;
      const ecoPriority = document.getElementById("aiEcoSelect").value;
      const goal = document.getElementById("aiGoalSelect").value;

      const prefs = { category, budget, ecoPriority, goal };
      const ranked = products
        .map((p) => scoreProduct(p, prefs))
        .sort((a, b) => b.matchPct - a.matchPct || b.product.sustainabilityScore - a.product.sustainabilityScore);

      const topPicks = ranked.slice(0, 4);
      lastTopPicks = topPicks;

      if (summaryBanner) {
        summaryBanner.innerHTML = `
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div>
              <span class="fw-bold text-greevo-primary"><i class="bi bi-stars me-1"></i>Demo Match Ready:</span>
              Top ${topPicks.length} simulated picks for <strong>${category}</strong> up to <strong>${window.GreevoApp.formatINR(budget)}</strong>.
            </div>
            <span class="badge bg-success-subtle text-success-emphasis border border-success-subtle rounded-pill">Simulated Rule-Based Demo</span>
          </div>
        `;
      }

      resultsGrid.innerHTML = topPicks
        .map(({ product, matchPct, reason }) =>
          window.GreevoApp.renderProductCard(product, "col-md-6", `${matchPct}% Demo Match • ${reason}`)
        )
        .join("");

      const alternatives = [
        {
          conventional: "Single-Use Plastic Carry Bags",
          conventionalScore: 18,
          pick: window.GreevoApp.getProductById("bg-02") || products[7],
          swapBenefit: "Replaces ~300 disposable bags per year (illustrative)"
        },
        {
          conventional: "Synthetic Plastic Kitchen Cling Film",
          conventionalScore: 22,
          pick: window.GreevoApp.getProductById("hk-02") || products[13],
          swapBenefit: "Compostable beeswax wraps reduce kitchen plastic waste"
        },
        {
          conventional: "Conventional Fast-Fashion Poly-Cotton Shirt",
          conventionalScore: 34,
          pick: window.GreevoApp.getProductById("cl-02") || products[1],
          swapBenefit: "Hemp & linen uses significantly less water (illustrative)"
        }
      ];

      if (altGrid) {
        altGrid.innerHTML = alternatives
          .map(
            (alt) => `
            <div class="col-md-4">
              <div class="greevo-card p-3 p-md-4 h-100 d-flex flex-column">
                <div class="small text-muted-greevo mb-2">Instead of: <span class="text-decoration-line-through">${alt.conventional}</span> (Demo Eco ~${alt.conventionalScore}/100)</div>
                <div class="d-flex gap-3 align-items-center my-2">
                  <img src="${alt.pick.image}" alt="${alt.pick.name}" onerror="greevoImgFallback(this, '${alt.pick.category}')" class="rounded-3" style="width:68px;height:68px;object-fit:cover;">
                  <div>
                    <span class="badge bg-success mb-1 rounded-pill">Greener Swap • ${alt.pick.sustainabilityScore}/100</span>
                    <a href="product-details.html?id=${alt.pick.id}" class="d-block fw-bold small">${alt.pick.name}</a>
                    <span class="small fw-bold text-greevo-primary">${window.GreevoApp.formatINR(alt.pick.price)}</span>
                  </div>
                </div>
                <p class="small text-muted-greevo mb-3 mt-1">${alt.swapBenefit}</p>
                <div class="mt-auto d-flex gap-2">
                  <button type="button" class="btn btn-sm btn-greevo flex-grow-1" data-add-cart="${alt.pick.id}">Choose Greener Swap</button>
                  <a href="compare.html?p1=${alt.pick.id}" class="btn btn-sm btn-greevo-outline">Compare</a>
                </div>
              </div>
            </div>
          `
          )
          .join("");
      }

      if (scoreFallback) {
        scoreFallback.innerHTML = topPicks
          .map(
            ({ product, matchPct }) => `
            <div class="mb-2">
              <div class="d-flex justify-content-between small fw-semibold mb-1">
                <span>${product.name}</span>
                <span>Eco ${product.sustainabilityScore}/100 • Match ${matchPct}% • ${product.carbonFootprint}</span>
              </div>
              <div class="eco-progress">
                <div class="eco-progress-bar" style="width: ${product.sustainabilityScore}%"></div>
              </div>
            </div>
          `
          )
          .join("");
      }

      renderChart(topPicks);
      window.GreevoApp.syncWishlistButtons();
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (loadingEl) loadingEl.classList.remove("d-none");
      resultsGrid.classList.add("opacity-50");
      if (submitBtn) submitBtn.disabled = true;

      setTimeout(() => {
        runRecommendations();
        if (loadingEl) loadingEl.classList.add("d-none");
        resultsGrid.classList.remove("opacity-50");
        if (submitBtn) submitBtn.disabled = false;
        window.GreevoApp.showToast("Updated demo AI recommendations based on your preferences.", "success");
      }, 240);
    });

    window.addEventListener("greevo:theme-changed", () => {
      if (lastTopPicks.length) renderChart(lastTopPicks);
    });

    runRecommendations();
  });
})();
