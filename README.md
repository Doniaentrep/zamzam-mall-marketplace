# 🛍️ Zamzam Mall Marketplace — MVP

> Morocco's premier multi-vendor e-commerce marketplace for home improvement, artisanat, perfumes, and lifestyle products.

![Zamzam Mall](https://lh3.googleusercontent.com/gps-cs-s/APNQkAGnwbywkPIsw0r1f8fUoCdJMEvYWXyqlKEXt-8KTNZZaOPvsvvk0U03qdcJAps3oShO9CCnj5-AsL80aA1bHER5SPuYH89tQsnzrbyo6YPd8MrYfLytAIcnlYrSGBsU5xbFDSCZUw=s1360-w1360-h1020-rw)

---

## ✨ Overview

**Zamzam Mall Marketplace** is a full-featured MVP e-commerce platform built around the Zamzam Mall brand based in Marrakech, Morocco. It expands from a single-vendor retail model to a **multi-vendor ecosystem**, allowing third-party sellers to list and sell products across multiple categories.

This project was built following the official **Zamzam Mall Marketplace PRD v1.0** authored by Donia NOUAKCHI.

---

## 🚀 Live Demo

> Run locally with `npm run dev` → [http://localhost:5173](http://localhost:5173)

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| **Emerald Primary** | `#2D8A5E` | Buttons, active states, links |
| **Emerald Dark** | `#1E5C3F` | Hover states |
| **Gold Primary** | `#D4A843` | CTAs, prices, ratings |
| **Charcoal** | `#1A1A1A` | Primary text |
| **Pearl** | `#F3F4F6` | Page backgrounds |

**Fonts:** Inter (Latin/French) + Noto Sans Arabic

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS v3 |
| Routing | HTML5 History API (custom) |
| State | React Context (Cart) |
| Charts | Custom SVG (no library) |
| Database Schema | PostgreSQL (Supabase) |
| Icons | Google Material Symbols |

---

## 🗂️ Project Structure

```
zamzam-marketplace-mvp/
├── public/
│   └── logo-zamzam.svg
├── src/
│   ├── components/
│   │   └── TopNavBar.tsx        # Sticky navbar with search, cart, categories
│   ├── context/
│   │   └── CartContext.tsx      # Global cart state
│   ├── data/
│   │   └── products.ts          # 70+ product catalog with real images
│   ├── pages/
│   │   ├── Home.tsx             # Landing page with hero, categories, products
│   │   ├── ProductListing.tsx   # Category/search listing with filters
│   │   ├── ProductDetail.tsx    # Product detail with gallery & reviews
│   │   ├── CartPage.tsx         # Shopping cart
│   │   ├── Checkout.tsx         # Multi-step checkout (address → payment)
│   │   ├── VendorDashboard.tsx  # Artisan/vendor portal with charts
│   │   ├── Account.tsx          # User account
│   │   ├── Wishlist.tsx         # Saved products
│   │   └── Sell.tsx             # Vendor onboarding landing page
│   ├── App.tsx                  # Router (History API)
│   ├── main.tsx
│   └── index.css
├── supabase/
│   └── schema.sql               # Full PostgreSQL schema
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## 🛒 Features (MVP)

### 🏠 Buyer Side
- [x] Hero section with real Zamzam Mall store photo
- [x] Category grid (8 categories with real images)
- [x] Product listing with filters (price, category, rating)
- [x] Product detail page with image gallery, reviews, vendor info
- [x] Shopping cart with quantity management
- [x] Multi-step checkout (address → delivery → payment → confirmation)
- [x] Wishlist
- [x] User account page

### 🏪 Vendor Side
- [x] Vendor onboarding landing page ("Vendre sur Zamzam Mall")
- [x] Interactive Artisan Dashboard with sidebar navigation
- [x] Stats cards (Sales, Orders, Products, Rating)
- [x] Professional SVG sales chart with tooltips
- [x] Collections management view
- [x] Commissions & payouts view
- [x] Store preferences form
- [x] Campaigns management view

### 🧭 Navigation
- [x] HTML5 History API routing (URL updates, back/forward works)
- [x] Mobile hamburger drawer menu
- [x] Sticky navbar with scroll shadow
- [x] Category dropdown menu

---

## 📦 Product Catalog

| Category | Products |
|----------|---------|
| Parfum & Bakhour | Mabkhara, Lattafa, Oud sprays, Bakhour |
| Cuisine & Art de la Table | Services à thé, Tagines, Théières |
| Électroménager | Machines à café, Robots, Friteuses |
| Décoration & Maison | Lanternes, Tapis, Miroirs, Vases |
| Bijoux & Luxe | Bracelets argent, Colliers ambre, Bagues or |
| Hygiène & Entretien | Savon beldi, Kit hammam, Huile d'argan |
| Bricolage & Outils | Perceuses, Coffrets outils, Scies |

---

## 🗄️ Database Schema

Full PostgreSQL schema available in `/supabase/schema.sql` covering:

- `users` — Authentication & profiles
- `vendors` — Store profiles, documents, commission rates
- `products` + `product_variants` + `product_images`
- `orders` + `order_items`
- `commissions` + `payouts`
- `reviews`
- `carts` + `cart_items`
- `wishlists`
- `coupons`
- `notifications`
- `activity_logs`

---

## ⚡ Getting Started

```bash
# Clone the repository
git clone https://github.com/Doniaentrep/zamzam-mall-marketplace.git
cd zamzam-mall-marketplace

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🗺️ Roadmap

### Phase 2 — Growth (Months 4–6)
- [ ] Elasticsearch full-text search with autocomplete
- [ ] Full reviews & ratings system with moderation
- [ ] Coupon & promotions system
- [ ] PWA (offline support, installable)
- [ ] Email notifications (SendGrid)
- [ ] Vendor tier system (Starter / Pro / Premium)

### Phase 3 — Scale (Months 7–12)
- [ ] Native mobile apps (React Native)
- [ ] CMI + PayZone payment integration
- [ ] Multi-courier logistics (Amana, Aramex)
- [ ] Full Arabic RTL layout
- [ ] AI product recommendations
- [ ] Loyalty points system

---

## 💳 Payment Gateway (Planned)

| Gateway | Type | Fee |
|---------|------|-----|
| CMI (Centre Monétique Interbancaire) | Card payment | ~2.5% |
| PayZone | Alternative | ~2.0% |
| Cash on Delivery (CashPlus) | COD | 20 MAD flat |

---

## 🌍 Localization

- 🇫🇷 **French** — Default language (all UI)
- 🇲🇦 **Arabic** — RTL support planned (Phase 3)
- 💰 **Currency** — Moroccan Dirham (MAD / DH)
- 🕐 **Timezone** — Africa/Casablanca (UTC+1)

---

## 📋 PRD Reference

This MVP was built based on the **Zamzam Mall Marketplace Product Requirements Document v1.0**
- **Author:** Donia NOUAKCHI
- **Version:** 1.0 — May 2026
- **Target KPIs:** 25 active vendors, 5,000 listings, 1,000 orders/month, 500k MAD GMV within 6 months

---

## 📄 License

© 2026 Zamzam Mall Marrakech. All rights reserved.

---

<div align="center">
  <strong>Built with ❤️ for Morocco's e-commerce future</strong><br/>
  <em>Zamzam Mall — Marrakech 🇲🇦</em>
</div>
