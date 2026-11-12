import { PRODUCTS, computeMarketplaceCart, discountPercent, filterProducts, formatRs } from './marketplace.js';

const SLIDES = [
  'assets/images/Hero-image1.webp',
  'assets/images/Hero-image2.webp',
  'assets/images/Hero-image3.webp',
  'assets/images/Hero-image4.webp'
];

const state = {
  slideIdx: 0,
  category: 'all',
  q: '',
  flashOnly: false,
  sort: 'featured',
  showAll: false,
  promoCode: localStorage.getItem('mk_promo') || '',
  cart: JSON.parse(localStorage.getItem('mk_cart') || '{}')
};

function saveCart() {
  localStorage.setItem('mk_cart', JSON.stringify(state.cart));
  localStorage.setItem('mk_promo', state.promoCode);
}

function el(tag, className, text) {
  const n = document.createElement(tag);
  if (className) n.className = className;
  if (text !== undefined) n.textContent = String(text);
  return n;
}

function renderCarousel() {
  const img = document.getElementById('carousel-img');
  img.src = SLIDES[state.slideIdx];
  const dots = document.getElementById('carousel-dots');
  dots.innerHTML = '';
  SLIDES.forEach((_, idx) => {
    const d = el('button', `dot ${idx === state.slideIdx ? 'active' : ''}`);
    d.type = 'button';
    d.setAttribute('aria-label', `Slide ${idx + 1}`);
    d.addEventListener('click', () => {
      state.slideIdx = idx;
      renderCarousel();
    });
    dots.appendChild(d);
  });
}

function renderCatalog() {
  const filtered = filterProducts(PRODUCTS, state);
  const visible = state.showAll || state.q || state.category !== 'all' || state.flashOnly ? filtered : filtered.slice(0, 12);

  document.getElementById('result-count').textContent = `Showing ${visible.length} of ${filtered.length} products`;
  const loadBtn = document.getElementById('btn-load-toggle');
  loadBtn.hidden = filtered.length <= 12 || Boolean(state.q || state.category !== 'all' || state.flashOnly);
  loadBtn.textContent = state.showAll ? 'Show Compact View (12)' : `Show All ${filtered.length} Products`;

  const grid = document.getElementById('product-grid');
  grid.innerHTML = '';

  if (!visible.length) {
    const empty = el('div', 'card', '');
    empty.style.padding = '24px';
    empty.append(el('strong', '', 'No matching items found'), el('p', 'muted', 'Try clearing your search or choosing All Products.'));
    grid.appendChild(empty);
    return;
  }

  for (const p of visible) {
    const card = el('article', 'card');
    const media = el('div', 'card-media');
    media.addEventListener('click', () => openQuickView(p));
    const img = document.createElement('img');
    img.src = p.image;
    img.alt = p.title;
    img.loading = 'lazy';
    media.appendChild(img);

    const pct = discountPercent(p.price, p.oldPrice);
    if (pct > 0) media.appendChild(el('span', 'discount-pill', `-${pct}%`));

    const body = el('div', 'card-body');
    body.appendChild(el('span', 'card-cat', p.category));
    const title = el('h3', 'card-title', p.title);
    title.addEventListener('click', () => openQuickView(p));
    body.appendChild(title);

    const rating = el('div', 'rating-row', `★ ${p.rating}`);
    rating.appendChild(el('span', '', `(${p.reviews}) • ${p.badge}`));
    body.appendChild(rating);

    const prices = el('div', 'price-row');
    prices.appendChild(el('span', 'price-now', formatRs(p.price)));
    if (p.oldPrice) prices.appendChild(el('span', 'price-old', formatRs(p.oldPrice)));
    body.appendChild(prices);

    const addBtn = el('button', 'btn btn-accent full-width', 'Add to Cart');
    addBtn.type = 'button';
    addBtn.addEventListener('click', () => addToCart(p.id));
    body.appendChild(addBtn);

    card.append(media, body);
    grid.appendChild(card);
  }
}

function addToCart(productId) {
  state.cart[productId] = (state.cart[productId] || 0) + 1;
  saveCart();
  renderCart();
  document.getElementById('cart-drawer').hidden = false;
}

function updateQty(productId, delta) {
  const next = (state.cart[productId] || 0) + delta;
  if (next <= 0) delete state.cart[productId];
  else state.cart[productId] = next;
  saveCart();
  renderCart();
}

function renderCart() {
  const summary = computeMarketplaceCart(state.cart, PRODUCTS, state.promoCode);
  document.getElementById('cart-badge').textContent = summary.itemCount;
  document.getElementById('sum-sub').textContent = formatRs(summary.subtotal);
  document.getElementById('sum-disc').textContent = `-${formatRs(summary.discount)}`;
  document.getElementById('sum-ship').textContent = summary.shipping === 0 && summary.itemCount > 0 ? 'FREE' : formatRs(summary.shipping);
  document.getElementById('sum-total').textContent = formatRs(summary.total);

  const itemsEl = document.getElementById('cart-items');
  itemsEl.innerHTML = '';
  const entries = Object.entries(state.cart);
  if (!entries.length) {
    itemsEl.appendChild(el('p', 'muted', 'Your cart is empty. Add products from the catalog to test checkout & promo codes.'));
    return;
  }

  for (const [idStr, qty] of entries) {
    const p = PRODUCTS.find((item) => item.id === Number(idStr));
    if (!p) continue;
    const row = el('div', 'cart-item');
    const img = document.createElement('img');
    img.src = p.image;
    img.alt = p.title;
    const info = el('div');
    info.append(el('strong', '', p.title), el('div', 'muted', formatRs(p.price * qty)));

    const ctrl = el('div', 'qty-box');
    const minus = el('button', '', '-');
    minus.type = 'button';
    minus.addEventListener('click', () => updateQty(p.id, -1));
    const count = el('span', '', String(qty));
    const plus = el('button', '', '+');
    plus.type = 'button';
    plus.addEventListener('click', () => updateQty(p.id, 1));
    ctrl.append(minus, count, plus);

    row.append(img, info, ctrl);
    itemsEl.appendChild(row);
  }
}

function openQuickView(p) {
  const body = document.getElementById('quick-modal-body');
  body.innerHTML = '';
  const img = document.createElement('img');
  img.src = p.image;
  img.alt = p.title;

  const copy = el('div');
  copy.append(
    el('span', 'tag-pill', p.category),
    el('h2', '', p.title),
    el('p', 'rating-row', `★ ${p.rating} (${p.reviews} buyer reviews)`),
    el('p', 'price-now', formatRs(p.price)),
    el('p', 'muted', p.oldPrice ? `List price ${formatRs(p.oldPrice)} • Save ${discountPercent(p.price, p.oldPrice)}%` : 'Everyday value')
  );
  const btn = el('button', 'btn btn-accent', 'Add to Cart');
  btn.type = 'button';
  btn.addEventListener('click', () => {
    document.getElementById('quick-modal').hidden = true;
    addToCart(p.id);
  });
  copy.appendChild(btn);

  body.append(img, copy);
  document.getElementById('quick-modal').hidden = false;
}

function startCountdown() {
  let secs = 4 * 3600 + 19 * 60 + 45;
  const node = document.getElementById('countdown');
  setInterval(() => {
    secs = secs > 0 ? secs - 1 : 4 * 3600;
    const h = String(Math.floor(secs / 3600)).padStart(2, '0');
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    node.textContent = `${h}:${m}:${s}`;
  }, 1000);
}

function bindEvents() {
  document.getElementById('carousel-prev').addEventListener('click', () => {
    state.slideIdx = (state.slideIdx - 1 + SLIDES.length) % SLIDES.length;
    renderCarousel();
  });
  document.getElementById('carousel-next').addEventListener('click', () => {
    state.slideIdx = (state.slideIdx + 1) % SLIDES.length;
    renderCarousel();
  });

  document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.category = btn.dataset.cat;
      renderCatalog();
    });
  });

  document.getElementById('search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.q = document.getElementById('search-input').value.trim();
    renderCatalog();
  });
  document.getElementById('search-input').addEventListener('input', (e) => {
    state.q = e.target.value.trim();
    renderCatalog();
  });

  document.getElementById('sort-select').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  document.getElementById('btn-flash-only').addEventListener('click', () => {
    state.flashOnly = !state.flashOnly;
    document.getElementById('catalog-heading').textContent = state.flashOnly ? 'Flash Sale Highlights' : 'Just For You';
    renderCatalog();
  });

  document.getElementById('btn-reset-filters').addEventListener('click', () => {
    state.category = 'all';
    state.q = '';
    state.flashOnly = false;
    state.sort = 'featured';
    state.showAll = true;
    document.getElementById('search-input').value = '';
    document.getElementById('sort-select').value = 'featured';
    document.querySelectorAll('.cat-btn').forEach((b) => b.classList.toggle('active', b.dataset.cat === 'all'));
    renderCatalog();
  });

  document.getElementById('btn-load-toggle').addEventListener('click', () => {
    state.showAll = !state.showAll;
    renderCatalog();
  });

  document.getElementById('btn-open-cart').addEventListener('click', () => {
    document.getElementById('cart-drawer').hidden = false;
  });
  document.getElementById('close-cart').addEventListener('click', () => {
    document.getElementById('cart-drawer').hidden = true;
  });
  document.getElementById('close-quick-modal').addEventListener('click', () => {
    document.getElementById('quick-modal').hidden = true;
  });

  document.getElementById('btn-promo').addEventListener('click', () => {
    state.promoCode = document.getElementById('promo-input').value.trim().toUpperCase();
    saveCart();
    renderCart();
  });

  document.getElementById('btn-apply-banner-promo').addEventListener('click', () => {
    state.promoCode = 'FLASH15';
    document.getElementById('promo-input').value = 'FLASH15';
    saveCart();
    renderCart();
    document.getElementById('cart-drawer').hidden = false;
  });

  document.getElementById('btn-checkout').addEventListener('click', () => {
    const sum = computeMarketplaceCart(state.cart, PRODUCTS, state.promoCode);
    const msg = document.getElementById('checkout-msg');
    if (sum.itemCount === 0) {
      msg.textContent = 'Add items to your cart first.';
      return;
    }
    msg.textContent = `Demo Order Confirmed (${sum.itemCount} items, ${formatRs(sum.total)}). Cart cleared!`;
    state.cart = {};
    state.promoCode = '';
    saveCart();
    renderCart();
  });
}

renderCarousel();
renderCatalog();
renderCart();
bindEvents();
startCountdown();
