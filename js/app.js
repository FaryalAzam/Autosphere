// AUTOSPHERE — Main Application Controller (Pure Vanilla JavaScript)

import { CITIES, COLOR_OPTIONS, FAQ_ITEMS, STORE_PRODUCTS } from './data.js';
import {
  renderAboutPage,
  renderAutoStorePage,
  renderBlogPage,
  renderBuyCarsPage,
  renderCarDetailsPage,
  renderComparePage,
  renderContactPage,
  renderDashboardPage,
  renderFaqsPage,
  renderFooter,
  renderHeader,
  renderHomePage,
  renderLoginPage,
  renderMobileFiltersDrawer,
  renderReviewsPage,
  renderSellCarPage,
  renderSignupPage,
  renderStars,
} from './pages.js';
import {
  DEFAULT_FILTERS,
  escapeHtml,
  formatPkrExact,
  formatPkrShort,
  getAllCars,
  loadPersisted,
  savePersisted,
} from './state.js';
import { ICONS, renderProductVisual, renderVehicleVisual } from './visuals.js';

const FREE_DELIVERY_THRESHOLD = 15000;
const FLAT_SHIPPING = 450;

const persisted = loadPersisted();

const state = {
  route: 'home',
  mobileMenuOpen: false,
  heroBrand: '',
  browseTab: 'brand',

  selectedCarId: 'car-1',
  activeAngle: 'side',
  activeCustomImgIdx: 0,
  showPhone: false,
  emiDownPct: 30,
  emiYears: 5,

  filters: { ...DEFAULT_FILTERS },
  highlightDiff: false,

  reviewQuery: '',
  reviewBrand: '',
  selectedReviewId: null,
  writeReviewOpen: false,
  reviewError: '',

  storeCategory: 'All',
  storeQuery: '',
  selectedProductId: null,
  cartOpen: false,
  cartCheckoutStep: false,
  cartOrderConfirmedId: null,
  cartError: '',

  mobileFiltersOpen: false,

  contactCarId: null,
  contactSellerSubmitted: false,
  contactSellerError: '',

  sellImages: [],
  sellError: '',
  sellSuccessCarId: null,

  contactSubmitted: false,
  contactError: '',
  selectedBlogId: null,
  faqCategory: 'All',
  faqQuery: '',
  openFaqId: FAQ_ITEMS[0].id,

  authError: '',
  dashboardTab: 'account',

  toast: null,
  toastTimer: null,

  ...persisted,
};

const headerEl = document.getElementById('site-header');
const mainEl = document.getElementById('app');
const footerEl = document.getElementById('site-footer');
const modalRoot = document.getElementById('modal-root');
const drawerRoot = document.getElementById('drawer-root');
const toastRoot = document.getElementById('toast-root');

function persist() {
  savePersisted(state);
}

function showToast(message, tone = 'neutral') {
  state.toast = { message, tone };
  renderToast();
  if (state.toastTimer) window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => {
    state.toast = null;
    renderToast();
  }, 3000);
}

function renderToast() {
  if (!state.toast) {
    toastRoot.innerHTML = '';
    return;
  }
  const cls =
    state.toast.tone === 'success'
      ? 'toast toast-success'
      : state.toast.tone === 'warning'
      ? 'toast toast-warning'
      : 'toast';
  toastRoot.innerHTML = `<div class="${cls}" role="status">${escapeHtml(state.toast.message)}</div>`;
}

function navigate(route, opts = {}) {
  if (opts.carId) {
    state.selectedCarId = opts.carId;
    state.activeAngle = 'side';
    state.activeCustomImgIdx = 0;
    state.showPhone = false;
  }
  if (opts.dashboardTab) state.dashboardTab = opts.dashboardTab;
  if (opts.storeCategory) state.storeCategory = opts.storeCategory;
  if ('blogId' in opts) state.selectedBlogId = opts.blogId;
  if (route === 'sell') state.sellSuccessCarId = null;
  if (route === 'login' || route === 'signup') state.authError = '';
  state.route = route;
  state.mobileMenuOpen = false;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCartDrawer() {
  const items = state.cart
    .map((ci) => {
      const product = STORE_PRODUCTS.find((p) => p.id === ci.productId);
      return product ? { product, quantity: ci.quantity } : null;
    })
    .filter(Boolean);

  const subtotal = items.reduce((s, i) => s + i.product.pricePkr * i.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : FLAT_SHIPPING;
  const total = subtotal + shipping;

  const heading = state.cartOrderConfirmedId
    ? 'Order Confirmed'
    : state.cartCheckoutStep
    ? 'Cash on Delivery'
    : 'Auto Store Cart';

  let bodyHtml = '';
  if (state.cartOrderConfirmedId) {
    bodyHtml = `
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;text-align:center">
        ${ICONS.checkCircle}
        <h3 class="font-display" style="margin-top:16px;font-size:20px;font-weight:700">Order ${escapeHtml(state.cartOrderConfirmedId)} Confirmed</h3>
        <p style="margin-top:8px;font-size:14px;color:var(--muted)">Your Cash on Delivery order is scheduled for dispatch. Track your receipt anytime inside User Dashboard → Store Orders.</p>
        <button type="button" class="btn btn-navy btn-block" style="margin-top:24px" data-action="close-drawer">Continue Shopping</button>
      </div>
    `;
  } else if (items.length === 0) {
    bodyHtml = `
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;text-align:center">
        <span style="color:#CBD5E1;transform:scale(2)">${ICONS.bag}</span>
        <p style="margin-top:24px;font-size:16px;font-weight:600">Your cart is empty</p>
        <p style="margin-top:4px;font-size:14px;color:var(--muted-light)">Add accessories, electronics, car care, or tyres from the Auto Store.</p>
        <button type="button" class="btn btn-outline" style="margin-top:20px" data-action="close-drawer">Browse Store</button>
      </div>
    `;
  } else if (state.cartCheckoutStep) {
    bodyHtml = `
      <form id="cod-checkout-form" style="display:flex;flex-direction:column;flex:1;overflow:hidden">
        <div class="drawer-body" style="padding:20px;display:flex;flex-direction:column;gap:14px">
          <p style="font-size:13px;color:var(--muted)">Pay when your parcel arrives. Free delivery on orders above ${formatPkrExact(FREE_DELIVERY_THRESHOLD)}.</p>
          ${state.cartError ? `<div class="form-error">${escapeHtml(state.cartError)}</div>` : ''}
          <div>
            <label class="field-label">Full Name</label>
            <input class="input input-sm" type="text" name="customerName" value="${escapeHtml(state.user?.fullName || '')}" placeholder="Ali Raza" />
          </div>
          <div>
            <label class="field-label">Phone Number</label>
            <input class="input input-sm" type="tel" name="phone" value="${escapeHtml(state.user?.phone || '')}" placeholder="0300-1234567" />
          </div>
          <div>
            <label class="field-label">City</label>
            <select class="select select-sm" name="city">
              ${CITIES.map((c) => `<option value="${c}" ${state.user?.city === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="field-label">Delivery Address</label>
            <textarea class="textarea" rows="3" name="address" placeholder="House / Street / Sector / Landmark"></textarea>
          </div>
        </div>
        <div class="drawer-footer">
          <div style="display:flex;justify-content:space-between;font-size:14px;color:var(--muted)">
            <span>Total (COD)</span>
            <span class="tabular-nums" style="font-size:16px;font-weight:700;color:var(--navy)">${formatPkrExact(total)}</span>
          </div>
          <div style="margin-top:12px;display:flex;gap:8px">
            <button type="button" class="btn btn-outline" data-action="cart-back">Back</button>
            <button type="submit" class="btn btn-crimson" style="flex:1">Confirm Order</button>
          </div>
        </div>
      </form>
    `;
  } else {
    bodyHtml = `
      <div class="drawer-body">
        ${items
          .map(
            ({ product, quantity }) => `<div class="cart-item">
              <div class="cart-item-visual">${renderProductVisual(product.visualKind, product.name)}</div>
              <div style="flex:1;display:flex;flex-direction:column">
                <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start">
                  <div>
                    <p style="font-size:12px;color:var(--muted-light)">${escapeHtml(product.brand)}</p>
                    <h3 style="font-size:14px;font-weight:600;line-height:1.3">${escapeHtml(product.name)}</h3>
                  </div>
                  <button type="button" class="icon-action" style="width:28px;height:28px" data-action="cart-remove" data-product-id="${product.id}" aria-label="Remove item">${ICONS.trash}</button>
                </div>
                <div style="margin-top:auto;padding-top:8px;display:flex;justify-content:space-between;align-items:center">
                  <div class="qty-box">
                    <button type="button" class="qty-btn" data-action="cart-qty" data-product-id="${product.id}" data-qty="${quantity - 1}" aria-label="Decrease">${ICONS.minus}</button>
                    <span class="qty-val tabular-nums">${quantity}</span>
                    <button type="button" class="qty-btn" data-action="cart-qty" data-product-id="${product.id}" data-qty="${quantity + 1}" aria-label="Increase">${ICONS.plus}</button>
                  </div>
                  <span class="tabular-nums" style="font-size:14px;font-weight:700;color:var(--navy)">${formatPkrExact(product.pricePkr * quantity)}</span>
                </div>
              </div>
            </div>`
          )
          .join('')}
      </div>
      <div class="drawer-footer">
        <div style="display:flex;justify-content:space-between;font-size:14px;color:var(--muted);margin-bottom:6px">
          <span>Subtotal</span><span class="tabular-nums">${formatPkrExact(subtotal)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:14px;color:var(--muted);margin-bottom:8px">
          <span>Delivery</span><span class="tabular-nums">${shipping === 0 ? 'Free' : formatPkrExact(shipping)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:700;border-top:1px solid var(--line);padding-top:8px">
          <span>Total</span><span class="tabular-nums">${formatPkrExact(total)}</span>
        </div>
        <p style="margin-top:6px;font-size:12px;color:var(--muted-light)">
          ${
            subtotal >= FREE_DELIVERY_THRESHOLD
              ? 'You unlocked free nationwide delivery.'
              : `Add ${formatPkrExact(FREE_DELIVERY_THRESHOLD - subtotal)} more for free delivery.`
          }
        </p>
        <button type="button" class="btn btn-crimson btn-block" style="margin-top:12px" data-action="cart-checkout">Proceed to Checkout</button>
      </div>
    `;
  }

  return `
    <div class="overlay overlay-drawer">
      <div style="position:fixed;inset:0" data-action="close-drawer"></div>
      <aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <div class="drawer-head">
          <div style="display:flex;align-items:center;gap:10px">
            <span style="color:var(--navy)">${ICONS.bag}</span>
            <h2 class="font-display" style="font-size:18px;font-weight:700">${heading}</h2>
          </div>
          <button type="button" class="icon-action" data-action="close-drawer" aria-label="Close cart">${ICONS.x}</button>
        </div>
        ${bodyHtml}
      </aside>
    </div>
  `;
}

function renderModals() {
  // 1. Contact Seller Modal
  if (state.contactCarId) {
    const car = getAllCars(state).find((c) => c.id === state.contactCarId);
    if (car) {
      return `
        <div class="overlay">
          <div style="position:fixed;inset:0" data-action="close-modal"></div>
          <div class="modal-panel" role="dialog" aria-modal="true">
            <div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start">
              <div>
                <p style="font-size:12px;color:var(--muted-light)">Contact Seller</p>
                <h2 class="font-display" style="margin-top:2px;font-size:20px;font-weight:700">${escapeHtml(car.title)}</h2>
                <p class="tabular-nums" style="margin-top:2px;font-size:14px;font-weight:600;color:var(--navy)">${formatPkrShort(car.pricePkr)} · ${escapeHtml(car.city)}</p>
              </div>
              <button type="button" class="icon-action" data-action="close-modal" aria-label="Close">${ICONS.x}</button>
            </div>
            <div style="margin-top:16px;padding:12px 16px;border-radius:8px;background:var(--canvas);display:flex;justify-content:space-between;align-items:center;font-size:14px">
              <div>
                <p style="font-weight:600">${escapeHtml(car.sellerName)}</p>
                <p style="font-size:12px;color:var(--muted-light)">${escapeHtml(car.sellerType)}</p>
              </div>
              <a href="tel:${escapeHtml(car.sellerPhone)}" class="tabular-nums" style="display:inline-flex;align-items:center;gap:6px;font-weight:600;color:var(--navy)">${ICONS.phone} ${escapeHtml(car.sellerPhone)}</a>
            </div>
            ${
              state.contactSellerSubmitted
                ? `<div style="padding:32px 0;text-align:center">
                    ${ICONS.checkCircle}
                    <h3 class="font-display" style="margin-top:12px;font-size:18px;font-weight:700">Inquiry Sent Successfully</h3>
                    <p style="margin-top:6px;font-size:14px;color:var(--muted)">Saved under User Dashboard → My Inquiries.</p>
                    <button type="button" class="btn btn-navy" style="margin-top:20px" data-action="close-modal">Done</button>
                  </div>`
                : `<form id="contact-seller-form" style="margin-top:20px;display:flex;flex-direction:column;gap:14px">
                    ${state.contactSellerError ? `<div class="form-error">${escapeHtml(state.contactSellerError)}</div>` : ''}
                    <div class="form-grid-2">
                      <div>
                        <label class="field-label">Your Name</label>
                        <input class="input input-sm" type="text" name="name" value="${escapeHtml(state.user?.fullName || '')}" />
                      </div>
                      <div>
                        <label class="field-label">Phone Number</label>
                        <input class="input input-sm" type="tel" name="phone" value="${escapeHtml(state.user?.phone || '')}" placeholder="0300-0000000" />
                      </div>
                    </div>
                    <div>
                      <label class="field-label">Email (optional)</label>
                      <input class="input input-sm" type="email" name="email" value="${escapeHtml(state.user?.email || '')}" placeholder="you@example.com" />
                    </div>
                    <div>
                      <label class="field-label">Message</label>
                      <textarea class="textarea" rows="3" name="message">Assalam-o-Alaikum, I am interested in your ${escapeHtml(car.title)}. Is it still available for inspection?</textarea>
                    </div>
                    <div style="display:flex;justify-content:flex-end;gap:8px">
                      <button type="button" class="btn btn-outline" data-action="close-modal">Cancel</button>
                      <button type="submit" class="btn btn-crimson">Send Inquiry</button>
                    </div>
                  </form>`
            }
          </div>
        </div>
      `;
    }
  }

  // 2. Product Details Modal
  if (state.selectedProductId) {
    const p = STORE_PRODUCTS.find((x) => x.id === state.selectedProductId);
    if (p) {
      return `
        <div class="overlay">
          <div style="position:fixed;inset:0" data-action="close-modal"></div>
          <div class="modal-panel modal-panel-wide" role="dialog" aria-modal="true">
            <button type="button" class="modal-close-float" data-action="close-modal" aria-label="Close">${ICONS.x}</button>
            <div class="product-modal-grid">
              ${renderProductVisual(p.visualKind, p.name)}
              <div style="padding:24px;display:flex;flex-direction:column">
                <p style="font-size:12px;color:var(--muted-light)">${escapeHtml(p.category)} · ${escapeHtml(p.brand)}</p>
                <h2 class="font-display" style="margin-top:4px;font-size:22px;font-weight:700;line-height:1.25">${escapeHtml(p.name)}</h2>
                <p class="tabular-nums" style="margin-top:8px;font-size:12px;color:var(--muted);display:flex;align-items:center;gap:6px">
                  <span class="star-amber">${ICONS.star(true)}</span> <strong>${p.rating.toFixed(1)}</strong> (${p.reviewsCount} reviews) · In Stock
                </p>
                <div style="margin-top:16px;display:flex;align-items:baseline;gap:10px">
                  <span class="font-display tabular-nums" style="font-size:24px;font-weight:800;color:var(--navy)">${formatPkrExact(p.pricePkr)}</span>
                  ${p.originalPricePkr ? `<span class="product-price-old tabular-nums">${formatPkrExact(p.originalPricePkr)}</span>` : ''}
                </div>
                <p style="margin-top:14px;font-size:14px;line-height:1.6;color:var(--muted)">${escapeHtml(p.description)}</p>
                <ul style="margin-top:16px;display:flex;flex-direction:column;gap:6px;font-size:13px;color:var(--ink-soft)">
                  ${p.highlights.map((h) => `<li class="check-item"><span style="color:var(--navy)">${ICONS.check}</span><span>${escapeHtml(h)}</span></li>`).join('')}
                </ul>
                <dl style="margin-top:18px;padding-top:14px;border-top:1px solid #F1F5F9;display:flex;flex-direction:column;gap:6px;font-size:12px">
                  <div style="display:flex;justify-content:space-between;gap:16px"><dt style="color:var(--muted-light)">Compatibility</dt><dd style="font-weight:600;text-align:right">${escapeHtml(p.compatibility)}</dd></div>
                  <div style="display:flex;justify-content:space-between;gap:16px"><dt style="color:var(--muted-light)">Warranty</dt><dd style="font-weight:600;text-align:right">${escapeHtml(p.warranty)}</dd></div>
                  <div style="display:flex;justify-content:space-between;gap:16px"><dt style="color:var(--muted-light)">SKU</dt><dd class="tabular-nums" style="font-weight:600">${escapeHtml(p.sku)}</dd></div>
                </dl>
                <button type="button" class="btn btn-crimson btn-block btn-lg" style="margin-top:20px" data-action="modal-add-to-cart" data-product-id="${p.id}">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  // 3. Review Detail Modal
  if (state.selectedReviewId) {
    const rev = state.reviews.find((r) => r.id === state.selectedReviewId);
    if (rev) {
      return `
        <div class="overlay">
          <div style="position:fixed;inset:0" data-action="close-modal"></div>
          <div class="modal-panel modal-panel-wide" style="max-width:680px" role="dialog" aria-modal="true">
            <button type="button" class="modal-close-float" data-action="close-modal" aria-label="Close">${ICONS.x}</button>
            <div style="aspect-ratio:16/7;overflow:hidden">${renderVehicleVisual({ bodyType: rev.bodyType, colorHex: rev.colorHex, label: rev.carName })}</div>
            <div style="padding:28px">
              <div class="product-card-top">
                <span>${escapeHtml(rev.carName)} · ${escapeHtml(rev.ownershipDuration)}</span>
                <span class="rating-inline tabular-nums">${renderStars(rev.rating)} ${Number(rev.rating).toFixed(1)} / 5.0</span>
              </div>
              <h2 class="font-display" style="margin-top:8px;font-size:24px;font-weight:700">${escapeHtml(rev.headline)}</h2>
              <p style="margin-top:4px;font-size:12px;color:var(--muted-light)">Reviewed by ${escapeHtml(rev.reviewerName)} from ${escapeHtml(rev.city)} · ${escapeHtml(rev.date)}</p>
              <p style="margin-top:18px;font-size:15px;line-height:1.7;color:var(--ink-soft)">${escapeHtml(rev.fullReview)}</p>
              <div class="ratings-strip">
                ${[
                  ['Style', rev.styleRating],
                  ['Comfort', rev.comfortRating],
                  ['Fuel Econ', rev.fuelRating],
                  ['Power', rev.performanceRating],
                  ['Value', rev.valueRating],
                ]
                  .map(
                    ([label, val]) =>
                      `<div><p style="font-size:12px;color:var(--muted-light)">${label}</p><p class="font-display tabular-nums" style="font-size:18px;font-weight:700;color:var(--navy)">${Number(val).toFixed(1)}</p></div>`
                  )
                  .join('')}
              </div>
              <div class="form-grid-2" style="margin-top:24px">
                <div>
                  <h3 style="font-size:14px;font-weight:700">What owners like</h3>
                  <ul style="margin-top:8px;display:flex;flex-direction:column;gap:6px;font-size:14px;color:var(--ink-soft)">
                    ${rev.pros.map((p) => `<li class="check-item"><span style="color:#059669">${ICONS.check}</span><span>${escapeHtml(p)}</span></li>`).join('')}
                  </ul>
                </div>
                <div>
                  <h3 style="font-size:14px;font-weight:700">Could be better</h3>
                  <ul style="margin-top:8px;display:flex;flex-direction:column;gap:6px;font-size:14px;color:var(--ink-soft)">
                    ${rev.cons.map((c) => `<li class="check-item"><span style="color:var(--crimson)">${ICONS.minus}</span><span>${escapeHtml(c)}</span></li>`).join('')}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  // 4. Write Review Modal
  if (state.writeReviewOpen) {
    const cars = getAllCars(state);
    return `
      <div class="overlay">
        <div style="position:fixed;inset:0" data-action="close-modal"></div>
        <form id="write-review-form" class="modal-panel" style="display:flex;flex-direction:column;gap:14px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <h2 class="font-display" style="font-size:20px;font-weight:700">Write a Car Review</h2>
            <button type="button" class="icon-action" data-action="close-modal" aria-label="Close">${ICONS.x}</button>
          </div>
          ${state.reviewError ? `<div class="form-error">${escapeHtml(state.reviewError)}</div>` : ''}
          <div>
            <label class="field-label">Select Car</label>
            <select class="select select-sm" name="carId">
              ${cars.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.title)}</option>`).join('')}
            </select>
          </div>
          <div class="form-grid-2">
            <div>
              <label class="field-label">Your Name</label>
              <input class="input input-sm" type="text" name="reviewerName" value="${escapeHtml(state.user?.fullName || '')}" />
            </div>
            <div>
              <label class="field-label">City</label>
              <select class="select select-sm" name="city">
                ${CITIES.map((c) => `<option value="${c}" ${state.user?.city === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
          </div>
          <div>
            <label class="field-label">Overall Rating (<span id="review-rating-val">5</span> / 5)</label>
            <input class="range-input" type="range" name="rating" id="review-rating-range" min="1" max="5" step="0.5" value="5" />
          </div>
          <div>
            <label class="field-label">Headline</label>
            <input class="input input-sm" type="text" name="headline" placeholder="Summarize your ownership experience" />
          </div>
          <div>
            <label class="field-label">Full Review</label>
            <textarea class="textarea" rows="4" name="fullReview" placeholder="Share comfort, fuel economy, maintenance, and highway feel..."></textarea>
          </div>
          <div class="form-grid-2">
            <div>
              <label class="field-label">Pros (comma-separated)</label>
              <input class="input input-sm" type="text" name="pros" placeholder="Good AC, strong resale" />
            </div>
            <div>
              <label class="field-label">Cons (comma-separated)</label>
              <input class="input input-sm" type="text" name="cons" placeholder="Firm ride, road noise" />
            </div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px">
            <button type="button" class="btn btn-outline" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-crimson">Publish Review</button>
          </div>
        </form>
      </div>
    `;
  }

  return '';
}

function render() {
  headerEl.innerHTML = renderHeader(state);
  footerEl.innerHTML = renderFooter(state);

  switch (state.route) {
    case 'buy':
      mainEl.innerHTML = renderBuyCarsPage(state);
      break;
    case 'details':
      mainEl.innerHTML = renderCarDetailsPage(state);
      break;
    case 'sell':
      mainEl.innerHTML = renderSellCarPage(state);
      break;
    case 'compare':
      mainEl.innerHTML = renderComparePage(state);
      break;
    case 'reviews':
      mainEl.innerHTML = renderReviewsPage(state);
      break;
    case 'store':
      mainEl.innerHTML = renderAutoStorePage(state);
      break;
    case 'about':
      mainEl.innerHTML = renderAboutPage();
      break;
    case 'contact':
      mainEl.innerHTML = renderContactPage(state);
      break;
    case 'blog':
      mainEl.innerHTML = renderBlogPage(state);
      break;
    case 'faqs':
      mainEl.innerHTML = renderFaqsPage(state);
      break;
    case 'login':
      mainEl.innerHTML = renderLoginPage(state);
      break;
    case 'signup':
      mainEl.innerHTML = renderSignupPage(state);
      break;
    case 'dashboard':
      mainEl.innerHTML = renderDashboardPage(state);
      break;
    case 'home':
    default:
      mainEl.innerHTML = renderHomePage(state);
  }

  modalRoot.innerHTML = renderModals();
  if (state.cartOpen) {
    drawerRoot.innerHTML = renderCartDrawer();
  } else if (state.mobileFiltersOpen) {
    drawerRoot.innerHTML = renderMobileFiltersDrawer(state);
  } else {
    drawerRoot.innerHTML = '';
  }
  renderToast();
}

function handleSellFiles(fileList) {
  if (!fileList) return;
  const remaining = Math.max(0, 6 - state.sellImages.length);
  Array.from(fileList)
    .slice(0, remaining)
    .forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string' && state.sellImages.length < 6) {
          state.sellImages.push(reader.result);
          render();
        }
      };
      reader.readAsDataURL(file);
    });
}

// Global Click Delegation
document.addEventListener('click', (e) => {
  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) {
    const r = navBtn.dataset.nav;
    navigate(r, r === 'blog' ? { blogId: null } : {});
    return;
  }

  const actBtn = e.target.closest('[data-action]');
  if (!actBtn) return;
  const action = actBtn.dataset.action;

  switch (action) {
    case 'toggle-mobile-menu':
      state.mobileMenuOpen = !state.mobileMenuOpen;
      headerEl.innerHTML = renderHeader(state);
      break;

    case 'buy-condition':
      state.filters = { ...DEFAULT_FILTERS, condition: actBtn.dataset.condition };
      navigate('buy');
      break;

    case 'filter-condition':
      state.filters.condition = actBtn.dataset.condition;
      render();
      break;

    case 'set-browse-tab':
      state.browseTab = actBtn.dataset.tab;
      render();
      break;

    case 'browse-brand':
      state.filters = { ...DEFAULT_FILTERS, brand: actBtn.dataset.brand };
      navigate('buy');
      break;

    case 'browse-budget':
      state.filters = {
        ...DEFAULT_FILTERS,
        minPrice: actBtn.dataset.min,
        maxPrice: actBtn.dataset.max,
      };
      navigate('buy');
      break;

    case 'open-car':
      navigate('details', { carId: actBtn.dataset.carId });
      break;

    case 'toggle-fav': {
      const id = actBtn.dataset.carId;
      if (state.favourites.includes(id)) {
        state.favourites = state.favourites.filter((x) => x !== id);
        showToast('Removed from Favourites.');
      } else {
        state.favourites.unshift(id);
        showToast('Saved to Favourites.', 'success');
      }
      persist();
      render();
      break;
    }

    case 'toggle-compare': {
      const id = actBtn.dataset.carId;
      if (state.compareIds.includes(id)) {
        state.compareIds = state.compareIds.filter((x) => x !== id);
        showToast('Removed from comparison.');
      } else if (state.compareIds.length >= 3) {
        showToast('Compare holds up to 3 cars at once.', 'warning');
      } else {
        state.compareIds.push(id);
        showToast('Added to Car Comparison.', 'success');
      }
      persist();
      render();
      break;
    }

    case 'reset-filters':
      state.filters = { ...DEFAULT_FILTERS };
      render();
      break;

    case 'open-mobile-filters':
      state.mobileFiltersOpen = true;
      drawerRoot.innerHTML = renderMobileFiltersDrawer(state);
      break;

    case 'close-drawer':
      state.cartOpen = false;
      state.mobileFiltersOpen = false;
      state.cartCheckoutStep = false;
      state.cartOrderConfirmedId = null;
      state.cartError = '';
      drawerRoot.innerHTML = '';
      break;

    case 'close-modal':
      state.contactCarId = null;
      state.selectedProductId = null;
      state.selectedReviewId = null;
      state.writeReviewOpen = false;
      state.reviewError = '';
      state.contactSellerError = '';
      modalRoot.innerHTML = '';
      break;

    case 'set-angle':
      state.activeAngle = actBtn.dataset.angle;
      render();
      break;

    case 'set-custom-img':
      state.activeCustomImgIdx = Number(actBtn.dataset.idx);
      render();
      break;

    case 'toggle-phone':
      state.showPhone = !state.showPhone;
      render();
      break;

    case 'open-contact-seller':
      state.contactCarId = actBtn.dataset.carId;
      state.contactSellerSubmitted = false;
      state.contactSellerError = '';
      modalRoot.innerHTML = renderModals();
      break;

    case 'trigger-upload':
      document.getElementById('sell-file-input')?.click();
      break;

    case 'remove-sell-img':
      state.sellImages.splice(Number(actBtn.dataset.idx), 1);
      render();
      break;

    case 'compare-preset':
      state.compareIds = actBtn.dataset.ids.split(',').filter(Boolean);
      persist();
      render();
      break;

    case 'clear-compare-slot': {
      const idx = Number(actBtn.dataset.idx);
      const next = [0, 1, 2].map((i) => (i === idx ? '' : state.compareIds[i] || ''));
      state.compareIds = next.filter(Boolean);
      persist();
      render();
      break;
    }

    case 'open-review':
      state.selectedReviewId = actBtn.dataset.reviewId;
      modalRoot.innerHTML = renderModals();
      break;

    case 'open-write-review':
      state.writeReviewOpen = true;
      state.reviewError = '';
      modalRoot.innerHTML = renderModals();
      break;

    case 'goto-store-cat':
      state.storeCategory = actBtn.dataset.cat;
      navigate('store', { storeCategory: actBtn.dataset.cat });
      break;

    case 'store-cat':
      state.storeCategory = actBtn.dataset.cat;
      render();
      break;

    case 'reset-store':
      state.storeCategory = 'All';
      state.storeQuery = '';
      render();
      break;

    case 'open-product':
      state.selectedProductId = actBtn.dataset.productId;
      modalRoot.innerHTML = renderModals();
      break;

    case 'add-to-cart': {
      const pid = actBtn.dataset.productId;
      const existing = state.cart.find((i) => i.productId === pid);
      if (existing) existing.quantity = Math.min(20, existing.quantity + 1);
      else state.cart.push({ productId: pid, quantity: 1 });
      persist();
      showToast('Added to Auto Store cart.', 'success');
      render();
      break;
    }

    case 'modal-add-to-cart': {
      const pid = actBtn.dataset.productId;
      const existing = state.cart.find((i) => i.productId === pid);
      if (existing) existing.quantity = Math.min(20, existing.quantity + 1);
      else state.cart.push({ productId: pid, quantity: 1 });
      persist();
      state.selectedProductId = null;
      state.cartOpen = true;
      state.cartCheckoutStep = false;
      state.cartOrderConfirmedId = null;
      showToast('Added to Auto Store cart.', 'success');
      render();
      break;
    }

    case 'open-cart':
      state.cartOpen = true;
      state.cartCheckoutStep = false;
      state.cartOrderConfirmedId = null;
      drawerRoot.innerHTML = renderCartDrawer();
      break;

    case 'cart-qty': {
      const pid = actBtn.dataset.productId;
      const qty = Number(actBtn.dataset.qty);
      if (qty <= 0) state.cart = state.cart.filter((i) => i.productId !== pid);
      else {
        const it = state.cart.find((i) => i.productId === pid);
        if (it) it.quantity = Math.min(20, qty);
      }
      persist();
      drawerRoot.innerHTML = renderCartDrawer();
      if (state.route === 'store') mainEl.innerHTML = renderAutoStorePage(state);
      break;
    }

    case 'cart-remove':
      state.cart = state.cart.filter((i) => i.productId !== actBtn.dataset.productId);
      persist();
      drawerRoot.innerHTML = renderCartDrawer();
      if (state.route === 'store') mainEl.innerHTML = renderAutoStorePage(state);
      break;

    case 'cart-checkout':
      state.cartCheckoutStep = true;
      state.cartError = '';
      drawerRoot.innerHTML = renderCartDrawer();
      break;

    case 'cart-back':
      state.cartCheckoutStep = false;
      drawerRoot.innerHTML = renderCartDrawer();
      break;

    case 'open-blog':
      state.selectedBlogId = actBtn.dataset.blogId;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;

    case 'close-blog':
      state.selectedBlogId = null;
      render();
      break;

    case 'faq-cat':
      state.faqCategory = actBtn.dataset.cat;
      render();
      break;

    case 'toggle-faq': {
      const fid = actBtn.dataset.faqId;
      state.openFaqId = state.openFaqId === fid ? null : fid;
      render();
      break;
    }

    case 'reset-contact':
      state.contactSubmitted = false;
      render();
      break;

    case 'demo-login':
      state.user = {
        id: 'demo-user-1',
        fullName: 'Faryal Azam',
        email: 'faryal@autosphere.pk',
        phone: '0300-8812345',
        city: 'Lahore',
        joinedDate: 'March 2026',
      };
      persist();
      showToast('Welcome, Faryal!', 'success');
      navigate('dashboard', { dashboardTab: 'account' });
      break;

    case 'dashboard-tab':
      state.dashboardTab = actBtn.dataset.tab;
      render();
      break;

    case 'goto-dashboard-tab':
      navigate('dashboard', { dashboardTab: actBtn.dataset.tab });
      break;

    case 'delete-listing': {
      const id = actBtn.dataset.carId;
      state.userCars = state.userCars.filter((c) => c.id !== id);
      state.favourites = state.favourites.filter((x) => x !== id);
      state.compareIds = state.compareIds.filter((x) => x !== id);
      persist();
      showToast('Listing removed from your account.');
      render();
      break;
    }

    case 'logout':
      state.user = null;
      persist();
      showToast('You have been signed out.');
      navigate('home');
      break;

    default:
      break;
  }
});

// Change events (dropdowns, sliders, file inputs)
document.addEventListener('change', (e) => {
  const t = e.target;

  if (t.id === 'hero-brand') {
    state.heroBrand = t.value;
    const cars = getAllCars(state);
    const models = Array.from(
      new Set((state.heroBrand ? cars.filter((c) => c.brand === state.heroBrand) : cars).map((c) => c.model))
    ).sort();
    const modelSel = document.getElementById('hero-model');
    if (modelSel) {
      modelSel.innerHTML = `<option value="">All Models</option>${models.map((m) => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join('')}`;
    }
    return;
  }

  if (t.dataset.filter) {
    const key = t.dataset.filter;
    state.filters[key] = t.value;
    if (key === 'brand') state.filters.model = '';
    render();
    return;
  }

  if (t.id === 'compare-diff-toggle') {
    state.highlightDiff = t.checked;
    render();
    return;
  }

  if (t.dataset.action === 'pick-compare-slot') {
    const idx = Number(t.dataset.idx);
    const next = [0, 1, 2].map((i) => (i === idx ? t.value : state.compareIds[i] || ''));
    state.compareIds = next.filter(Boolean).slice(0, 3);
    persist();
    render();
    return;
  }

  if (t.id === 'review-brand-select') {
    state.reviewBrand = t.value;
    render();
    return;
  }

  if (t.id === 'sell-condition') {
    const mil = document.getElementById('sell-mileage');
    if (mil) {
      mil.disabled = t.value === 'new';
      if (t.value === 'new') mil.value = '0';
    }
    return;
  }

  if (t.id === 'sell-file-input') {
    handleSellFiles(t.files);
  }
});

// Input events (live search & sliders without losing focus)
document.addEventListener('input', (e) => {
  const t = e.target;

  if (t.id === 'buy-search-input') {
    state.filters.query = t.value;
    const pos = t.selectionStart;
    render();
    const el = document.getElementById('buy-search-input');
    if (el) {
      el.focus();
      el.setSelectionRange(pos, pos);
    }
    return;
  }

  if (t.id === 'review-search-input') {
    state.reviewQuery = t.value;
    const pos = t.selectionStart;
    render();
    const el = document.getElementById('review-search-input');
    if (el) {
      el.focus();
      el.setSelectionRange(pos, pos);
    }
    return;
  }

  if (t.id === 'store-search-input') {
    state.storeQuery = t.value;
    const pos = t.selectionStart;
    render();
    const el = document.getElementById('store-search-input');
    if (el) {
      el.focus();
      el.setSelectionRange(pos, pos);
    }
    return;
  }

  if (t.id === 'faq-search-input') {
    state.faqQuery = t.value;
    const pos = t.selectionStart;
    render();
    const el = document.getElementById('faq-search-input');
    if (el) {
      el.focus();
      el.setSelectionRange(pos, pos);
    }
    return;
  }

  if (t.id === 'emi-down-range' || t.id === 'emi-years-range') {
    const price = Number(t.dataset.price);
    if (t.id === 'emi-down-range') state.emiDownPct = Number(t.value);
    else state.emiYears = Number(t.value);
    const downLbl = document.getElementById('emi-down-label');
    const yrLbl = document.getElementById('emi-years-label');
    const resEl = document.getElementById('emi-result');
    if (downLbl) downLbl.textContent = `${state.emiDownPct}%`;
    if (yrLbl) yrLbl.textContent = `${state.emiYears} Years`;
    const principal = price * (1 - state.emiDownPct / 100);
    const r = 0.16 / 12;
    const n = state.emiYears * 12;
    const emi = Math.round((principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
    if (resEl) resEl.textContent = formatPkrExact(emi);
    return;
  }

  if (t.id === 'review-rating-range') {
    const lbl = document.getElementById('review-rating-val');
    if (lbl) lbl.textContent = t.value;
  }
});

// Drag & drop support for Sell Your Car upload zone
document.addEventListener('dragover', (e) => {
  if (e.target.closest('#sell-dropzone')) e.preventDefault();
});
document.addEventListener('drop', (e) => {
  if (e.target.closest('#sell-dropzone')) {
    e.preventDefault();
    handleSellFiles(e.dataTransfer?.files);
  }
});

// Form Submissions
document.addEventListener('submit', (e) => {
  const form = e.target;
  e.preventDefault();
  const fd = new FormData(form);

  if (form.id === 'hero-search-form') {
    const budget = String(fd.get('budget') || '');
    const [minPrice, maxPrice] = budget ? budget.split('-') : ['', ''];
    state.filters = {
      ...DEFAULT_FILTERS,
      brand: String(fd.get('brand') || ''),
      model: String(fd.get('model') || ''),
      city: String(fd.get('city') || ''),
      minPrice,
      maxPrice,
    };
    navigate('buy');
    return;
  }

  if (form.id === 'sell-car-form') {
    const brand = String(fd.get('brand') || '').trim();
    const model = String(fd.get('model') || '').trim();
    const variant = String(fd.get('variant') || '').trim();
    const pricePkr = Number(fd.get('pricePkr') || 0);
    const sellerName = String(fd.get('sellerName') || '').trim();
    const sellerPhone = String(fd.get('sellerPhone') || '').trim();

    if (!brand || !model || !pricePkr || !sellerName || !sellerPhone) {
      state.sellError = 'Please enter Brand, Model, Asking Price, Seller Name, and Phone Number.';
      render();
      return;
    }
    if (pricePkr < 100000) {
      state.sellError = 'Please enter a valid price in PKR (e.g., 4500000 for 45 Lacs).';
      render();
      return;
    }

    const condition = String(fd.get('condition') || 'used');
    const fuelType = String(fd.get('fuelType') || 'Petrol');
    const bodyType = String(fd.get('bodyType') || 'sedan');
    const transmission = String(fd.get('transmission') || 'Automatic');
    const city = String(fd.get('city') || 'Lahore');
    const year = Number(fd.get('year') || 2023);
    const colorName = String(fd.get('colorName') || 'Super White');
    const chosenColor = COLOR_OPTIONS.find((c) => c.name === colorName) || COLOR_OPTIONS[0];
    const id = `user-car-${Date.now()}`;
    const title = `${brand} ${model}${variant ? ` ${variant}` : ''}`;

    state.userCars.unshift({
      id,
      brand,
      model,
      variant: variant || 'Standard',
      title,
      year,
      pricePkr,
      mileageKm: condition === 'new' ? 0 : Math.max(0, Number(fd.get('mileageKm') || 0)),
      city,
      registeredIn: condition === 'new' ? 'Unregistered' : city,
      condition,
      bodyType,
      fuelType,
      transmission,
      engineCc: fuelType === 'Electric' ? 'Electric Drive' : '1500 cc',
      horsepower: fuelType === 'Electric' ? '180 hp' : '118 hp',
      fuelAverage:
        fuelType === 'Hybrid' ? '17–19 km/L' : fuelType === 'Electric' ? '340 km / charge' : '13–15 km/L',
      seating: bodyType === 'suv' ? 7 : 5,
      airbags: 2,
      assembly: 'Local',
      colorName: chosenColor.name,
      colorHex: chosenColor.hex,
      accentHex: chosenColor.accent,
      featured: false,
      verified: false,
      sellerName,
      sellerPhone,
      sellerType: 'Individual',
      postedDate: 'Just now',
      description:
        String(fd.get('description') || '').trim() ||
        `${year} ${title} in clean condition, available for inspection in ${city}.`,
      features: [`${transmission} Transmission`, `${fuelType} Engine`, 'Power Steering', 'Air Conditioning', 'ABS Brakes'],
      customImages: state.sellImages.length ? [...state.sellImages] : undefined,
      ownerId: state.user?.id || 'guest-owner',
    });

    persist();
    state.sellImages = [];
    state.sellError = '';
    state.sellSuccessCarId = id;
    showToast('Your car listing is now live in Buy Cars and My Listings.', 'success');
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (form.id === 'contact-seller-form') {
    const car = getAllCars(state).find((c) => c.id === state.contactCarId);
    const name = String(fd.get('name') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();
    if (!car || !name || !phone || !message) {
      state.contactSellerError = 'Please fill in your name, phone number, and message.';
      modalRoot.innerHTML = renderModals();
      return;
    }
    state.inquiries.unshift({
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      carId: car.id,
      carTitle: car.title,
      carPricePkr: car.pricePkr,
      sellerName: car.sellerName,
      sellerPhone: car.sellerPhone,
      senderName: name,
      senderPhone: phone,
      senderEmail: email || 'buyer@autosphere.pk',
      message,
      createdAt: new Date().toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'Sent',
    });
    persist();
    state.contactSellerSubmitted = true;
    state.contactSellerError = '';
    showToast('Inquiry sent and saved in My Inquiries.', 'success');
    modalRoot.innerHTML = renderModals();
    return;
  }

  if (form.id === 'cod-checkout-form') {
    const customerName = String(fd.get('customerName') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    const city = String(fd.get('city') || 'Lahore');
    const address = String(fd.get('address') || '').trim();
    if (!customerName || !phone || !address) {
      state.cartError = 'Please complete your name, phone number, and delivery address.';
      drawerRoot.innerHTML = renderCartDrawer();
      return;
    }
    const items = state.cart
      .map((ci) => {
        const p = STORE_PRODUCTS.find((x) => x.id === ci.productId);
        return p ? { productId: p.id, name: p.name, pricePkr: p.pricePkr, quantity: ci.quantity } : null;
      })
      .filter(Boolean);
    const subtotalPkr = items.reduce((s, i) => s + i.pricePkr * i.quantity, 0);
    const shippingPkr = subtotalPkr >= FREE_DELIVERY_THRESHOLD ? 0 : FLAT_SHIPPING;
    const id = `AS-${Math.floor(1000 + Math.random() * 9000)}`;
    state.orders.unshift({
      id,
      createdAt: new Date().toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' }),
      customerName,
      phone,
      city,
      address,
      items,
      subtotalPkr,
      shippingPkr,
      totalPkr: subtotalPkr + shippingPkr,
      status: 'Confirmed — Cash on Delivery',
    });
    state.cart = [];
    state.cartOrderConfirmedId = id;
    state.cartCheckoutStep = false;
    state.cartError = '';
    persist();
    showToast(`Order ${id} placed successfully!`, 'success');
    drawerRoot.innerHTML = renderCartDrawer();
    if (state.route === 'store') mainEl.innerHTML = renderAutoStorePage(state);
    return;
  }

  if (form.id === 'write-review-form') {
    const carId = String(fd.get('carId') || '');
    const car = getAllCars(state).find((c) => c.id === carId) || getAllCars(state)[0];
    const reviewerName = String(fd.get('reviewerName') || '').trim();
    const headline = String(fd.get('headline') || '').trim();
    const fullReview = String(fd.get('fullReview') || '').trim();
    const rating = Number(fd.get('rating') || 5);
    if (!reviewerName || !headline || !fullReview) {
      state.reviewError = 'Please complete your name, review headline, and detailed feedback.';
      modalRoot.innerHTML = renderModals();
      return;
    }
    const pros = String(fd.get('pros') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const cons = String(fd.get('cons') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    state.reviews.unshift({
      id: `rev-${Date.now()}`,
      carId: car.id,
      brand: car.brand,
      carName: car.title,
      bodyType: car.bodyType,
      colorHex: car.colorHex,
      reviewerName,
      city: String(fd.get('city') || 'Lahore'),
      date: 'Just now',
      rating,
      styleRating: rating,
      comfortRating: Math.max(3, rating - 0.2),
      fuelRating: rating,
      performanceRating: rating,
      valueRating: Math.max(3, rating - 0.1),
      headline,
      summary: fullReview.slice(0, 150),
      fullReview,
      pros: pros.length ? pros : ['Good daily comfort', 'Reliable driving feel'],
      cons: cons.length ? cons : ['Resale & fuel depend on driving habits'],
      ownershipDuration: 'Verified Owner',
    });
    persist();
    state.writeReviewOpen = false;
    state.reviewError = '';
    showToast('Thank you! Your car review has been published.', 'success');
    render();
    return;
  }

  if (form.id === 'contact-form') {
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();
    if (!name || !email || !message) {
      state.contactError = 'Please fill in your name, email, and message.';
      render();
      return;
    }
    state.contactSubmitted = true;
    state.contactError = '';
    showToast('Message submitted. Our team will respond shortly.', 'success');
    render();
    return;
  }

  if (form.id === 'login-form') {
    const email = String(fd.get('email') || '').trim();
    const password = String(fd.get('password') || '');
    if (!email || password.length < 4) {
      state.authError = 'Please enter a valid email address and password (min 4 characters).';
      render();
      return;
    }
    const localName = email.split('@')[0].replace(/[._-]/g, ' ');
    const displayName = localName
      .split(' ')
      .filter(Boolean)
      .map((s) => s[0].toUpperCase() + s.slice(1))
      .join(' ');
    state.user = {
      id: `user-${Date.now()}`,
      fullName: displayName || 'AUTOSPHERE Member',
      email,
      phone: '0300-4567890',
      city: 'Lahore',
      joinedDate: 'March 2026',
    };
    persist();
    showToast(`Welcome, ${state.user.fullName.split(' ')[0]}!`, 'success');
    navigate('dashboard', { dashboardTab: 'account' });
    return;
  }

  if (form.id === 'signup-form') {
    const fullName = String(fd.get('fullName') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    const city = String(fd.get('city') || 'Lahore');
    const password = String(fd.get('password') || '');
    if (!fullName || !email || !phone || password.length < 6) {
      state.authError = 'Please complete all fields (password must be at least 6 characters).';
      render();
      return;
    }
    state.user = {
      id: `user-${Date.now()}`,
      fullName,
      email,
      phone,
      city,
      joinedDate: 'March 2026',
    };
    persist();
    showToast(`Welcome, ${fullName.split(' ')[0]}!`, 'success');
    navigate('dashboard', { dashboardTab: 'account' });
    return;
  }

  if (form.id === 'profile-form') {
    if (state.user) {
      state.user.fullName = String(fd.get('fullName') || '').trim() || state.user.fullName;
      state.user.phone = String(fd.get('phone') || '').trim() || state.user.phone;
      state.user.city = String(fd.get('city') || state.user.city);
      persist();
      showToast('Profile details updated.', 'success');
      render();
    }
  }
});

// Boot application
render();
