import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, computeMarketplaceCart, discountPercent, filterProducts, formatRs } from '../src/marketplace.js';

test('catalog contains all 18 local marketplace assets', () => {
  assert.equal(PRODUCTS.length, 18);
  assert.ok(PRODUCTS.every((p) => p.image.startsWith('assets/images/box-image')));
});

test('filterProducts filters by category, flash deals, search, and sorting', () => {
  const electronics = filterProducts(PRODUCTS, { category: 'Electronics', sort: 'price-asc' });
  assert.ok(electronics.length >= 4);
  assert.ok(electronics[0].price <= electronics[1].price);

  const flash = filterProducts(PRODUCTS, { flashOnly: true });
  assert.ok(flash.every((p) => p.flash));

  const search = filterProducts(PRODUCTS, { q: 'Hoodie' });
  assert.equal(search.length, 2);
});

test('computeMarketplaceCart calculates subtotal, FLASH15 discount, and shipping threshold', () => {
  const below = computeMarketplaceCart({ 3: 2 }, PRODUCTS, 'FLASH15'); // 2 * 150 = 300
  assert.equal(below.subtotal, 300);
  assert.equal(below.discount, 45);
  assert.equal(below.shipping, 120);
  assert.equal(below.total, 375);

  const above = computeMarketplaceCart({ 5: 1 }, PRODUCTS, 'FLASH15'); // 2200 -> free ship
  assert.equal(above.shipping, 0);
  assert.equal(above.discount, 330);
  assert.equal(above.total, 1870);
  assert.equal(formatRs(above.total), 'Rs. 1,870');
  assert.ok(discountPercent(1072, 1490) > 20);
});
