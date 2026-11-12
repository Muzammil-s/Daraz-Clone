# Marketplace UI — Responsive E-Commerce Storefront

> Upgraded from the original `Daraz-Clone` static CSS layout into a fully responsive, accessible, and interactive marketplace frontend built around the existing 24 product & campaign assets.

---

## Application Preview

![Marketplace UI Responsive Storefront](docs/screenshot.png)


## Key Improvements Over Original Codebase

| Area | Original Issue | Upgraded Solution |
| --- | --- | --- |
| **Responsive Layout** | Fixed pixel offsets (`margin-left: 160px`, `width: 1000px`) and overflowing product cards | Rebuilt using modern CSS Grid and Flexbox across desktop, tablet, and mobile viewports |
| **Broken References** | Missing `daraz-logo.png`, root-cluttered images, empty `<a>` buttons, broken README image link | Reorganized all 24 media assets into `assets/images/`, replaced missing logo with clean crisp typography, fixed links |
| **Interactivity** | Non-functional search input, cart icon, promo tags, and "Load More" button | Added category & flash-sale filters, instant search, sorting, quick-view modal, persistent cart drawer (`localStorage`), and `FLASH15` promo logic |
| **Testing** | Zero tests | Extracted pure logic into `src/marketplace.js` covered by `node --test` |

---

## Live Demo

🔗 [View Live on GitHub Pages](https://muzammil-s.github.io/Daraz-Clone/)

---

## Setup & Testing Locally

Serve the repository with any static HTTP server (required for ES modules):

```bash
npx serve .
```

Run automated tests:

```bash
node --test tests/marketplace.test.mjs
```

---

## Scope & Limitations

- Frontend UI & interactive cart showcase only; checkout displays a simulated order confirmation without a payment gateway or server database.

---

## Author

**Muzammil Shabbir**  
GitHub: [@Muzammil-s](https://github.com/Muzammil-s) · Email: muzammilw10@gmail.com
