# GREEVO – AI-Powered Sustainable Shopping Website (Frontend Demo)

**Tagline:** *Shop Smart. Choose Green.*

GREEVO is a responsive, multi-page sustainable e-commerce frontend built exclusively with **HTML5, CSS3, Bootstrap 5, Bootstrap Icons, Google Fonts, and Vanilla JavaScript**.

> **Demo Disclaimer:** All AI recommendations, sustainability scores, carbon footprint estimates, user accounts, and order histories in this project are **illustrative frontend demonstration data**. No backend server, database, or machine learning model is used in this phase.

## Pages Included (12 HTML Pages)

1. `index.html` – Home page with hero search, categories, featured products, why choose GREEVO, how it works, sustainability highlights, testimonials, and newsletter.
2. `shop.html` – Full 18-product catalog with live search, category filter, price filter (₹), minimum sustainability score filter, and sorting.
3. `clothing.html` – Sustainable clothing showcase with subcategory pills and filters.
4. `bags.html` – Eco-friendly bags (Jute Bags, Reusable Shopping Bags, Sustainable Backpacks, Eco-Friendly Handbags).
5. `home-kitchen.html` – Sustainable home & kitchen products (Bamboo Products, Reusable Kitchen Items, Eco-Friendly Home Essentials, Sustainable Storage Products).
6. `product-details.html` – Dynamic product view via `?id=...` URL parameter, material details, illustrative CO₂e footprint, quantity selector, Cart/Wishlist actions, and related items.
7. `recommendations.html` – Interactive demo AI preference matcher, greener alternative swaps, and sustainability score comparison.
8. `compare.html` – Side-by-side comparison of 2–3 products with automated highlighting of the greener option.
9. `login.html` – Login / Register UI with form validation, show/hide password toggles, and forgot password demo modal.
10. `dashboard.html` – Demo shopper overview with summary cards, sample orders, wishlist summary, recently viewed items, and activity feed.
11. `profile.html` – Edit profile & shopping preferences persisted in `localStorage`.
12. `about.html` – Project overview, problem statement, objectives, sustainability mission, and demo contact form.

## Folder Structure

```text
GREEVO/
├── index.html
├── shop.html
├── clothing.html
├── bags.html
├── home-kitchen.html
├── product-details.html
├── recommendations.html
├── compare.html
├── login.html
├── dashboard.html
├── profile.html
├── about.html
├── css/
│   └── style.css
├── js/
│   ├── products.js
│   ├── script.js
│   ├── shop.js
│   └── recommendations.js
├── images/
└── README.md
```

## How to Run Using VS Code Live Server

1. Open the `greevo` folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if not already installed.
3. Right-click `index.html` in the Explorer sidebar and click **"Open with Live Server"** (or click **Go Live** in the bottom-right status bar).
4. Your browser will open `http://127.0.0.1:5500/index.html` with full navigation, `localStorage` persistence, cart/wishlist drawers, and light/dark mode support.
