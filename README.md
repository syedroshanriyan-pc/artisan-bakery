# Artisan Bakery — Interactive Patisserie Website

A responsive, editorial-style static website for an artisan bakery and patisserie, featuring a scroll-driven GSAP cake showcase, filterable menu, signature highlight, and direct WhatsApp enquiry flow.

![Artisan Bakery Preview](preview.png)

## Features

- **Scroll-Driven Cake Showcase**: Interactive 14-item collection powered by GSAP and ScrollTrigger with dynamic color themes, floating decor layers, and smooth transitions.
- **Touch & Keyboard Navigation**: Horizontal swipe and edge-tap support on mobile (with a session-remembered swipe hint), plus Left/Right arrow keyboard navigation and prev/next controls on desktop.
- **Filterable Collection Index**: Browse all 14 cakes by category (`All`, `Chocolate`, `Vanilla`, `Signature`) with accessible `aria-pressed` states and one-click jump-to-cake actions.
- **Signature Showcase & Add-ons**: Dedicated section for the signature *Chocolate Bar Cheesecake* and selectable add-ons (`Nutella`, `Red Velvet`, `Belgian Chocolate`, `Lotus Biscoff`) that pre-fill the enquiry form.
- **Direct WhatsApp Enquiry Flow**: Context-aware WhatsApp enquiry links per cake and a structured enquiry form that opens WhatsApp with pre-filled details (no checkout or payment processing).
- **Accessibility & Performance**:
  - Keyboard focus trapping and focus restoration in modals
  - `prefers-reduced-motion` support
  - Self-hosted `Playfair Display` and `DM Sans` web fonts
  - Eager loading for the first two cake images and lazy loading for the rest

## Project Structure

```text
.
├── index.html          # Main landing page, menu sections, forms, and modals
├── preview.png         # Project preview image
├── README.md
└── assets/
    ├── css/
    │   ├── fonts.css   # @font-face declarations for self-hosted fonts
    │   └── styles.css  # Layout, theme, responsive breakpoints, and animations
    ├── fonts/          # Playfair Display & DM Sans (.woff2)
    ├── img/            # Product photography, SVG illustrations, and icons
    └── js/
        └── main.js     # Cake catalog data, GSAP ScrollTrigger scene, modals, and form logic
```

## Customization

Before deploying for your bakery, update the placeholder business details:

1. **WhatsApp / Phone Number**:
   - Update `const WHATSAPP = '910000000000';` in `assets/js/main.js`.
   - Update the `tel:` and `wa.me/` links and JSON-LD `telephone` in `index.html`.
2. **Branding, Socials & Address**:
   - Update the bakery name, Instagram/Facebook links, street address, and JSON-LD `LocalBusiness` metadata in `index.html`.
3. **Menu & Pricing**:
   - Edit the `cakes` array in `assets/js/main.js` to customize cake names, collections, prices, images, and color themes.

## Getting Started

Because this is a static site (with GSAP and Remix Icon loaded via CDN), you can run it with any local static server:

```bash
# Using Python
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then open `http://localhost:8080` in your browser.
