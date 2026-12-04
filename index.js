const CART_STORAGE_KEY = 'fuego_bag_v1';
const ORDERS_STORAGE_KEY = 'fuego_orders_v1';
const FREE_SHIPPING_THRESHOLD_PHP = 3500;
const STANDARD_SHIPPING_FEE_PHP = 150;

const PRODUCTS = [
  {
    id: 'no-love-lost-tee',
    sku: 'FGO-TEE-01',
    name: "Ain't No Love Lost Heavy Tee",
    category: 'Tees',
    drop: 'For The Love Of Underground',
    pricePhp: 599,
    image: '/assets/aistudio/image_13abf587.png',
    description:
      'Oversized boxy black tee featuring bold condensed chest typography ("AIN\'T NO LOVE LOST JUST MONEY MADE AND BRIDGES BURNED") and custom FUEGO neck label.',
    fabricSpec: '240 GSM Combed Cotton Jersey',
    fitNote: 'Boxy streetwear cut · Dropped shoulders',
    colorways: [{ name: 'Jet Black', hex: '#141414' }],
    sizes: [
      { size: 'S', stock: 12 },
      { size: 'M', stock: 18 },
      { size: 'L', stock: 15 },
      { size: 'XL', stock: 9 },
      { size: 'XXL', stock: 5 },
    ],
  },
  {
    id: 'fuego-royal-camp-shirt',
    sku: 'FGO-SHRT-02',
    name: 'Fuego Script Boxy Camp Shirt',
    category: 'Shirts & Jerseys',
    drop: 'Horizon 26',
    pricePhp: 599,
    image: '/assets/aistudio/image_4d4633e8.png',
    description:
      'Cropped boxy button-up camp collar shirt in royal cobalt blue with clean chest FUEGO branding and oversized white script Fuego back print.',
    fabricSpec: '210 GSM Twill Cotton Blend',
    fitNote: 'Cropped boxy fit · Pearlized button placket',
    colorways: [{ name: 'Cobalt Blue', hex: '#0808C8' }],
    sizes: [
      { size: 'S', stock: 8 },
      { size: 'M', stock: 14 },
      { size: 'L', stock: 12 },
      { size: 'XL', stock: 7 },
      { size: 'XXL', stock: 4 },
    ],
  },
  {
    id: 'faith-denim-jorts',
    sku: 'FGO-JRT-03',
    name: 'In The Darkness Faith Washed Jorts',
    category: 'Bottoms',
    drop: 'For The Love Of Underground',
    pricePhp: 1300,
    image: '/assets/aistudio/image_cca8707b.png',
    description:
      'Wide-leg washed black denim jorts featuring detailed Guadalupe & "In the Darkness Faith Shines bright" leg graphics, D-ring waist hardware, and woven Fuego back waistband patch.',
    fabricSpec: '13.5 oz Enzyme-Washed Black Denim',
    fitNote: 'Baggy below-knee jorts cut',
    colorways: [{ name: 'Washed Black', hex: '#242426' }],
    sizes: [
      { size: '28', stock: 6 },
      { size: '30', stock: 11 },
      { size: '32', stock: 14 },
      { size: '34', stock: 8 },
      { size: '36', stock: 4 },
    ],
  },
  {
    id: 'underground-flame-jersey',
    sku: 'FGO-JRS-04',
    name: 'Fuego Flame Mesh Football Jersey',
    category: 'Shirts & Jerseys',
    drop: 'For The Love Of Underground',
    pricePhp: 599,
    image: '/assets/aistudio/image_4d2bb620.png',
    description:
      'Breathable V-neck athletic mesh jersey with charcoal shoulder panels, white flame sleeve graphics, distressed gothic FUEGO chest crest, and "FOR THE LOVE OF UNDERGROUND" back hit.',
    fabricSpec: 'Heavyweight Open-Hole Athletic Mesh',
    fitNote: 'Oversized jersey block · Woven hem jock tag',
    colorways: [{ name: 'Black / Charcoal', hex: '#1B1B1D' }],
    sizes: [
      { size: 'S', stock: 10 },
      { size: 'M', stock: 15 },
      { size: 'L', stock: 16 },
      { size: 'XL', stock: 10 },
      { size: 'XXL', stock: 6 },
    ],
  },
  {
    id: 'underground-baby-tee',
    sku: 'FGO-CRP-05',
    name: 'Underground Ski-Mask Baby Tee',
    category: 'Tees',
    drop: 'For The Love Of Underground',
    pricePhp: 599,
    image: '/assets/aistudio/image_01e2bd1a.png',
    description:
      'Fitted cropped black baby tee centered with the framed FUEGO ski-mask "For The Love Of Underground" chest graphic and printed interior neck size tag.',
    fabricSpec: '220 GSM Stretch Cotton Jersey',
    fitNote: 'Fitted cropped silhouette',
    colorways: [{ name: 'Jet Black', hex: '#141414' }],
    sizes: [
      { size: 'S', stock: 14 },
      { size: 'M', stock: 16 },
      { size: 'L', stock: 10 },
      { size: 'XL', stock: 5 },
    ],
  },
  {
    id: 'spiked-gothic-tank',
    sku: 'FGO-TNK-06',
    name: 'Fuego Spiked Gothic Crop Tank',
    category: 'Tees',
    drop: 'For The Love Of Underground',
    pricePhp: 599,
    image: '/assets/aistudio/image_e22cad3b.png',
    description:
      'Clean white ribbed racerback crop tank featuring sharp spiked gothic FUEGO chest print and "FOR THE LOVE OF UNDERGROUND" upper-back stamp.',
    fabricSpec: '230 GSM Ribbed Cotton Spandex',
    fitNote: 'Contoured racerback crop fit',
    colorways: [{ name: 'Optic White', hex: '#F7F7F7' }],
    sizes: [
      { size: 'S', stock: 12 },
      { size: 'M', stock: 14 },
      { size: 'L', stock: 9 },
      { size: 'XL', stock: 4 },
    ],
  },
  {
    id: 'fly-solo-tee',
    sku: 'FGO-TEE-07',
    name: 'Fly Solo Wings Heavy Tee',
    category: 'Tees',
    drop: 'For The Love Of Underground',
    pricePhp: 599,
    image: '/assets/aistudio/image_ba05d273.png',
    description:
      'Oversized boxy white cotton tee featuring an original chest character illustration and bold gothic back print ("THOSE WHO FLY SOLO WILL ALWAYS HAVE THE STRONGEST WINGS") with FUEGO hand-style signature.',
    fabricSpec: '240 GSM Combed Cotton Jersey',
    fitNote: 'Boxy streetwear cut · Dropped shoulders',
    colorways: [{ name: 'Optic White', hex: '#F7F7F7' }],
    sizes: [
      { size: 'S', stock: 10 },
      { size: 'M', stock: 15 },
      { size: 'L', stock: 14 },
      { size: 'XL', stock: 8 },
      { size: 'XXL', stock: 4 },
    ],
  },
];

const EVENT_PHOTOS = [
  {
    src: '/assets/aistudio/image_3009a149.png',
    alt: 'Fuego — For The Love Of Underground live performance wearing FUEGO tee',
  },
  {
    src: '/assets/aistudio/image_c0195110.png',
    alt: 'Fuego — For The Love Of Underground stage showcase and jorts styling',
  },
  {
    src: '/assets/aistudio/image_52067984.png',
    alt: 'Fuego — For The Love Of Underground crowd and live cipher',
  },
];

const TOPS_SIZE_CHART = [
  { size: 'S', chestIn: 21.0, lengthIn: 27.5, shoulderIn: 19.5 },
  { size: 'M', chestIn: 22.0, lengthIn: 28.5, shoulderIn: 20.5 },
  { size: 'L', chestIn: 23.5, lengthIn: 29.5, shoulderIn: 21.5 },
  { size: 'XL', chestIn: 25.0, lengthIn: 30.5, shoulderIn: 22.5 },
  { size: 'XXL', chestIn: 26.5, lengthIn: 31.5, shoulderIn: 23.5 },
];

const SEEDED_ORDERS = {
  'FGO-1042': {
    orderNumber: 'FGO-1042',
    createdAt: '2026-12-01T14:20:00.000Z',
    customerName: 'Marco Santos',
    phone: '+63 917 555 0142',
    address: '42 Maginhawa St., Teachers Village',
    city: 'Quezon City, Metro Manila',
    postalCode: '1101',
    paymentMethod: 'cod',
    items: [
      {
        productId: 'faith-denim-jorts',
        sku: 'FGO-JRT-03',
        name: 'In The Darkness Faith Washed Jorts',
        category: 'Bottoms',
        pricePhp: 1300,
        image: '/assets/aistudio/image_cca8707b.png',
        size: '32',
        colorway: 'Washed Black',
        quantity: 1,
      },
      {
        productId: 'no-love-lost-tee',
        sku: 'FGO-TEE-01',
        name: "Ain't No Love Lost Heavy Tee",
        category: 'Tees',
        pricePhp: 599,
        image: '/assets/aistudio/image_13abf587.png',
        size: 'L',
        colorway: 'Jet Black',
        quantity: 1,
      },
    ],
    subtotalPhp: 1899,
    shippingPhp: 150,
    totalPhp: 2049,
    status: 'Packing in Quezon City',
  },
};

function loadCart() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage quota errors
  }
}

function loadOrders() {
  try {
    const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
    return saved ? { ...SEEDED_ORDERS, ...JSON.parse(saved) } : { ...SEEDED_ORDERS };
  } catch {
    return { ...SEEDED_ORDERS };
  }
}

function saveOrders(orders) {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage quota errors
  }
}

function formatPhp(amount) {
  return `₱${amount.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const state = {
  cart: loadCart(),
  orders: loadOrders(),
  activePage: 'home',
  selectedProductId: null,
  searchQuery: '',
  categoryFilter: 'All',
  dropFilter: 'All Drops',
  sortBy: 'featured',
  lookbookIndex: 0,
  lookbookDirection: 0,
  sizeChartUnit: 'in',
  trackingQuery: 'FGO-1042',
  cartOpen: false,
  drawerStep: 'bag',
  paymentMethod: 'cod',
  confirmedOrder: null,
  toastTimer: null,
};

// DOM References
const el = {
  announcementBar: document.getElementById('announcement-bar'),
  dismissAnnouncement: document.getElementById('dismiss-announcement'),
  mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
  mobileNav: document.getElementById('mobile-nav'),
  openCartBtn: document.getElementById('open-cart-btn'),
  cartCountLabel: document.getElementById('cart-count-label'),
  viewHome: document.getElementById('view-home'),
  viewProduct: document.getElementById('view-product'),
  viewSizeChart: document.getElementById('view-size-chart'),
  viewTrack: document.getElementById('view-track'),
  searchInput: document.getElementById('search-input'),
  clearSearchBtn: document.getElementById('clear-search-btn'),
  categoryFilter: document.getElementById('category-filter'),
  dropFilter: document.getElementById('drop-filter'),
  sortSelect: document.getElementById('sort-select'),
  productCount: document.getElementById('product-count'),
  productGrid: document.getElementById('product-grid'),
  emptyGridState: document.getElementById('empty-grid-state'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  lookbookImg: document.getElementById('lookbook-img'),
  lookbookPrevArrow: document.getElementById('lookbook-prev-arrow'),
  lookbookNextArrow: document.getElementById('lookbook-next-arrow'),
  lookbookBackBtn: document.getElementById('lookbook-back-btn'),
  lookbookNextBtn: document.getElementById('lookbook-next-btn'),
  lookbookDots: document.getElementById('lookbook-dots'),
  lookbookFeatured: document.getElementById('lookbook-featured'),
  newsletterForm: document.getElementById('newsletter-form'),
  newsletterEmail: document.getElementById('newsletter-email'),
  newsletterThanks: document.getElementById('newsletter-thanks'),
  cartDrawer: document.getElementById('cart-drawer'),
  cartPanel: document.getElementById('cart-panel'),
  toast: document.getElementById('toast'),
  toastMessage: document.getElementById('toast-message'),
  toastViewCart: document.getElementById('toast-view-cart'),
};

function updateCartBadge() {
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  if (el.cartCountLabel) {
    el.cartCountLabel.textContent = `Cart (${count})`;
  }
}

function showToast(message) {
  if (!el.toast || !el.toastMessage) return;
  el.toastMessage.textContent = message;
  el.toast.classList.remove('hidden');
  if (state.toastTimer) {
    window.clearTimeout(state.toastTimer);
  }
  state.toastTimer = window.setTimeout(() => {
    el.toast.classList.add('hidden');
  }, 2400);
}

function getFilteredProducts() {
  const query = state.searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((product) => {
    const matchesCategory =
      state.categoryFilter === 'All' || product.category === state.categoryFilter;
    const matchesDrop =
      state.dropFilter === 'All Drops' || product.drop === state.dropFilter;
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.sku.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.drop.toLowerCase().includes(query);

    return matchesCategory && matchesDrop && matchesQuery;
  });

  if (state.sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => a.pricePhp - b.pricePhp);
  }
  if (state.sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => b.pricePhp - a.pricePhp);
  }
  return filtered;
}

function renderProductGrid() {
  const products = getFilteredProducts();
  if (el.productCount) {
    el.productCount.textContent = `${products.length} ${
      products.length === 1 ? 'product' : 'products'
    }`;
  }

  if (el.clearSearchBtn) {
    el.clearSearchBtn.classList.toggle('hidden', state.searchQuery.length === 0);
  }

  if (!el.productGrid || !el.emptyGridState) return;

  if (products.length === 0) {
    el.productGrid.innerHTML = '';
    el.emptyGridState.classList.remove('hidden');
    return;
  }

  el.emptyGridState.classList.add('hidden');
  el.productGrid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card">
        <button type="button" class="product-card-btn" data-product-id="${escapeHtml(product.id)}">
          <div class="product-card-media">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.name)} — ${escapeHtml(product.fabricSpec)}"
              referrerpolicy="no-referrer"
            />
          </div>
          <p class="product-card-title">${escapeHtml(product.name)}</p>
          <p class="product-card-price tabular">${formatPhp(product.pricePhp)}</p>
        </button>
      </article>
    `
    )
    .join('');
}

function renderLookbook(animate) {
  const photo = EVENT_PHOTOS[state.lookbookIndex];
  if (el.lookbookImg && photo) {
    el.lookbookImg.src = photo.src;
    el.lookbookImg.alt = photo.alt;
    el.lookbookImg.classList.remove('anim-next', 'anim-prev');
    if (animate && state.lookbookDirection !== 0) {
      // Force reflow so slide animation replays cleanly on each click
      void el.lookbookImg.offsetWidth;
      el.lookbookImg.classList.add(state.lookbookDirection > 0 ? 'anim-next' : 'anim-prev');
    }
  }

  if (el.lookbookDots) {
    el.lookbookDots.innerHTML = EVENT_PHOTOS.map(
      (_p, idx) => `
      <button
        type="button"
        class="dot-btn tabular ${idx === state.lookbookIndex ? 'active' : ''}"
        data-lookbook-index="${idx}"
        aria-label="View lookbook photo ${idx + 1}"
      >0${idx + 1}</button>
    `
    ).join('');
  }

  if (el.lookbookFeatured) {
    el.lookbookFeatured.innerHTML = PRODUCTS.slice(0, 3)
      .map(
        (piece) => `
        <button type="button" class="link-btn" data-product-id="${escapeHtml(piece.id)}">
          ${escapeHtml(piece.name)} (${formatPhp(piece.pricePhp)})
        </button>
      `
      )
      .join('');
  }
}

function paginateLookbook(dir) {
  state.lookbookDirection = dir;
  state.lookbookIndex =
    (state.lookbookIndex + dir + EVENT_PHOTOS.length) % EVENT_PHOTOS.length;
  renderLookbook(true);
}

function renderProductDetail() {
  if (!el.viewProduct) return;
  const product = PRODUCTS.find((p) => p.id === state.selectedProductId);
  if (!product) return;

  const firstSize = product.sizes.find((s) => s.stock > 0)?.size ?? product.sizes[0].size;
  const isBottoms = product.category === 'Bottoms';

  el.viewProduct.innerHTML = `
    <nav aria-label="Breadcrumb" class="breadcrumb">
      <button type="button" data-nav="shop">Home</button>
      <span>/</span>
      <button type="button" data-nav="shop">${escapeHtml(product.category)}</button>
      <span>/</span>
      <span style="color: #262626">${escapeHtml(product.name)}</span>
    </nav>

    <div class="pdp-grid">
      <div>
        <div class="pdp-image-box">
          <img
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(product.name)}"
            referrerpolicy="no-referrer"
          />
        </div>
      </div>

      <div>
        <div class="pdp-header">
          <h1 class="pdp-title">${escapeHtml(product.name)}</h1>
          <p class="pdp-price tabular">${formatPhp(product.pricePhp)}</p>
        </div>

        <form id="pdp-form" class="pdp-form">
          <div class="pdp-selects">
            <div>
              <label for="pdp-color" class="field-label">Color</label>
              <select id="pdp-color" class="field-select">
                ${product.colorways
                  .map(
                    (c) =>
                      `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`
                  )
                  .join('')}
              </select>
            </div>

            <div>
              <div class="field-label-row">
                <label for="pdp-size" class="field-label" style="margin-bottom:0">Size</label>
                ${
                  !isBottoms
                    ? `<button type="button" class="link-btn" data-nav="size-chart">Size Chart</button>`
                    : ''
                }
              </div>
              <select id="pdp-size" class="field-select">
                ${product.sizes
                  .map(
                    (s) =>
                      `<option value="${escapeHtml(s.size)}" ${
                        s.stock === 0 ? 'disabled' : ''
                      } ${s.size === firstSize ? 'selected' : ''}>${escapeHtml(s.size)}${
                        s.stock === 0 ? ' (Sold Out)' : ''
                      }</option>`
                  )
                  .join('')}
              </select>
            </div>
          </div>

          <div class="qty-box">
            <label for="pdp-qty" class="field-label">Quantity</label>
            <input id="pdp-qty" type="number" min="1" max="20" value="1" class="field-input tabular" />
          </div>

          <button type="submit" id="pdp-add-btn" class="btn-primary pdp-add-btn">
            Add to Cart
          </button>

          <div id="pdp-notice" class="pdp-notice hidden">
            <span id="pdp-notice-text"></span>
            <button type="button" id="pdp-view-cart" class="link-btn" style="font-weight: 600">
              View Cart
            </button>
          </div>
        </form>

        <div class="pdp-description">
          <p style="margin:0">${escapeHtml(product.description)}</p>
          <ul class="pdp-specs">
            <li>${escapeHtml(product.fabricSpec)}</li>
            <li>${escapeHtml(product.fitNote)}</li>
            <li>Collection: ${escapeHtml(product.drop)}</li>
            <li>SKU: ${escapeHtml(product.sku)}</li>
          </ul>
        </div>

        ${
          !isBottoms
            ? `
          <div class="pdp-table-wrap">
            <p class="pdp-table-title">Measurements (Inches)</p>
            <table class="data-table tabular">
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Chest</th>
                  <th>Length</th>
                  <th>Shoulder</th>
                </tr>
              </thead>
              <tbody>
                ${TOPS_SIZE_CHART.map(
                  (r) => `
                  <tr>
                    <td style="font-weight:600;color:#000">${r.size}</td>
                    <td>${r.chestIn.toFixed(1)}</td>
                    <td>${r.lengthIn.toFixed(1)}</td>
                    <td>${r.shoulderIn.toFixed(1)}</td>
                  </tr>
                `
                ).join('')}
              </tbody>
            </table>
          </div>
        `
            : ''
        }
      </div>
    </div>
  `;

  const pdpForm = document.getElementById('pdp-form');
  const pdpSize = document.getElementById('pdp-size');
  const pdpColor = document.getElementById('pdp-color');
  const pdpQty = document.getElementById('pdp-qty');
  const pdpNotice = document.getElementById('pdp-notice');
  const pdpNoticeText = document.getElementById('pdp-notice-text');
  const pdpViewCart = document.getElementById('pdp-view-cart');

  pdpForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const size = pdpSize instanceof HTMLSelectElement ? pdpSize.value : firstSize;
    const color =
      pdpColor instanceof HTMLSelectElement
        ? pdpColor.value
        : product.colorways[0]?.name ?? 'Standard';
    const qty =
      pdpQty instanceof HTMLInputElement
        ? Math.max(1, parseInt(pdpQty.value, 10) || 1)
        : 1;

    addToCart(product, size, color, qty);
    if (pdpNotice && pdpNoticeText) {
      pdpNoticeText.textContent = `Added ${qty} × ${product.name} (${size}) to cart.`;
      pdpNotice.classList.remove('hidden');
    }
  });

  pdpViewCart?.addEventListener('click', () => openCartDrawer());
}

function renderSizeChartPage() {
  if (!el.viewSizeChart) return;
  const unit = state.sizeChartUnit;
  const fmt = (val) => (unit === 'in' ? val.toFixed(1) : (val * 2.54).toFixed(1));

  el.viewSizeChart.innerHTML = `
    <button type="button" class="back-link" data-nav="shop">← Back to Shop</button>
    <h1 class="page-title">Size Chart</h1>

    <div class="unit-bar">
      <span>All measurements are flat-lay garment specs.</span>
      <div class="unit-toggle">
        <button type="button" id="unit-in-btn" class="unit-btn ${
          unit === 'in' ? 'active' : ''
        }">Inches</button>
        <button type="button" id="unit-cm-btn" class="unit-btn ${
          unit === 'cm' ? 'active' : ''
        }">CM</button>
      </div>
    </div>

    <table class="data-table tabular">
      <thead>
        <tr>
          <th>Size</th>
          <th>Chest Width (${unit})</th>
          <th>Body Length (${unit})</th>
          <th>Shoulder (${unit})</th>
        </tr>
      </thead>
      <tbody>
        ${TOPS_SIZE_CHART.map(
          (row) => `
          <tr>
            <td style="font-weight:600;color:#000">${row.size}</td>
            <td>${fmt(row.chestIn)}</td>
            <td>${fmt(row.lengthIn)}</td>
            <td>${fmt(row.shoulderIn)}</td>
          </tr>
        `
        ).join('')}
      </tbody>
    </table>
  `;

  document.getElementById('unit-in-btn')?.addEventListener('click', () => {
    state.sizeChartUnit = 'in';
    renderSizeChartPage();
  });

  document.getElementById('unit-cm-btn')?.addEventListener('click', () => {
    state.sizeChartUnit = 'cm';
    renderSizeChartPage();
  });
}

function renderTrackOrderPage() {
  if (!el.viewTrack) return;
  const normalizedKey = state.trackingQuery.trim().replace(/^#/, '').toUpperCase();
  const order = state.orders[normalizedKey];

  el.viewTrack.innerHTML = `
    <button type="button" class="back-link" data-nav="shop">← Back to Shop</button>
    <h1 class="page-title">Track My Order</h1>

    <form id="track-form" class="track-form">
      <input
        id="track-input"
        type="text"
        value="${escapeHtml(state.trackingQuery)}"
        placeholder="Order Number (e.g. FGO-1042)"
        aria-label="Order Number"
        class="field-input tabular"
        style="text-transform: uppercase"
      />
      <button type="submit" class="btn-primary" style="white-space: nowrap">Track</button>
    </form>

    ${
      order
        ? `
      <div class="track-card">
        <div class="track-head">
          <div>
            <p class="tabular" style="margin:0;font-size:12px;color:#737373">Order #${escapeHtml(
              order.orderNumber
            )}</p>
            <p style="margin:2px 0 0;font-weight:600;color:#000">${escapeHtml(order.status)}</p>
          </div>
          <span class="tabular" style="font-weight:500">${formatPhp(order.totalPhp)}</span>
        </div>

        <div class="track-meta">
          <p style="margin:0 0 4px"><strong style="color:#000">Recipient:</strong> ${escapeHtml(
            order.customerName
          )} (${escapeHtml(order.phone)})</p>
          <p style="margin:0"><strong style="color:#000">Address:</strong> ${escapeHtml(
            order.address
          )}, ${escapeHtml(order.city)} ${escapeHtml(order.postalCode)}</p>
        </div>

        <ul class="track-items">
          ${order.items
            .map(
              (item) => `
            <li>
              <span>${item.quantity} × ${escapeHtml(item.name)} (${escapeHtml(item.size)})</span>
              <span class="tabular">${formatPhp(item.pricePhp * item.quantity)}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
    `
        : `
      <div class="empty-state" style="padding:24px">
        <p style="margin:0;font-size:12px;color:#525252">
          Order ${escapeHtml(normalizedKey)} not found. Try sample order
          <strong class="tabular">FGO-1042</strong>.
        </p>
      </div>
    `
    }
  `;

  document.getElementById('track-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('track-input');
    if (input instanceof HTMLInputElement) {
      state.trackingQuery = input.value;
      renderTrackOrderPage();
    }
  });
}

function setActivePage(page) {
  state.activePage = page;
  el.viewHome?.classList.toggle('hidden', page !== 'home');
  el.viewProduct?.classList.toggle('hidden', page !== 'product');
  el.viewSizeChart?.classList.toggle('hidden', page !== 'size-chart');
  el.viewTrack?.classList.toggle('hidden', page !== 'track');

  if (page === 'product') renderProductDetail();
  if (page === 'size-chart') renderSizeChartPage();
  if (page === 'track') renderTrackOrderPage();
}

function navigateTo(target) {
  el.mobileNav?.classList.add('hidden');
  el.mobileMenuToggle?.setAttribute('aria-expanded', 'false');

  if (target === 'size-chart' || target === 'track') {
    setActivePage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  setActivePage('home');
  if (target === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  window.setTimeout(() => {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
  }, 20);
}

function openProduct(productId) {
  state.selectedProductId = productId;
  setActivePage('product');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function addToCart(product, size, colorway, quantity) {
  const idx = state.cart.findIndex(
    (item) => item.sku === product.sku && item.size === size && item.colorway === colorway
  );
  if (idx >= 0) {
    state.cart[idx].quantity += quantity;
  } else {
    state.cart.push({
      productId: product.id,
      sku: product.sku,
      name: product.name,
      category: product.category,
      pricePhp: product.pricePhp,
      image: product.image,
      size,
      colorway,
      quantity,
    });
  }
  saveCart(state.cart);
  updateCartBadge();
  showToast(`Added ${product.name} (${size}) to cart`);
}

function renderCartDrawer() {
  if (!el.cartPanel) return;

  const subtotal = state.cart.reduce((sum, item) => sum + item.pricePhp * item.quantity, 0);
  const freeShip = subtotal >= FREE_SHIPPING_THRESHOLD_PHP || subtotal === 0;
  const shippingFee = freeShip ? 0 : STANDARD_SHIPPING_FEE_PHP;
  const total = subtotal + shippingFee;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD_PHP - subtotal);

  const headerTitle =
    state.drawerStep === 'bag'
      ? 'Your Shopping Cart'
      : state.drawerStep === 'checkout'
        ? 'Checkout'
        : 'Order Confirmed';

  const headerHtml = `
    <div class="drawer-header">
      <div class="drawer-title-group">
        ${
          state.drawerStep === 'checkout'
            ? `<button type="button" id="drawer-back-btn" class="drawer-icon-btn" aria-label="Back to cart">←</button>`
            : ''
        }
        <h2 class="drawer-title">${headerTitle}</h2>
      </div>
      <button type="button" id="drawer-close-btn" class="drawer-icon-btn" aria-label="Close cart">✕</button>
    </div>
  `;

  if (state.drawerStep === 'bag') {
    const bannerHtml =
      state.cart.length > 0
        ? `<div class="shipping-banner">${
            remaining === 0
              ? 'Free nationwide shipping unlocked'
              : `Add ${formatPhp(remaining)} more for free shipping`
          }</div>`
        : '';

    const bodyHtml =
      state.cart.length === 0
        ? `
        <div class="drawer-body">
          <div class="drawer-empty">
            <p style="margin:0 0 18px;font-size:14px;font-weight:500">It appears that your cart is currently empty.</p>
            <button type="button" id="drawer-continue-btn" class="btn-primary">Continue Shopping</button>
          </div>
        </div>
      `
        : `
        <div class="drawer-body">
          <ul class="cart-list">
            ${state.cart
              .map(
                (item, index) => `
              <li class="cart-item">
                <div class="cart-thumb">
                  <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" referrerpolicy="no-referrer" />
                </div>
                <div class="cart-item-info">
                  <div>
                    <div class="cart-item-top">
                      <p class="cart-item-name">${escapeHtml(item.name)}</p>
                      <button type="button" class="drawer-icon-btn" style="width:24px;height:24px" data-remove-idx="${index}" aria-label="Remove item">✕</button>
                    </div>
                    <p class="cart-item-variant">${escapeHtml(item.colorway)} / ${escapeHtml(item.size)}</p>
                  </div>
                  <div class="cart-item-bottom">
                    <div class="qty-stepper">
                      <button type="button" class="qty-btn" data-qty-delta="-1" data-item-idx="${index}" aria-label="Decrease quantity">−</button>
                      <span class="qty-val tabular">${item.quantity}</span>
                      <button type="button" class="qty-btn" data-qty-delta="1" data-item-idx="${index}" aria-label="Increase quantity">+</button>
                    </div>
                    <span class="tabular" style="font-size:14px">${formatPhp(item.pricePhp * item.quantity)}</span>
                  </div>
                </div>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
        <div class="drawer-footer">
          <div class="summary-row">
            <span>Subtotal</span>
            <span class="tabular">${formatPhp(subtotal)}</span>
          </div>
          <div class="summary-row">
            <span>Shipping</span>
            <span class="tabular">${shippingFee === 0 ? 'Free' : formatPhp(shippingFee)}</span>
          </div>
          <div class="summary-total">
            <span>Total</span>
            <span class="tabular">${formatPhp(total)}</span>
          </div>
          <button type="button" id="proceed-checkout-btn" class="btn-primary" style="width:100%;height:44px">
            Check Out · ${formatPhp(total)}
          </button>
        </div>
      `;

    el.cartPanel.innerHTML = headerHtml + bannerHtml + bodyHtml;
  } else if (state.drawerStep === 'checkout') {
    const methods = [
      { id: 'cod', title: 'Cash on Delivery (COD)', sub: 'Pay courier upon delivery' },
      { id: 'gcash', title: 'GCash / Maya', sub: 'Local e-wallet payment' },
      { id: 'card', title: 'Credit / Debit Card', sub: 'Visa, Mastercard' },
    ];

    el.cartPanel.innerHTML = `
      ${headerHtml}
      <form id="checkout-form" style="display:flex;flex-direction:column;flex:1;overflow:hidden">
        <div class="drawer-body">
          <p class="field-label" style="font-weight:600;margin-bottom:8px">Payment Method</p>
          <div class="payment-options">
            ${methods
              .map(
                (m) => `
              <button
                type="button"
                class="payment-btn ${state.paymentMethod === m.id ? 'active' : ''}"
                data-payment-method="${m.id}"
              >
                <p class="payment-btn-title">${m.title}</p>
                <p class="payment-btn-sub">${m.sub}</p>
              </button>
            `
              )
              .join('')}
          </div>

          <div class="due-box">
            <span>${state.paymentMethod === 'cod' ? 'COD Amount Due' : 'Total Payable'}</span>
            <strong class="tabular">${formatPhp(total)}</strong>
          </div>

          <div class="checkout-fields">
            <p class="field-label" style="font-weight:600;margin:0">Shipping Address</p>
            <div>
              <label for="chk-name" class="field-label">Full Name</label>
              <input id="chk-name" type="text" class="field-input" placeholder="Juan Dela Cruz" />
            </div>
            <div>
              <label for="chk-phone" class="field-label">Mobile Number</label>
              <input id="chk-phone" type="tel" class="field-input tabular" placeholder="0917 555 0199" />
            </div>
            <div>
              <label for="chk-address" class="field-label">Street &amp; Barangay</label>
              <input id="chk-address" type="text" class="field-input" placeholder="38-A Shorthorn St., Brgy. Bahay Toro" />
            </div>
            <div class="city-zip-grid">
              <div>
                <label for="chk-city" class="field-label">City / Province</label>
                <input id="chk-city" type="text" class="field-input" placeholder="Quezon City" />
              </div>
              <div>
                <label for="chk-zip" class="field-label">Postal Code</label>
                <input id="chk-zip" type="text" class="field-input tabular" placeholder="1106" />
              </div>
            </div>
            <p id="chk-error" class="form-error hidden" role="alert"></p>
          </div>
        </div>
        <div class="drawer-footer">
          <button type="submit" class="btn-primary" style="width:100%;height:44px">
            Place Order · ${formatPhp(total)}
          </button>
        </div>
      </form>
    `;
  } else if (state.drawerStep === 'confirmed' && state.confirmedOrder) {
    const order = state.confirmedOrder;
    el.cartPanel.innerHTML = `
      ${headerHtml}
      <div class="drawer-body" style="display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <h3 style="margin:0 0 4px;font-size:16px;font-weight:600;color:#000">
            Order #${escapeHtml(order.orderNumber)} Confirmed — Preparing Shipment
          </h3>
          <p style="margin:0 0 16px;font-size:12px;color:#737373">
            ${escapeHtml(order.customerName)} · ${escapeHtml(order.phone)}
          </p>

          <div class="track-card" style="padding:14px;margin-bottom:16px">
            <p style="margin:0 0 4px;font-size:12px;color:#525252">
              ${escapeHtml(order.address)}, ${escapeHtml(order.city)} ${escapeHtml(order.postalCode)}
            </p>
            <p style="margin:0;font-size:12px;color:#525252">
              Payment: <strong style="color:#000;text-transform:uppercase">${
                order.paymentMethod === 'cod' ? 'Cash on Delivery' : escapeHtml(order.paymentMethod)
              }</strong>
            </p>
          </div>

          <ul class="track-items">
            ${order.items
              .map(
                (item) => `
              <li>
                <span>${item.quantity} × ${escapeHtml(item.name)} (${escapeHtml(item.size)})</span>
                <span class="tabular">${formatPhp(item.pricePhp * item.quantity)}</span>
              </li>
            `
              )
              .join('')}
          </ul>

          <div class="summary-total">
            <span>Total</span>
            <span class="tabular">${formatPhp(order.totalPhp)}</span>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;margin-top:24px">
          <button type="button" id="track-confirmed-btn" class="btn-primary" style="width:100%;height:40px">
            Track Order #${escapeHtml(order.orderNumber)}
          </button>
          <button type="button" id="drawer-continue-btn" class="btn-outline" style="width:100%;height:40px">
            Continue Shopping
          </button>
        </div>
      </div>
    `;
  }

  bindDrawerEvents();
}

function bindDrawerEvents() {
  document.getElementById('drawer-close-btn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('drawer-continue-btn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('drawer-back-btn')?.addEventListener('click', () => {
    state.drawerStep = 'bag';
    renderCartDrawer();
  });
  document.getElementById('proceed-checkout-btn')?.addEventListener('click', () => {
    state.drawerStep = 'checkout';
    renderCartDrawer();
  });

  el.cartPanel?.querySelectorAll('[data-qty-delta]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-item-idx') || '-1', 10);
      const delta = parseInt(btn.getAttribute('data-qty-delta') || '0', 10);
      if (idx < 0 || !state.cart[idx]) return;
      state.cart[idx].quantity += delta;
      if (state.cart[idx].quantity <= 0) {
        state.cart.splice(idx, 1);
      }
      saveCart(state.cart);
      updateCartBadge();
      renderCartDrawer();
    });
  });

  el.cartPanel?.querySelectorAll('[data-remove-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-remove-idx') || '-1', 10);
      if (idx < 0) return;
      state.cart.splice(idx, 1);
      saveCart(state.cart);
      updateCartBadge();
      renderCartDrawer();
    });
  });

  el.cartPanel?.querySelectorAll('[data-payment-method]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.paymentMethod = btn.getAttribute('data-payment-method') || 'cod';
      renderCartDrawer();
    });
  });

  document.getElementById('checkout-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('chk-name');
    const phoneEl = document.getElementById('chk-phone');
    const addressEl = document.getElementById('chk-address');
    const cityEl = document.getElementById('chk-city');
    const zipEl = document.getElementById('chk-zip');
    const errorEl = document.getElementById('chk-error');

    const name = nameEl instanceof HTMLInputElement ? nameEl.value.trim() : '';
    const phone = phoneEl instanceof HTMLInputElement ? phoneEl.value.trim() : '';
    const address = addressEl instanceof HTMLInputElement ? addressEl.value.trim() : '';
    const city = cityEl instanceof HTMLInputElement ? cityEl.value.trim() : '';
    const postalCode = zipEl instanceof HTMLInputElement ? zipEl.value.trim() : '';

    if (!name || !phone || !address || !city || !postalCode) {
      if (errorEl) {
        errorEl.textContent = 'Please fill in all delivery fields.';
        errorEl.classList.remove('hidden');
      }
      return;
    }

    if (phone.replace(/\D/g, '').length < 10) {
      if (errorEl) {
        errorEl.textContent = 'Enter a valid 10–11 digit mobile number.';
        errorEl.classList.remove('hidden');
      }
      return;
    }

    const subtotal = state.cart.reduce((sum, item) => sum + item.pricePhp * item.quantity, 0);
    const shippingFee =
      subtotal >= FREE_SHIPPING_THRESHOLD_PHP || subtotal === 0
        ? 0
        : STANDARD_SHIPPING_FEE_PHP;

    const orderNum = `FGO-${Math.floor(2000 + Math.random() * 7999)}`;
    const newOrder = {
      orderNumber: orderNum,
      createdAt: new Date().toISOString(),
      customerName: name,
      phone,
      address,
      city,
      postalCode,
      paymentMethod: state.paymentMethod,
      items: [...state.cart],
      subtotalPhp: subtotal,
      shippingPhp: shippingFee,
      totalPhp: subtotal + shippingFee,
      status: 'Confirmed',
    };

    state.orders[orderNum] = newOrder;
    saveOrders(state.orders);
    state.cart = [];
    saveCart(state.cart);
    updateCartBadge();
    state.confirmedOrder = newOrder;
    state.drawerStep = 'confirmed';
    renderCartDrawer();
  });

  document.getElementById('track-confirmed-btn')?.addEventListener('click', () => {
    if (!state.confirmedOrder) return;
    state.trackingQuery = state.confirmedOrder.orderNumber;
    closeCartDrawer();
    navigateTo('track');
  });
}

function openCartDrawer() {
  state.cartOpen = true;
  state.drawerStep = 'bag';
  renderCartDrawer();
  el.cartDrawer?.classList.remove('hidden');
}

function closeCartDrawer() {
  state.cartOpen = false;
  state.drawerStep = 'bag';
  state.confirmedOrder = null;
  el.cartDrawer?.classList.add('hidden');
}

// Global Event Listeners
document.addEventListener('click', (e) => {
  const target = e.target instanceof Element ? e.target : null;
  if (!target) return;

  const navBtn = target.closest('[data-nav]');
  if (navBtn) {
    const dest = navBtn.getAttribute('data-nav');
    if (dest) navigateTo(dest);
    return;
  }

  const prodBtn = target.closest('[data-product-id]');
  if (prodBtn) {
    const id = prodBtn.getAttribute('data-product-id');
    if (id) openProduct(id);
    return;
  }

  const dotBtn = target.closest('[data-lookbook-index]');
  if (dotBtn) {
    const idx = parseInt(dotBtn.getAttribute('data-lookbook-index') || '0', 10);
    state.lookbookDirection = idx >= state.lookbookIndex ? 1 : -1;
    state.lookbookIndex = idx;
    renderLookbook(true);
  }
});

el.dismissAnnouncement?.addEventListener('click', () => {
  el.announcementBar?.classList.add('hidden');
});

el.mobileMenuToggle?.addEventListener('click', () => {
  if (!el.mobileNav) return;
  const isHidden = el.mobileNav.classList.toggle('hidden');
  el.mobileMenuToggle?.setAttribute('aria-expanded', String(!isHidden));
});

el.openCartBtn?.addEventListener('click', openCartDrawer);
el.toastViewCart?.addEventListener('click', () => {
  el.toast?.classList.add('hidden');
  openCartDrawer();
});

el.cartDrawer?.addEventListener('click', (e) => {
  if (e.target === el.cartDrawer) closeCartDrawer();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.cartOpen) closeCartDrawer();
});

el.searchInput?.addEventListener('input', (e) => {
  if (e.target instanceof HTMLInputElement) {
    state.searchQuery = e.target.value;
    renderProductGrid();
  }
});

el.clearSearchBtn?.addEventListener('click', () => {
  state.searchQuery = '';
  if (el.searchInput instanceof HTMLInputElement) el.searchInput.value = '';
  renderProductGrid();
});

el.categoryFilter?.addEventListener('change', (e) => {
  if (e.target instanceof HTMLSelectElement) {
    state.categoryFilter = e.target.value;
    renderProductGrid();
  }
});

el.dropFilter?.addEventListener('change', (e) => {
  if (e.target instanceof HTMLSelectElement) {
    state.dropFilter = e.target.value;
    renderProductGrid();
  }
});

el.sortSelect?.addEventListener('change', (e) => {
  if (e.target instanceof HTMLSelectElement) {
    state.sortBy = e.target.value;
    renderProductGrid();
  }
});

el.resetFiltersBtn?.addEventListener('click', () => {
  state.searchQuery = '';
  state.categoryFilter = 'All';
  state.dropFilter = 'All Drops';
  state.sortBy = 'featured';
  if (el.searchInput instanceof HTMLInputElement) el.searchInput.value = '';
  if (el.categoryFilter instanceof HTMLSelectElement) el.categoryFilter.value = 'All';
  if (el.dropFilter instanceof HTMLSelectElement) el.dropFilter.value = 'All Drops';
  if (el.sortSelect instanceof HTMLSelectElement) el.sortSelect.value = 'featured';
  renderProductGrid();
});

el.lookbookPrevArrow?.addEventListener('click', () => paginateLookbook(-1));
el.lookbookNextArrow?.addEventListener('click', () => paginateLookbook(1));
el.lookbookBackBtn?.addEventListener('click', () => paginateLookbook(-1));
el.lookbookNextBtn?.addEventListener('click', () => paginateLookbook(1));

el.newsletterForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!(el.newsletterEmail instanceof HTMLInputElement)) return;
  const email = el.newsletterEmail.value.trim();
  if (!email || !email.includes('@')) return;
  el.newsletterForm?.classList.add('hidden');
  el.newsletterThanks?.classList.remove('hidden');
});

// Initial Render
updateCartBadge();
renderProductGrid();
renderLookbook(false);
