export const PRODUCTS = [
  { id: 1, title: 'P9 Wireless Bluetooth Over-Ear Headphones', category: 'Electronics', price: 1072, oldPrice: 1490, rating: 4.7, reviews: 312, flash: true, image: 'assets/images/box-image1.webp', badge: 'Flash Deal' },
  { id: 2, title: 'Zoomable Metal COB Tactical Flashlight Torch', category: 'Home & Living', price: 550, oldPrice: 750, rating: 4.6, reviews: 184, flash: true, image: 'assets/images/box-image2.webp', badge: 'Best Value' },
  { id: 3, title: 'Customised Engraved Name Bracelet', category: 'Accessories', price: 150, oldPrice: 250, rating: 4.5, reviews: 420, flash: false, image: 'assets/images/box-image3.webp', badge: 'Trending' },
  { id: 4, title: 'Retro Mobile Action Edition Game Pack', category: 'Electronics', price: 1550, oldPrice: 1800, rating: 4.4, reviews: 95, flash: false, image: 'assets/images/box-image4.webp', badge: 'Digital' },
  { id: 5, title: 'Portable Rechargeable USB Desk Cooling Fan', category: 'Electronics', price: 2200, oldPrice: 2650, rating: 4.8, reviews: 230, flash: true, image: 'assets/images/box-image5.webp', badge: 'Summer Pick' },
  { id: 6, title: 'Refurbished Classic Dual-Camera Smartphone (10/10)', category: 'Electronics', price: 5950, oldPrice: 6800, rating: 4.6, reviews: 78, flash: false, image: 'assets/images/box-image6.webp', badge: 'Verified' },
  { id: 7, title: 'AUA & Co Graphic Fleece Pullover Hoodie (Women)', category: 'Fashion', price: 3250, oldPrice: 3890, rating: 4.9, reviews: 164, flash: true, image: 'assets/images/box-image7.webp', badge: 'Top Rated' },
  { id: 8, title: 'Athleisure Two-Piece Tracksuit — New Arrival', category: 'Fashion', price: 750, oldPrice: 1100, rating: 4.4, reviews: 289, flash: true, image: 'assets/images/box-image8.webp', badge: 'Hot Sale' },
  { id: 9, title: 'AUA & Co Streetwear Printed Hoodie (Men)', category: 'Fashion', price: 439, oldPrice: 699, rating: 4.5, reviews: 510, flash: false, image: 'assets/images/box-image9.webp', badge: 'Budget Pick' },
  { id: 10, title: 'Silicone Gel Heel Cushion Socks (Pair)', category: 'Health & Fitness', price: 871, oldPrice: 1050, rating: 4.7, reviews: 142, flash: false, image: 'assets/images/box-image10.webp', badge: 'Care' },
  { id: 11, title: '6-Piece Stainless Steel Ear Care Kit with Case', category: 'Health & Fitness', price: 654, oldPrice: 820, rating: 4.6, reviews: 215, flash: false, image: 'assets/images/box-image11.webp', badge: 'Essential' },
  { id: 12, title: 'Histro Adjustable Counter Hand Gripper (5–60kg)', category: 'Health & Fitness', price: 674, oldPrice: 900, rating: 4.8, reviews: 390, flash: true, image: 'assets/images/box-image12.webp', badge: 'Bestseller' },
  { id: 13, title: 'Petrella Motorized Bubble Machine Toy Blaster', category: 'Accessories', price: 523, oldPrice: 700, rating: 4.7, reviews: 173, flash: false, image: 'assets/images/box-image13.webp', badge: 'Kids Gift' },
  { id: 14, title: 'Heavy-Duty Campus & Travel Backpack (Water-Resistant)', category: 'Accessories', price: 1215, oldPrice: 1600, rating: 4.8, reviews: 268, flash: true, image: 'assets/images/box-image14.webp', badge: 'Student Fav' },
  { id: 15, title: 'Pocket Rechargeable Mini Handheld Fan', category: 'Electronics', price: 1817, oldPrice: 2150, rating: 4.6, reviews: 132, flash: false, image: 'assets/images/box-image15.webp', badge: 'Compact' },
  { id: 16, title: 'Artisan Chocolate Infused Tea Pack (200g x 5)', category: 'Home & Living', price: 1345, oldPrice: 1550, rating: 4.5, reviews: 88, flash: false, image: 'assets/images/box-image16.webp', badge: 'Gourmet' },
  { id: 17, title: 'Floral Tempered Glass Back Cover Case', category: 'Accessories', price: 1420, oldPrice: 1700, rating: 4.7, reviews: 119, flash: false, image: 'assets/images/box-image17.webp', badge: 'Shockproof' },
  { id: 18, title: 'Acrylic Savings Vault & Coin Organizer Box', category: 'Home & Living', price: 1599, oldPrice: 1999, rating: 4.9, reviews: 344, flash: true, image: 'assets/images/box-image18.webp', badge: 'Popular' }
];

export function formatRs(amount) {
  return 'Rs. ' + Math.round(Number(amount) || 0).toLocaleString('en-PK');
}

export function discountPercent(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function filterProducts(products, { category = 'all', q = '', flashOnly = false, sort = 'featured' } = {}) {
  const needle = String(q || '').trim().toLowerCase();
  const list = products.filter((p) => {
    const matchCat = category === 'all' || p.category === category;
    const matchFlash = !flashOnly || p.flash;
    const matchQ = !needle || p.title.toLowerCase().includes(needle) || p.category.toLowerCase().includes(needle);
    return matchCat && matchFlash && matchQ;
  });

  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  return list;
}

export function computeMarketplaceCart(cartMap, products, promoCode = '') {
  let subtotal = 0;
  let itemCount = 0;
  for (const [idStr, qty] of Object.entries(cartMap || {})) {
    const prod = products.find((p) => p.id === Number(idStr));
    if (prod && qty > 0) {
      subtotal += prod.price * qty;
      itemCount += qty;
    }
  }
  const discount = promoCode.trim().toUpperCase() === 'FLASH15' ? Math.round(subtotal * 0.15) : 0;
  const shipping = itemCount === 0 || subtotal >= 2000 ? 0 : 120;
  const total = Math.max(0, subtotal - discount + shipping);
  return { subtotal, discount, shipping, total, itemCount };
}
