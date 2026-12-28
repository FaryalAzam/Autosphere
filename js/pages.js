// AUTOSPHERE — Pure HTML Template Renderers for All 9 Pages

import {
  BLOG_ARTICLES,
  BRANDS,
  BUDGET_BRACKETS,
  CITIES,
  COLOR_OPTIONS,
  FAQ_ITEMS,
  STORE_CATEGORIES,
  STORE_PRODUCTS,
  TEAM_MEMBERS,
} from './data.js';
import {
  escapeHtml,
  formatKm,
  formatPkrExact,
  formatPkrShort,
  getAllCars,
  getInitials,
} from './state.js';
import { ICONS, renderProductVisual, renderVehicleVisual } from './visuals.js';

const NAV_LINKS = [
  { label: 'Buy Cars', route: 'buy' },
  { label: 'Sell Car', route: 'sell' },
  { label: 'Compare', route: 'compare' },
  { label: 'Reviews', route: 'reviews' },
  { label: 'Auto Store', route: 'store' },
];

export function renderHeader(state) {
  const navHtml = NAV_LINKS.map((item) => {
    const active = state.route === item.route || (item.route === 'buy' && state.route === 'details');
    return `<button type="button" class="nav-link ${active ? 'active' : ''}" data-nav="${item.route}">${item.label}</button>`;
  }).join('');

  const mobileLinks = NAV_LINKS.map((item) => {
    const active = state.route === item.route || (item.route === 'buy' && state.route === 'details');
    return `<button type="button" class="mobile-nav-link ${active ? 'active' : ''}" data-nav="${item.route}">${item.label}</button>`;
  }).join('');

  const ctaLabel = state.user ? 'Dashboard' : 'Sign In';
  const ctaRoute = state.user ? 'dashboard' : 'login';

  return `
    <div class="container header-inner">
      <button type="button" class="brand-mark" data-nav="home">AUTO<span>SPHERE</span></button>
      <nav class="header-nav" aria-label="Main navigation">${navHtml}</nav>
      <div class="header-actions">
        <button type="button" class="btn btn-navy btn-sm header-cta" data-nav="${ctaRoute}">${ctaLabel}</button>
        <button type="button" class="menu-toggle" data-action="toggle-mobile-menu" aria-label="${state.mobileMenuOpen ? 'Close menu' : 'Open menu'}" aria-expanded="${state.mobileMenuOpen}">
          ${state.mobileMenuOpen ? ICONS.x : ICONS.menu}
        </button>
      </div>
    </div>
    ${
      state.mobileMenuOpen
        ? `<div class="mobile-menu">
            <nav class="container mobile-menu-inner" aria-label="Mobile navigation">
              ${mobileLinks}
              <div class="mobile-sublinks">
                <button type="button" class="mobile-sublink" data-nav="about">About Us</button>
                <button type="button" class="mobile-sublink" data-nav="contact">Contact Us</button>
                <button type="button" class="mobile-sublink" data-nav="blog">Blog</button>
                <button type="button" class="mobile-sublink" data-nav="faqs">FAQs</button>
              </div>
              <div class="mobile-auth-btns">
                <button type="button" class="btn btn-navy btn-block" data-nav="${ctaRoute}">${state.user ? 'Open Dashboard' : 'Sign In'}</button>
                ${
                  !state.user
                    ? `<button type="button" class="btn btn-outline btn-block" data-nav="signup">Create Account</button>`
                    : ''
                }
              </div>
            </nav>
          </div>`
        : ''
    }
  `;
}

export function renderFooter(state) {
  return `
    <div class="container footer-inner">
      <div class="footer-grid">
        <div class="footer-brand">
          <button type="button" class="footer-logo" data-nav="home">AUTO<span>SPHERE</span></button>
          <p class="footer-copy">
            Pakistan's complete automotive marketplace for buying and selling verified used and new
            cars, comparing specs side by side, reading real owner reviews, and ordering genuine
            auto accessories.
          </p>
          <p class="footer-cities">Lahore · Karachi · Islamabad · Rawalpindi · Faisalabad · Multan · Peshawar</p>
        </div>

        <div>
          <h3 class="footer-heading">Marketplace</h3>
          <ul class="footer-links">
            <li><button type="button" data-action="buy-condition" data-condition="used">Used Cars</button></li>
            <li><button type="button" data-action="buy-condition" data-condition="new">New Cars</button></li>
            <li><button type="button" data-nav="sell">Sell Your Car</button></li>
            <li><button type="button" data-nav="compare">Car Comparison</button></li>
            <li><button type="button" data-nav="reviews">Car Reviews</button></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Auto Store</h3>
          <ul class="footer-links">
            ${STORE_CATEGORIES.map(
              (c) =>
                `<li><button type="button" data-action="goto-store-cat" data-cat="${escapeHtml(c.name)}">${escapeHtml(c.name)}</button></li>`
            ).join('')}
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Company</h3>
          <ul class="footer-links">
            <li><button type="button" data-nav="about">About Us</button></li>
            <li><button type="button" data-nav="contact">Contact Us</button></li>
            <li><button type="button" data-nav="blog">Blog</button></li>
            <li><button type="button" data-nav="faqs">FAQs</button></li>
            <li><button type="button" data-nav="${state.user ? 'dashboard' : 'login'}">${state.user ? 'User Dashboard' : 'Login / Sign Up'}</button></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© ${new Date().getFullYear()} AUTOSPHERE Pakistan. All rights reserved.</p>
        <div>support@autosphere.pk · UAN: 111-288-677</div>
      </div>
    </div>
  `;
}

export function renderCarCard(car, state) {
  const isFav = state.favourites.includes(car.id);
  const isCmp = state.compareIds.includes(car.id);
  return `
    <article class="car-card">
      <button type="button" class="car-card-media" data-action="open-car" data-car-id="${escapeHtml(car.id)}" aria-label="View details for ${escapeHtml(car.title)}">
        ${renderVehicleVisual({
          bodyType: car.bodyType,
          colorHex: car.colorHex,
          accentHex: car.accentHex,
          customImage: car.customImages?.[0] || '',
          label: `${car.title} in ${car.colorName}`,
        })}
      </button>
      <div class="car-card-body">
        <div class="car-card-top">
          <span>${car.condition === 'new' ? 'New Car' : 'Used Car'} · ${escapeHtml(car.city)}</span>
          <div class="car-card-actions">
            <button type="button" class="icon-action ${isFav ? 'fav-active' : ''}" data-action="toggle-fav" data-car-id="${escapeHtml(car.id)}" title="${isFav ? 'Saved to favourites' : 'Add to favourites'}" aria-label="${isFav ? 'Remove from favourites' : 'Add to favourites'}">
              ${ICONS.heart(isFav)}
            </button>
            <button type="button" class="icon-action ${isCmp ? 'cmp-active' : ''}" data-action="toggle-compare" data-car-id="${escapeHtml(car.id)}" title="${isCmp ? 'Added to compare' : 'Compare this car'}" aria-label="${isCmp ? 'Remove from comparison' : 'Compare this car'}">
              ${ICONS.compare}
            </button>
          </div>
        </div>

        <button type="button" class="car-card-title" data-action="open-car" data-car-id="${escapeHtml(car.id)}">
          ${escapeHtml(car.title)}
        </button>

        <p class="car-card-price tabular-nums">${formatPkrShort(car.pricePkr)}</p>

        <p class="car-card-specs tabular-nums">
          ${car.year}<span class="sep">·</span>${formatKm(car.mileageKm)}<span class="sep">·</span>${escapeHtml(car.fuelType)}<span class="sep">·</span>${escapeHtml(car.transmission)}
        </p>

        <div class="car-card-footer-wrap">
          <div class="car-card-footer">
            <span>${escapeHtml(car.sellerType)}</span>
            <button type="button" class="link-btn link-btn-sm" data-action="open-car" data-car-id="${escapeHtml(car.id)}">View Details</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

export function renderHomePage(state) {
  const cars = getAllCars(state);
  const featuredCars = cars.filter((c) => c.featured).slice(0, 6);
  const newCars = cars.filter((c) => c.condition === 'new').slice(0, 3);
  const brandCounts = {};
  cars.forEach((c) => {
    brandCounts[c.brand] = (brandCounts[c.brand] || 0) + 1;
  });

  const filteredModels = Array.from(
    new Set(
      (state.heroBrand ? cars.filter((c) => c.brand === state.heroBrand) : cars).map((c) => c.model)
    )
  ).sort();

  return `
    <div class="page-enter">
      <section class="hero">
        <div class="container hero-inner">
          <div class="hero-grid">
            <div>
              <p class="hero-kicker">Pakistan's trusted automotive marketplace</p>
              <h1 class="hero-title">Find the right car across Pakistan</h1>
              <p class="hero-subtitle">
                Explore inspected used cars, brand-new dealership models, side-by-side comparisons,
                honest owner reviews, and genuine auto store essentials in one place.
              </p>
            </div>
            <div class="hero-showcase">
              ${renderVehicleVisual({
                bodyType: 'sedan',
                colorHex: '#C81E2B',
                accentHex: '#7F1D1D',
                label: 'Red performance sedan in studio lighting',
                darkBg: true,
              })}
            </div>
          </div>

          <form class="hero-search-card" id="hero-search-form" aria-label="Search cars">
            <div class="hero-search-grid">
              <div>
                <label class="field-label-xs" for="hero-brand">Brand</label>
                <select class="select" id="hero-brand" name="brand">
                  <option value="">All Brands</option>
                  ${BRANDS.map((b) => `<option value="${b}" ${state.heroBrand === b ? 'selected' : ''}>${b}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="field-label-xs" for="hero-model">Model</label>
                <select class="select" id="hero-model" name="model">
                  <option value="">All Models</option>
                  ${filteredModels.map((m) => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="field-label-xs" for="hero-city">City</label>
                <select class="select" id="hero-city" name="city">
                  <option value="">All Cities</option>
                  ${CITIES.map((c) => `<option value="${c}">${c}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="field-label-xs" for="hero-budget">Budget</label>
                <select class="select" id="hero-budget" name="budget">
                  <option value="">Any Budget</option>
                  ${BUDGET_BRACKETS.map((b) => `<option value="${b.min}-${b.max}">${b.label}</option>`).join('')}
                </select>
              </div>
              <div class="hero-search-submit">
                <button type="submit" class="btn btn-crimson btn-block" style="height:44px">
                  ${ICONS.search} Search Cars
                </button>
              </div>
            </div>
          </form>

          <div class="hero-stats">
            <div>
              <p class="hero-stat-value tabular-nums">${cars.length}+</p>
              <p class="hero-stat-label">Active car listings</p>
            </div>
            <div>
              <p class="hero-stat-value tabular-nums">${BRANDS.length}</p>
              <p class="hero-stat-label">Top automotive brands</p>
            </div>
            <div>
              <p class="hero-stat-value tabular-nums">${CITIES.length}</p>
              <p class="hero-stat-label">Major cities covered</p>
            </div>
            <div>
              <p class="hero-stat-value tabular-nums">4</p>
              <p class="hero-stat-label">Auto store categories</p>
            </div>
          </div>
        </div>
      </section>

      <section class="container section">
        <div class="section-header">
          <div>
            <h2 class="section-title">Featured Cars</h2>
            <p class="section-subtitle">Hand-picked verified listings from trusted individuals and dealerships.</p>
          </div>
          <button type="button" class="link-btn" data-action="buy-condition" data-condition="all">
            View all cars ${ICONS.arrowRight}
          </button>
        </div>
        <div class="cars-grid">
          ${featuredCars.map((c) => renderCarCard(c, state)).join('')}
        </div>
      </section>

      <section class="container section">
        <div class="section-header section-header-border">
          <div>
            <h2 class="section-title">Browse Cars</h2>
            <p class="section-subtitle">Quickly jump to listings by manufacturer or your target price bracket.</p>
          </div>
          <div class="segmented" role="tablist" aria-label="Browse cars mode">
            <button type="button" class="segmented-btn ${state.browseTab === 'brand' ? 'active' : ''}" data-action="set-browse-tab" data-tab="brand">By Brand</button>
            <button type="button" class="segmented-btn ${state.browseTab === 'budget' ? 'active' : ''}" data-action="set-browse-tab" data-tab="budget">By Budget</button>
          </div>
        </div>
        ${
          state.browseTab === 'brand'
            ? `<div class="brand-grid">
                ${BRANDS.map(
                  (b) => `<button type="button" class="brand-tile" data-action="browse-brand" data-brand="${b}">
                    <span class="brand-tile-name">${b}</span>
                    <span class="tile-meta tabular-nums">${brandCounts[b] || 0} ${(brandCounts[b] || 0) === 1 ? 'listing' : 'listings'}</span>
                  </button>`
                ).join('')}
              </div>`
            : `<div class="budget-grid">
                ${BUDGET_BRACKETS.map(
                  (b) => `<button type="button" class="budget-tile" data-action="browse-budget" data-min="${b.min}" data-max="${b.max}">
                    <span class="budget-tile-name tabular-nums">${b.label}</span>
                    <span class="tile-meta">${b.note}</span>
                  </button>`
                ).join('')}
              </div>`
        }
      </section>

      <section class="container section">
        <div class="section-header">
          <div>
            <h2 class="section-title">New Cars</h2>
            <p class="section-subtitle">Latest zero-meter releases available through authorized dealerships.</p>
          </div>
          <button type="button" class="link-btn" data-action="buy-condition" data-condition="new">
            Browse all new cars ${ICONS.arrowRight}
          </button>
        </div>
        <div class="cars-grid">
          ${newCars.map((c) => renderCarCard(c, state)).join('')}
        </div>
      </section>

      <section class="container section">
        <div class="sell-banner">
          <div class="sell-banner-copy">
            <h2 class="sell-banner-title">Sell your car fast and reach serious buyers</h2>
            <p class="sell-banner-text">
              Post your vehicle free in under two minutes. Upload photos directly from your phone
              or laptop, set your asking price, and manage buyer inquiries from your dashboard.
            </p>
            <div class="sell-banner-actions">
              <button type="button" class="btn btn-crimson btn-lg" data-nav="sell">Post Your Car Ad</button>
              <button type="button" class="btn btn-outline-white btn-lg" data-nav="compare">Compare Cars</button>
            </div>
          </div>
          <div class="sell-banner-media">
            ${renderVehicleVisual({
              bodyType: 'suv',
              colorHex: '#E8ECEF',
              accentHex: '#94A3B8',
              darkBg: true,
              label: 'White SUV featured in sell your car banner',
            })}
          </div>
        </div>
      </section>

      <section class="container section">
        <div class="section-header">
          <div>
            <h2 class="section-title">Auto Store Categories</h2>
            <p class="section-subtitle">Genuine accessories, electronics, detailing supplies, and tyres with Cash on Delivery.</p>
          </div>
          <button type="button" class="link-btn" data-action="goto-store-cat" data-cat="All">
            Visit Auto Store ${ICONS.arrowRight}
          </button>
        </div>
        <div class="store-cat-grid">
          ${STORE_CATEGORIES.map(
            (cat) => `<button type="button" class="store-cat-card" data-action="goto-store-cat" data-cat="${escapeHtml(cat.name)}">
              ${renderProductVisual(cat.visualKind, cat.name)}
              <div class="store-cat-body">
                <p class="store-cat-meta">${escapeHtml(cat.countLabel)}</p>
                <h3 class="store-cat-title">${escapeHtml(cat.name)}</h3>
                <p class="store-cat-desc">${escapeHtml(cat.shortDesc)}</p>
              </div>
            </button>`
          ).join('')}
        </div>
      </section>
    </div>
  `;
}

function renderFilterFields(state) {
  const cars = getAllCars(state);
  const f = state.filters;
  const models = Array.from(
    new Set((f.brand ? cars.filter((c) => c.brand === f.brand) : cars).map((c) => c.model))
  ).sort();

  return `
    <div class="filter-panel-head">
      <h2 class="font-display" style="font-size:16px;font-weight:700">Filters</h2>
      <button type="button" class="link-btn link-btn-sm" data-action="reset-filters">
        ${ICONS.reset} Reset
      </button>
    </div>

    <div class="filter-group">
      <label class="field-label-xs">Brand</label>
      <select class="select select-sm" data-filter="brand">
        <option value="">All Brands</option>
        ${BRANDS.map((b) => `<option value="${b}" ${f.brand === b ? 'selected' : ''}>${b}</option>`).join('')}
      </select>
    </div>

    <div class="filter-group">
      <label class="field-label-xs">Model</label>
      <select class="select select-sm" data-filter="model">
        <option value="">All Models</option>
        ${models.map((m) => `<option value="${escapeHtml(m)}" ${f.model === m ? 'selected' : ''}>${escapeHtml(m)}</option>`).join('')}
      </select>
    </div>

    <div class="filter-group">
      <label class="field-label-xs">City</label>
      <select class="select select-sm" data-filter="city">
        <option value="">All Cities</option>
        ${CITIES.map((c) => `<option value="${c}" ${f.city === c ? 'selected' : ''}>${c}</option>`).join('')}
      </select>
    </div>

    <div class="filter-group">
      <label class="field-label-xs">Price Range (PKR)</label>
      <div class="price-pair">
        <select class="select select-sm" data-filter="minPrice" style="font-size:12px" aria-label="Minimum price">
          <option value="">Min</option>
          <option value="2000000" ${f.minPrice === '2000000' ? 'selected' : ''}>20 Lacs</option>
          <option value="3500000" ${f.minPrice === '3500000' ? 'selected' : ''}>35 Lacs</option>
          <option value="6000000" ${f.minPrice === '6000000' ? 'selected' : ''}>60 Lacs</option>
          <option value="9000000" ${f.minPrice === '9000000' ? 'selected' : ''}>90 Lacs</option>
          <option value="12000000" ${f.minPrice === '12000000' ? 'selected' : ''}>1.2 Crore</option>
        </select>
        <select class="select select-sm" data-filter="maxPrice" style="font-size:12px" aria-label="Maximum price">
          <option value="">Max</option>
          <option value="3500000" ${f.maxPrice === '3500000' ? 'selected' : ''}>35 Lacs</option>
          <option value="6000000" ${f.maxPrice === '6000000' ? 'selected' : ''}>60 Lacs</option>
          <option value="9000000" ${f.maxPrice === '9000000' ? 'selected' : ''}>90 Lacs</option>
          <option value="15000000" ${f.maxPrice === '15000000' ? 'selected' : ''}>1.5 Crore</option>
          <option value="25000000" ${f.maxPrice === '25000000' ? 'selected' : ''}>2.5 Crore</option>
        </select>
      </div>
    </div>

    <div class="filter-group">
      <label class="field-label-xs">Minimum Year</label>
      <select class="select select-sm" data-filter="minYear">
        <option value="">Any Year</option>
        <option value="2025" ${f.minYear === '2025' ? 'selected' : ''}>2025</option>
        <option value="2024" ${f.minYear === '2024' ? 'selected' : ''}>2024 &amp; newer</option>
        <option value="2023" ${f.minYear === '2023' ? 'selected' : ''}>2023 &amp; newer</option>
        <option value="2020" ${f.minYear === '2020' ? 'selected' : ''}>2020 &amp; newer</option>
      </select>
    </div>

    <div class="filter-group">
      <label class="field-label-xs">Fuel Type</label>
      <select class="select select-sm" data-filter="fuelType">
        <option value="">All Fuel Types</option>
        ${['Petrol', 'Hybrid', 'Diesel', 'Electric'].map((ft) => `<option value="${ft}" ${f.fuelType === ft ? 'selected' : ''}>${ft}</option>`).join('')}
      </select>
    </div>

    <div class="filter-group" style="margin-bottom:0">
      <label class="field-label-xs">Transmission</label>
      <select class="select select-sm" data-filter="transmission">
        <option value="">All Transmissions</option>
        ${['Automatic', 'CVT', 'AGS', 'Manual'].map((tr) => `<option value="${tr}" ${f.transmission === tr ? 'selected' : ''}>${tr}</option>`).join('')}
      </select>
    </div>
  `;
}

export function getFilteredCars(state) {
  const f = state.filters;
  const q = f.query.trim().toLowerCase();
  const minY = f.minYear ? Number(f.minYear) : 0;
  const minP = f.minPrice ? Number(f.minPrice) : 0;
  const maxP = f.maxPrice ? Number(f.maxPrice) : Infinity;

  const list = getAllCars(state).filter((car) => {
    if (f.condition !== 'all' && car.condition !== f.condition) return false;
    if (f.brand && car.brand !== f.brand) return false;
    if (f.model && car.model !== f.model) return false;
    if (f.city && car.city !== f.city) return false;
    if (f.fuelType && car.fuelType !== f.fuelType) return false;
    if (f.transmission && car.transmission !== f.transmission) return false;
    if (minY && car.year < minY) return false;
    if (minP && car.pricePkr < minP) return false;
    if (maxP && car.pricePkr > maxP) return false;
    if (q) {
      const hay = `${car.title} ${car.brand} ${car.model} ${car.variant} ${car.city} ${car.fuelType}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  switch (f.sortBy) {
    case 'price-asc':
      list.sort((a, b) => a.pricePkr - b.pricePkr);
      break;
    case 'price-desc':
      list.sort((a, b) => b.pricePkr - a.pricePkr);
      break;
    case 'mileage-asc':
      list.sort((a, b) => a.mileageKm - b.mileageKm);
      break;
    case 'newest':
      list.sort((a, b) => b.year - a.year);
      break;
    default:
      list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }
  return list;
}

export function renderBuyCarsPage(state) {
  const f = state.filters;
  const filtered = getFilteredCars(state);
  const activeCount = [f.brand, f.model, f.city, f.minYear, f.minPrice, f.maxPrice, f.fuelType, f.transmission].filter(Boolean).length;

  return `
    <div class="container page-enter">
      <div class="page-header page-header-row">
        <div>
          <h1 class="page-title">Buy Cars</h1>
          <p class="page-subtitle tabular-nums">Showing ${filtered.length} ${filtered.length === 1 ? 'listing' : 'listings'} across Pakistan</p>
        </div>
        <div class="segmented" role="tablist" aria-label="Vehicle condition">
          ${[
            ['all', 'All Cars'],
            ['used', 'Used Cars'],
            ['new', 'New Cars'],
          ]
            .map(
              ([id, label]) =>
                `<button type="button" class="segmented-btn ${f.condition === id ? 'active' : ''}" data-action="filter-condition" data-condition="${id}">${label}</button>`
            )
            .join('')}
        </div>
      </div>

      <div class="toolbar-row">
        <div class="input-search-wrap">
          <span class="search-icon">${ICONS.search}</span>
          <input type="text" class="input" id="buy-search-input" value="${escapeHtml(f.query)}" placeholder="Search by car name, brand, model, or city..." />
        </div>
        <div class="toolbar-controls">
          <button type="button" class="btn btn-outline mobile-filter-btn" style="height:44px" data-action="open-mobile-filters">
            ${ICONS.sliders} Filters${activeCount ? ` (${activeCount})` : ''}
          </button>
          <select class="select" data-filter="sortBy" style="width:auto;min-width:190px" aria-label="Sort cars">
            <option value="featured" ${f.sortBy === 'featured' ? 'selected' : ''}>Sort: Featured</option>
            <option value="newest" ${f.sortBy === 'newest' ? 'selected' : ''}>Year: Newest First</option>
            <option value="price-asc" ${f.sortBy === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
            <option value="price-desc" ${f.sortBy === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
            <option value="mileage-asc" ${f.sortBy === 'mileage-asc' ? 'selected' : ''}>Mileage: Lowest First</option>
          </select>
          ${
            state.compareIds.length
              ? `<button type="button" class="btn btn-navy tabular-nums" style="height:44px" data-nav="compare">Compare (${state.compareIds.length})</button>`
              : ''
          }
        </div>
      </div>

      <div class="buy-layout">
        <aside class="filter-sidebar">
          <div class="surface-card filter-sticky">
            ${renderFilterFields(state)}
          </div>
        </aside>
        <div>
          ${
            filtered.length === 0
              ? `<div class="empty-state">
                  <h3 class="font-display" style="font-size:18px;font-weight:700">No cars match your filters</h3>
                  <p style="margin-top:6px;font-size:14px;color:var(--muted)">Try clearing a few filters or expanding your budget range.</p>
                  <button type="button" class="btn btn-navy" style="margin-top:18px" data-action="reset-filters">Reset All Filters</button>
                </div>`
              : `<div class="buy-cars-grid">${filtered.map((c) => renderCarCard(c, state)).join('')}</div>`
          }
        </div>
      </div>
    </div>
  `;
}

export function renderMobileFiltersDrawer(state) {
  const filtered = getFilteredCars(state);
  return `
    <div class="overlay overlay-drawer">
      <div style="position:fixed;inset:0" data-action="close-drawer"></div>
      <div class="drawer-panel" style="max-width:320px">
        <div class="drawer-head">
          <h2 class="font-display" style="font-size:18px;font-weight:700">Filter Cars</h2>
          <button type="button" class="icon-action" data-action="close-drawer" aria-label="Close filters">${ICONS.x}</button>
        </div>
        <div class="drawer-body" style="padding:20px">${renderFilterFields(state)}</div>
        <div class="drawer-footer">
          <button type="button" class="btn btn-navy btn-block" data-action="close-drawer">Show ${filtered.length} Results</button>
        </div>
      </div>
    </div>
  `;
}

function calcInstallment(pricePkr, downPct, years) {
  const principal = pricePkr * (1 - downPct / 100);
  const r = 0.16 / 12;
  const n = years * 12;
  return Math.round((principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
}

export function renderCarDetailsPage(state) {
  const cars = getAllCars(state);
  const car = cars.find((c) => c.id === state.selectedCarId) || cars[0];
  const hasCustom = Boolean(car.customImages && car.customImages.length > 0);
  const isFav = state.favourites.includes(car.id);
  const isCmp = state.compareIds.includes(car.id);
  const related = cars
    .filter((c) => c.id !== car.id && (c.bodyType === car.bodyType || c.brand === car.brand))
    .slice(0, 3);
  const emi = calcInstallment(car.pricePkr, state.emiDownPct, state.emiYears);

  const specRows = [
    ['Brand', car.brand],
    ['Model Year', String(car.year)],
    ['Mileage', formatKm(car.mileageKm)],
    ['Engine / Battery', car.engineCc],
    ['Horsepower', car.horsepower],
    ['Fuel Type', car.fuelType],
    ['Transmission', car.transmission],
    ['Fuel Average', car.fuelAverage],
    ['Registered In', car.registeredIn],
    ['Assembly', car.assembly],
    ['Color', car.colorName],
    ['Seating & Airbags', `${car.seating} Seats · ${car.airbags} Airbags`],
  ];

  return `
    <div class="container page-enter" style="padding-top:32px">
      <button type="button" class="back-link" data-nav="buy">${ICONS.arrowLeft} Back to Buy Cars</button>

      <div class="details-layout">
        <div>
          <div class="gallery-frame">
            <div class="gallery-main">
              ${renderVehicleVisual({
                bodyType: car.bodyType,
                colorHex: car.colorHex,
                accentHex: car.accentHex,
                customImage: hasCustom ? car.customImages[state.activeCustomImgIdx] || car.customImages[0] : '',
                angle: state.activeAngle,
                label: `${car.title} ${state.activeAngle} view`,
              })}
            </div>
            <div class="gallery-thumbs">
              ${
                hasCustom
                  ? car.customImages
                      .map(
                        (img, idx) =>
                          `<button type="button" class="thumb-img-btn ${state.activeCustomImgIdx === idx ? 'active' : ''}" data-action="set-custom-img" data-idx="${idx}"><img src="${img}" alt="Upload ${idx + 1}" /></button>`
                      )
                      .join('')
                  : ['side', 'front', 'rear']
                      .map(
                        (a) =>
                          `<button type="button" class="thumb-btn ${state.activeAngle === a ? 'active' : ''}" data-action="set-angle" data-angle="${a}">${a.charAt(0).toUpperCase() + a.slice(1)} View</button>`
                      )
                      .join('')
              }
            </div>
          </div>

          <section class="surface-card details-block">
            <h2 class="font-display" style="font-size:20px;font-weight:700">Specifications</h2>
            <dl class="specs-grid">
              ${specRows
                .map(
                  ([k, v]) => `<div class="spec-cell">
                    <dt>${escapeHtml(k)}</dt>
                    <dd class="tabular-nums">${escapeHtml(v)}</dd>
                  </div>`
                )
                .join('')}
            </dl>
          </section>

          <section class="surface-card details-block">
            <h2 class="font-display" style="font-size:20px;font-weight:700">Overview</h2>
            <p style="margin-top:12px;max-width:65ch;line-height:1.65;color:#475569">${escapeHtml(car.description)}</p>
            <h3 class="font-display" style="margin-top:28px;font-size:16px;font-weight:700">Key Features</h3>
            <ul class="features-grid">
              ${car.features
                .map(
                  (feat) =>
                    `<li class="check-item"><span style="color:var(--navy);margin-top:2px">${ICONS.check}</span><span>${escapeHtml(feat)}</span></li>`
                )
                .join('')}
            </ul>
          </section>
        </div>

        <aside>
          <div class="details-sidebar-sticky">
            <div class="surface-card details-summary-card">
              <p style="font-size:12px;color:var(--muted-light)">${car.condition === 'new' ? 'New Car' : 'Used Car'} · Posted ${escapeHtml(car.postedDate)}</p>
              <h1 class="font-display" style="margin-top:4px;font-size:24px;font-weight:700;line-height:1.2">${escapeHtml(car.title)}</h1>
              <p style="margin-top:6px;display:flex;align-items:center;gap:6px;font-size:14px;color:#475569">${ICONS.mapPin} ${escapeHtml(car.city)}</p>

              <p class="details-price tabular-nums">${formatPkrShort(car.pricePkr)}</p>
              <p style="font-size:12px;color:var(--muted-light)" class="tabular-nums">${formatPkrExact(car.pricePkr)}</p>

              <div class="details-btn-stack">
                <button type="button" class="btn btn-crimson btn-block btn-lg" data-action="open-contact-seller" data-car-id="${escapeHtml(car.id)}">Contact Seller</button>
                <button type="button" class="btn btn-outline-navy btn-block tabular-nums" data-action="toggle-phone">
                  ${ICONS.phone} ${state.showPhone ? escapeHtml(car.sellerPhone) : 'Show Phone Number'}
                </button>
              </div>

              <div class="details-btn-pair">
                <button type="button" class="btn btn-sm ${isFav ? 'btn-active-fav' : 'btn-outline'}" data-action="toggle-fav" data-car-id="${escapeHtml(car.id)}">
                  ${ICONS.heart(isFav)} ${isFav ? 'Saved' : 'Favourite'}
                </button>
                <button type="button" class="btn btn-sm ${isCmp ? 'btn-active-cmp' : 'btn-outline'}" data-action="toggle-compare" data-car-id="${escapeHtml(car.id)}">
                  ${ICONS.compare} ${isCmp ? 'Compared' : 'Compare'}
                </button>
              </div>

              <div class="seller-box">
                <p style="font-weight:600;font-size:14px">${escapeHtml(car.sellerName)}</p>
                <p style="margin-top:4px;display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted-light)">
                  ${ICONS.shieldCheck} ${escapeHtml(car.sellerType)} · ${car.verified ? 'Verified listing' : 'Community seller'}
                </p>
              </div>
            </div>

            <div class="surface-card details-summary-card">
              <h2 class="font-display" style="font-size:16px;font-weight:700">Installment Estimator</h2>
              <p style="margin-top:2px;font-size:12px;color:var(--muted-light)">Indicative estimate at 16% markup per annum</p>

              <div style="margin-top:16px">
                <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600">
                  <span>Down Payment</span>
                  <span class="tabular-nums" id="emi-down-label">${state.emiDownPct}%</span>
                </div>
                <input type="range" class="range-input" id="emi-down-range" min="20" max="60" step="5" value="${state.emiDownPct}" data-price="${car.pricePkr}" />
              </div>

              <div style="margin-top:14px">
                <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600">
                  <span>Tenure</span>
                  <span class="tabular-nums" id="emi-years-label">${state.emiYears} Years</span>
                </div>
                <input type="range" class="range-input" id="emi-years-range" min="1" max="7" step="1" value="${state.emiYears}" data-price="${car.pricePkr}" />
              </div>

              <div class="emi-box">
                <p style="font-size:12px;color:var(--muted-light)">Estimated Monthly Payment</p>
                <p class="font-display tabular-nums" id="emi-result" style="margin-top:2px;font-size:20px;font-weight:700;color:var(--navy)">${formatPkrExact(emi)}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      ${
        related.length
          ? `<section class="section">
              <h2 class="section-title">Similar Cars</h2>
              <div class="cars-grid">${related.map((rc) => renderCarCard(rc, state)).join('')}</div>
            </section>`
          : ''
      }
    </div>
  `;
}

export function renderSellCarPage(state) {
  if (state.sellSuccessCarId) {
    return `
      <div class="container container-narrow page-enter" style="padding-top:80px;padding-bottom:80px;text-align:center">
        <div class="surface-card" style="padding:40px">
          ${ICONS.checkCircle}
          <h1 class="font-display" style="margin-top:16px;font-size:24px;font-weight:700">Your Car Ad is Live</h1>
          <p style="margin-top:8px;font-size:14px;color:var(--muted)">Your listing now appears in Buy Cars and inside your User Dashboard under My Listings.</p>
          <div style="margin-top:24px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px">
            <button type="button" class="btn btn-navy" data-action="open-car" data-car-id="${escapeHtml(state.sellSuccessCarId)}">View My Listing</button>
            <button type="button" class="btn btn-outline" data-action="goto-dashboard-tab" data-tab="listings">Manage in Dashboard</button>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="container container-narrow page-enter">
      <div class="page-header">
        <h1 class="page-title">Sell Your Car</h1>
        <p class="page-subtitle">Post your vehicle free in minutes. Buyers can inspect your details and send inquiries directly.</p>
      </div>

      <form id="sell-car-form" class="form-stack">
        ${state.sellError ? `<div class="form-error">${escapeHtml(state.sellError)}</div>` : ''}

        <section class="surface-card form-section">
          <h2 class="font-display" style="font-size:18px;font-weight:700">Car Information</h2>
          <div class="form-grid-3">
            <div>
              <label class="field-label">Brand *</label>
              <select class="select" name="brand">
                ${BRANDS.map((b) => `<option value="${b}">${b}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="field-label">Model *</label>
              <input class="input" type="text" name="model" placeholder="e.g. Civic, Corolla, Alto" />
            </div>
            <div>
              <label class="field-label">Variant</label>
              <input class="input" type="text" name="variant" placeholder="e.g. VXL AGS, Altis 1.6" />
            </div>
            <div>
              <label class="field-label">Manufacturing Year *</label>
              <select class="select" name="year">
                ${Array.from({ length: 16 }, (_, i) => String(2026 - i)).map((y) => `<option value="${y}" ${y === '2023' ? 'selected' : ''}>${y}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="field-label">Asking Price (PKR) *</label>
              <input class="input tabular-nums" type="number" name="pricePkr" placeholder="e.g. 5200000" />
            </div>
            <div>
              <label class="field-label">Mileage (km)</label>
              <input class="input tabular-nums" type="number" name="mileageKm" id="sell-mileage" placeholder="e.g. 32000" />
            </div>
            <div>
              <label class="field-label">Fuel Type</label>
              <select class="select" name="fuelType">
                <option value="Petrol">Petrol</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
              </select>
            </div>
            <div>
              <label class="field-label">Transmission</label>
              <select class="select" name="transmission">
                <option value="Automatic">Automatic</option>
                <option value="CVT">CVT</option>
                <option value="AGS">AGS</option>
                <option value="Manual">Manual</option>
              </select>
            </div>
            <div>
              <label class="field-label">City / Location</label>
              <select class="select" name="city">
                ${CITIES.map((c) => `<option value="${c}">${c}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="field-label">Body Type</label>
              <select class="select" name="bodyType">
                <option value="sedan">Sedan</option>
                <option value="hatchback">Hatchback</option>
                <option value="suv">SUV</option>
                <option value="crossover">Crossover</option>
                <option value="pickup">Pickup / 4x4</option>
                <option value="electric">Electric SUV</option>
              </select>
            </div>
            <div>
              <label class="field-label">Condition</label>
              <select class="select" name="condition" id="sell-condition">
                <option value="used">Used</option>
                <option value="new">New (Zero Meter)</option>
              </select>
            </div>
            <div>
              <label class="field-label">Exterior Color</label>
              <select class="select" name="colorName">
                ${COLOR_OPTIONS.map((c) => `<option value="${c.name}">${c.name}</option>`).join('')}
              </select>
            </div>
          </div>
        </section>

        <section class="surface-card form-section">
          <h2 class="font-display" style="font-size:18px;font-weight:700">Upload Car Images</h2>
          <p style="margin-top:4px;font-size:12px;color:var(--muted-light)">Add up to 6 photos (JPG, PNG, or WebP). Optional — if left empty, a clean studio preview will be used.</p>
          <input type="file" id="sell-file-input" accept="image/*" multiple class="hidden" />
          <div class="upload-dropzone" id="sell-dropzone" data-action="trigger-upload">
            ${ICONS.imagePlus}
            <p style="margin-top:8px;font-size:14px;font-weight:600">Click to upload or drag photos here</p>
            <p style="margin-top:2px;font-size:12px;color:var(--muted-light)">${state.sellImages.length} / 6 photos uploaded</p>
          </div>
          ${
            state.sellImages.length
              ? `<div class="upload-preview-grid">
                  ${state.sellImages
                    .map(
                      (src, idx) => `<div class="upload-thumb">
                        <img src="${src}" alt="Car upload ${idx + 1}" />
                        <button type="button" class="upload-remove-btn" data-action="remove-sell-img" data-idx="${idx}" aria-label="Remove photo">${ICONS.trash}</button>
                      </div>`
                    )
                    .join('')}
                </div>`
              : ''
          }
        </section>

        <section class="surface-card form-section">
          <h2 class="font-display" style="font-size:18px;font-weight:700">Description &amp; Seller Contact</h2>
          <div style="margin-top:16px;display:flex;flex-direction:column;gap:16px">
            <div>
              <label class="field-label">Car Description</label>
              <textarea class="textarea" rows="4" name="description" placeholder="Share paint condition, service history, token tax status, tyre health, and reason for selling..."></textarea>
            </div>
            <div class="form-grid-2">
              <div>
                <label class="field-label">Your Name *</label>
                <input class="input" type="text" name="sellerName" value="${escapeHtml(state.user?.fullName || '')}" placeholder="Full name" />
              </div>
              <div>
                <label class="field-label">Mobile Number *</label>
                <input class="input tabular-nums" type="tel" name="sellerPhone" value="${escapeHtml(state.user?.phone || '')}" placeholder="0300-1234567" />
              </div>
            </div>
          </div>
        </section>

        <div style="display:flex;flex-wrap:wrap;justify-content:flex-end;gap:12px;padding-bottom:24px">
          <button type="button" class="btn btn-outline btn-lg" data-nav="home">Cancel</button>
          <button type="submit" class="btn btn-crimson btn-lg">Submit Car Listing</button>
        </div>
      </form>
    </div>
  `;
}

export function renderComparePage(state) {
  const cars = getAllCars(state);
  const slots = [0, 1, 2].map((i) => {
    const id = state.compareIds[i];
    return id ? cars.find((c) => c.id === id) || null : null;
  });
  const activeCars = slots.filter(Boolean);

  const presets = [
    ['Corolla Grande vs Civic RS', 'car-1,car-2'],
    ['Sportage AWD vs Tucson GLS', 'car-4,car-5'],
    ['Alto VXL vs Swift GLX', 'car-3,car-8'],
    ['Haval H6 HEV vs BYD Atto 3', 'car-7,car-14'],
  ];

  const rows = [
    ['Price (PKR)', (c) => formatPkrExact(c.pricePkr)],
    ['Condition', (c) => (c.condition === 'new' ? 'Brand New' : 'Used')],
    ['Model Year', (c) => String(c.year)],
    ['City', (c) => c.city],
    ['Mileage', (c) => formatKm(c.mileageKm)],
    ['Body Type', (c) => c.bodyType.charAt(0).toUpperCase() + c.bodyType.slice(1)],
    ['Engine / Battery', (c) => c.engineCc],
    ['Horsepower', (c) => c.horsepower],
    ['Fuel Type', (c) => c.fuelType],
    ['Fuel Average', (c) => c.fuelAverage],
    ['Transmission', (c) => c.transmission],
    ['Seating Capacity', (c) => `${c.seating} Persons`],
    ['Airbags', (c) => String(c.airbags)],
    ['Assembly', (c) => c.assembly],
    ['Registered In', (c) => c.registeredIn],
    ['Color', (c) => c.colorName],
  ];

  return `
    <div class="container page-enter">
      <div class="page-header page-header-row">
        <div>
          <h1 class="page-title">Car Comparison</h1>
          <p class="page-subtitle">Select 2 or 3 cars to compare prices, fuel economy, safety, and specifications side by side.</p>
        </div>
        <label style="display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:500;cursor:pointer">
          <input type="checkbox" id="compare-diff-toggle" ${state.highlightDiff ? 'checked' : ''} style="width:16px;height:16px;accent-color:var(--navy)" />
          Highlight differences
        </label>
      </div>

      <div class="preset-row">
        <span style="font-size:12px;color:var(--muted-light);margin-right:4px">Popular comparisons:</span>
        ${presets
          .map(
            ([label, ids]) =>
              `<button type="button" class="btn btn-outline btn-sm" style="color:var(--navy)" data-action="compare-preset" data-ids="${ids}">${label}</button>`
          )
          .join('')}
      </div>

      <div class="compare-grid">
        ${slots
          .map(
            (slotCar, idx) => `<div class="surface-card compare-slot">
              <div class="compare-slot-head">
                <span>Car ${idx + 1}</span>
                ${
                  slotCar
                    ? `<button type="button" style="display:inline-flex;align-items:center;gap:4px;font-size:12px;color:var(--muted-light)" data-action="clear-compare-slot" data-idx="${idx}">${ICONS.x} Clear</button>`
                    : ''
                }
              </div>
              <div style="padding:16px">
                <select class="select select-sm" data-action="pick-compare-slot" data-idx="${idx}" aria-label="Select car ${idx + 1}">
                  <option value="">Choose a car...</option>
                  ${cars
                    .map(
                      (c) =>
                        `<option value="${escapeHtml(c.id)}" ${slotCar?.id === c.id ? 'selected' : ''}>${escapeHtml(c.title)} (${c.year})</option>`
                    )
                    .join('')}
                </select>
              </div>
              ${
                slotCar
                  ? `<div style="padding:0 16px 16px;display:flex;flex-direction:column;flex:1">
                      ${renderVehicleVisual({
                        bodyType: slotCar.bodyType,
                        colorHex: slotCar.colorHex,
                        accentHex: slotCar.accentHex,
                        customImage: slotCar.customImages?.[0] || '',
                        label: slotCar.title,
                        extraClass: 'rounded',
                      })}
                      <h2 class="font-display" style="margin-top:12px;font-size:16px;font-weight:700">${escapeHtml(slotCar.title)}</h2>
                      <p class="tabular-nums" style="margin-top:2px;font-size:18px;font-weight:700;color:var(--navy)">${formatPkrShort(slotCar.pricePkr)}</p>
                      <button type="button" class="link-btn link-btn-sm" style="margin-top:10px;width:fit-content" data-action="open-car" data-car-id="${escapeHtml(slotCar.id)}">View Full Details</button>
                    </div>`
                  : `<div style="padding:24px 16px 40px;text-align:center;font-size:13px;color:#94A3B8">Select a vehicle from the dropdown above</div>`
              }
            </div>`
          )
          .join('')}
      </div>

      ${
        activeCars.length >= 2
          ? `<div class="compare-table-wrap">
              <table class="compare-table">
                <thead>
                  <tr>
                    <th>Specification</th>
                    ${activeCars.map((c) => `<th>${escapeHtml(c.title)}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${rows
                    .map(([label, getter]) => {
                      const vals = activeCars.map((c) => getter(c));
                      const isDiff = new Set(vals).size > 1;
                      return `<tr class="${state.highlightDiff && isDiff ? 'diff-row' : ''}">
                        <td>${label}</td>
                        ${vals.map((v) => `<td class="tabular-nums">${escapeHtml(v)}</td>`).join('')}
                      </tr>`;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>`
          : `<div class="empty-state" style="margin-top:40px">
              <p class="font-display" style="font-size:18px;font-weight:700">Pick at least 2 cars to view the comparison table</p>
              <p style="margin-top:4px;font-size:14px;color:var(--muted)">Use the dropdowns above or click one of the popular comparisons.</p>
            </div>`
      }
    </div>
  `;
}

export function renderStars(rating) {
  return `<span class="star-amber" aria-label="${rating} out of 5">${[1, 2, 3, 4, 5]
    .map((n) => ICONS.star(n <= Math.round(rating)))
    .join('')}</span>`;
}

export function renderReviewsPage(state) {
  const q = state.reviewQuery.trim().toLowerCase();
  const filtered = state.reviews.filter((r) => {
    if (state.reviewBrand && r.brand !== state.reviewBrand) return false;
    if (q) {
      const hay = `${r.carName} ${r.brand} ${r.headline} ${r.summary} ${r.reviewerName}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return `
    <div class="container page-enter">
      <div class="page-header page-header-row">
        <div>
          <h1 class="page-title">Car Reviews</h1>
          <p class="page-subtitle">Real ownership experiences, fuel economy impressions, pros, and cons from Pakistani drivers.</p>
        </div>
        <button type="button" class="btn btn-crimson" data-action="open-write-review">
          ${ICONS.penLine} Write a Review
        </button>
      </div>

      <div class="toolbar-row">
        <div class="input-search-wrap">
          <span class="search-icon">${ICONS.search}</span>
          <input type="text" class="input" id="review-search-input" value="${escapeHtml(state.reviewQuery)}" placeholder="Search reviews by car model or keyword..." />
        </div>
        <select class="select" id="review-brand-select" style="width:auto;min-width:170px" aria-label="Filter reviews by brand">
          <option value="">All Brands</option>
          ${BRANDS.map((b) => `<option value="${b}" ${state.reviewBrand === b ? 'selected' : ''}>${b}</option>`).join('')}
        </select>
      </div>

      <div class="reviews-grid">
        ${filtered
          .map(
            (rev) => `<article class="editorial-card">
              <button type="button" class="editorial-media" data-action="open-review" data-review-id="${escapeHtml(rev.id)}">
                ${renderVehicleVisual({ bodyType: rev.bodyType, colorHex: rev.colorHex, label: rev.carName })}
              </button>
              <div class="editorial-body">
                <div class="product-card-top">
                  <span>${escapeHtml(rev.carName)}</span>
                  <span class="rating-inline tabular-nums">${renderStars(rev.rating)} ${Number(rev.rating).toFixed(1)}</span>
                </div>
                <h2 class="font-display" style="margin-top:8px;font-size:18px;font-weight:700;line-height:1.3">${escapeHtml(rev.headline)}</h2>
                <p style="margin-top:8px;font-size:14px;line-height:1.6;color:var(--muted)">${escapeHtml(rev.summary)}</p>
                <div class="car-card-footer-wrap">
                  <div class="car-card-footer">
                    <span>${escapeHtml(rev.reviewerName)} · ${escapeHtml(rev.city)}</span>
                    <button type="button" class="link-btn link-btn-sm" data-action="open-review" data-review-id="${escapeHtml(rev.id)}">Read Review</button>
                  </div>
                </div>
              </div>
            </article>`
          )
          .join('')}
      </div>
    </div>
  `;
}

export function renderAutoStorePage(state) {
  const q = state.storeQuery.trim().toLowerCase();
  const cartCount = state.cart.reduce((s, i) => s + i.quantity, 0);
  const filtered = STORE_PRODUCTS.filter((p) => {
    if (state.storeCategory !== 'All' && p.category !== state.storeCategory) return false;
    if (q) {
      const hay = `${p.name} ${p.brand} ${p.category} ${p.compatibility}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const cats = ['All', ...STORE_CATEGORIES.map((c) => c.name)];

  return `
    <div class="container page-enter">
      <div class="page-header page-header-row">
        <div>
          <h1 class="page-title">Auto Store</h1>
          <p class="page-subtitle">Accessories, electronics, detailing essentials, and tyres delivered nationwide with Cash on Delivery.</p>
        </div>
        <button type="button" class="btn btn-navy tabular-nums" data-action="open-cart">
          ${ICONS.bag} Cart (${cartCount})
        </button>
      </div>

      <div class="store-toolbar">
        <div class="category-tabs" role="tablist" aria-label="Store categories">
          ${cats
            .map(
              (c) =>
                `<button type="button" class="cat-tab ${state.storeCategory === c ? 'active' : ''}" data-action="store-cat" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
            )
            .join('')}
        </div>
        <div class="input-search-wrap" style="max-width:300px;width:100%">
          <span class="search-icon">${ICONS.search}</span>
          <input type="text" class="input input-sm" id="store-search-input" value="${escapeHtml(state.storeQuery)}" placeholder="Search products..." />
        </div>
      </div>

      ${
        filtered.length === 0
          ? `<div class="empty-state" style="margin-top:32px">
              <p class="font-display" style="font-size:18px;font-weight:700">No products found</p>
              <button type="button" class="btn btn-navy" style="margin-top:16px" data-action="reset-store">Show All Products</button>
            </div>`
          : `<div class="products-grid">
              ${filtered
                .map(
                  (p) => `<article class="product-card">
                    <button type="button" class="product-card-media" data-action="open-product" data-product-id="${escapeHtml(p.id)}">
                      ${renderProductVisual(p.visualKind, p.name)}
                    </button>
                    <div class="product-card-body">
                      <div class="product-card-top">
                        <span>${escapeHtml(p.brand)}</span>
                        <span class="rating-inline tabular-nums"><span class="star-amber">${ICONS.star(true)}</span> ${p.rating.toFixed(1)}</span>
                      </div>
                      <button type="button" class="product-card-title" data-action="open-product" data-product-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</button>
                      <div class="product-card-price-row">
                        <span class="product-price tabular-nums">${formatPkrExact(p.pricePkr)}</span>
                        ${
                          p.originalPricePkr
                            ? `<span class="product-price-old tabular-nums">${formatPkrExact(p.originalPricePkr)}</span>`
                            : ''
                        }
                      </div>
                      <div class="product-card-btns">
                        <button type="button" class="btn btn-outline btn-sm" data-action="open-product" data-product-id="${escapeHtml(p.id)}">Details</button>
                        <button type="button" class="btn btn-crimson btn-sm" data-action="add-to-cart" data-product-id="${escapeHtml(p.id)}">Add to Cart</button>
                      </div>
                    </div>
                  </article>`
                )
                .join('')}
            </div>`
      }
    </div>
  `;
}

export function renderAboutPage() {
  return `
    <div class="container page-enter">
      <div class="about-hero">
        <div class="about-hero-copy">
          <p class="hero-kicker">About AUTOSPHERE</p>
          <h1 class="font-display" style="margin-top:8px;font-size:32px;font-weight:800;line-height:1.15;text-wrap:balance">
            Built to make buying and selling cars simpler across Pakistan
          </h1>
          <p style="margin-top:16px;max-width:540px;font-size:15px;line-height:1.65;color:#CBD5E1">
            AUTOSPHERE brings together verified used and new car listings, side-by-side specification
            comparisons, honest owner reviews, and a curated Auto Store under one responsive,
            easy-to-use platform.
          </p>
          <div class="sell-banner-actions">
            <button type="button" class="btn btn-crimson" data-nav="buy">Browse Cars</button>
            <button type="button" class="btn btn-outline-white" data-nav="contact">Contact Us</button>
          </div>
        </div>
        <div class="about-hero-media">
          ${renderVehicleVisual({ bodyType: 'crossover', colorHex: '#1D4ED8', accentHex: '#1E3A8A', darkBg: true, label: 'AUTOSPHERE crossover showcase' })}
        </div>
      </div>

      <div class="pillars-grid">
        ${[
          ['01. Transparent Marketplace', 'Clear pricing in PKR, honest mileage details, full spec breakdowns, and direct buyer-to-seller contact with zero hidden clutter.'],
          ['02. Smarter Research Tools', 'Compare up to three vehicles side by side and read community ownership reviews before scheduling a test drive or paying a token.'],
          ['03. Complete Ownership Care', 'Equip and protect your vehicle with floor mats, dashcams, graphene coatings, and tyres shipped via Cash on Delivery.'],
        ]
          .map(
            ([t, d]) => `<div class="surface-card" style="padding:24px">
              <h2 class="font-display" style="font-size:18px;font-weight:700">${t}</h2>
              <p style="margin-top:8px;font-size:14px;line-height:1.6;color:var(--muted)">${d}</p>
            </div>`
          )
          .join('')}
      </div>

      <section class="section">
        <div class="section-header section-header-border">
          <div>
            <h2 class="section-title">AUTOSPHERE Project Team</h2>
            <p class="section-subtitle">The frontend and backend contributors powering the platform.</p>
          </div>
        </div>
        <div class="team-grid">
          ${TEAM_MEMBERS.map(
            (m) => `<div class="surface-card" style="padding:16px">
              <p class="font-display" style="font-size:16px;font-weight:700;color:var(--navy)">${m.name}</p>
              <p style="margin-top:2px;font-size:12px;font-weight:600;color:var(--crimson)">${m.role}</p>
              <p style="margin-top:8px;font-size:12px;line-height:1.5;color:var(--muted)">${m.focus}</p>
            </div>`
          ).join('')}
        </div>
      </section>
    </div>
  `;
}

export function renderContactPage(state) {
  return `
    <div class="container container-mid page-enter">
      <div class="page-header">
        <h1 class="page-title">Contact Us</h1>
        <p class="page-subtitle">Questions about a listing, Auto Store order, or dealership partnership? Reach out below.</p>
      </div>

      <div class="contact-layout">
        <div style="display:flex;flex-direction:column;gap:16px">
          ${[
            [ICONS.phone, 'Helpline', 'UAN: 111-288-677 (Mon–Sat, 9am–7pm)'],
            [ICONS.mail, 'Email', 'support@autosphere.pk'],
            [ICONS.mapPin, 'Head Office', 'Main Boulevard, Gulberg III, Lahore'],
          ]
            .map(
              ([icon, label, val]) => `<div class="surface-card" style="padding:20px;display:flex;gap:12px;align-items:flex-start">
                <span style="color:var(--navy);margin-top:2px">${icon}</span>
                <div>
                  <p style="font-size:12px;font-weight:600;color:var(--muted-light)">${label}</p>
                  <p style="margin-top:2px;font-size:14px;font-weight:600">${val}</p>
                </div>
              </div>`
            )
            .join('')}
        </div>

        <div class="surface-card" style="padding:28px">
          ${
            state.contactSubmitted
              ? `<div style="padding:40px 0;text-align:center">
                  ${ICONS.checkCircle}
                  <h2 class="font-display" style="margin-top:16px;font-size:20px;font-weight:700">Message Received</h2>
                  <p style="margin-top:6px;font-size:14px;color:var(--muted)">Thank you for contacting AUTOSPHERE. Our support team will get back to you shortly.</p>
                  <button type="button" class="btn btn-navy" style="margin-top:20px" data-action="reset-contact">Send Another Message</button>
                </div>`
              : `<form id="contact-form" style="display:flex;flex-direction:column;gap:16px">
                  ${state.contactError ? `<div class="form-error">${escapeHtml(state.contactError)}</div>` : ''}
                  <div class="form-grid-2">
                    <div>
                      <label class="field-label">Full Name *</label>
                      <input class="input" type="text" name="name" value="${escapeHtml(state.user?.fullName || '')}" />
                    </div>
                    <div>
                      <label class="field-label">Email *</label>
                      <input class="input" type="email" name="email" value="${escapeHtml(state.user?.email || '')}" />
                    </div>
                  </div>
                  <div class="form-grid-2">
                    <div>
                      <label class="field-label">Phone</label>
                      <input class="input" type="tel" name="phone" value="${escapeHtml(state.user?.phone || '')}" placeholder="0300-0000000" />
                    </div>
                    <div>
                      <label class="field-label">Subject</label>
                      <select class="select" name="subject">
                        <option>General Inquiry</option>
                        <option>Car Listing Support</option>
                        <option>Auto Store Order</option>
                        <option>Dealer Partnership</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label class="field-label">Message *</label>
                    <textarea class="textarea" rows="5" name="message" placeholder="How can we help you?"></textarea>
                  </div>
                  <button type="submit" class="btn btn-crimson btn-lg" style="width:fit-content">Send Message</button>
                </form>`
          }
        </div>
      </div>
    </div>
  `;
}

export function renderBlogPage(state) {
  const article = state.selectedBlogId ? BLOG_ARTICLES.find((a) => a.id === state.selectedBlogId) : null;

  if (article) {
    return `
      <article class="container container-article page-enter" style="padding-top:40px">
        <button type="button" class="back-link" data-action="close-blog">${ICONS.arrowLeft} Back to Blog</button>
        <p style="margin-top:20px;font-size:12px;color:var(--muted-light)">${escapeHtml(article.category)} · ${escapeHtml(article.date)} · ${escapeHtml(article.readTime)}</p>
        <h1 class="font-display" style="margin-top:8px;font-size:32px;font-weight:800;line-height:1.18">${escapeHtml(article.title)}</h1>
        <p style="margin-top:8px;font-size:14px;color:var(--muted)">By ${escapeHtml(article.author)}</p>
        <div style="margin-top:24px;border-radius:12px;overflow:hidden;aspect-ratio:16/8">
          ${renderVehicleVisual({ bodyType: article.bodyType, colorHex: article.colorHex, darkBg: true, label: article.title })}
        </div>
        <div style="margin-top:32px;display:flex;flex-direction:column;gap:24px">
          <p style="font-size:16px;line-height:1.7;color:var(--ink-soft)">${escapeHtml(article.excerpt)}</p>
          ${article.sections
            .map(
              (s) => `<section>
                <h2 class="font-display" style="font-size:20px;font-weight:700">${escapeHtml(s.heading)}</h2>
                <p style="margin-top:8px;font-size:15px;line-height:1.7;color:var(--muted)">${escapeHtml(s.content)}</p>
              </section>`
            )
            .join('')}
        </div>
      </article>
    `;
  }

  return `
    <div class="container page-enter">
      <div class="page-header">
        <h1 class="page-title">AUTOSPHERE Blog</h1>
        <p class="page-subtitle">Practical guides on buying, maintaining, and selling cars across Pakistan.</p>
      </div>
      <div class="blog-grid">
        ${BLOG_ARTICLES.map(
          (post) => `<article class="editorial-card">
            <button type="button" class="editorial-media" data-action="open-blog" data-blog-id="${post.id}">
              ${renderVehicleVisual({ bodyType: post.bodyType, colorHex: post.colorHex, darkBg: true, label: post.title })}
            </button>
            <div class="editorial-body">
              <p style="font-size:12px;color:var(--muted-light)">${escapeHtml(post.category)} · ${escapeHtml(post.date)} · ${escapeHtml(post.readTime)}</p>
              <button type="button" style="text-align:left;padding:0;margin-top:8px" data-action="open-blog" data-blog-id="${post.id}">
                <h2 class="font-display" style="font-size:20px;font-weight:700;line-height:1.3">${escapeHtml(post.title)}</h2>
              </button>
              <p style="margin-top:8px;font-size:14px;line-height:1.6;color:var(--muted)">${escapeHtml(post.excerpt)}</p>
              <div class="car-card-footer-wrap">
                <div class="car-card-footer">
                  <span>By ${escapeHtml(post.author)}</span>
                  <button type="button" class="link-btn link-btn-sm" data-action="open-blog" data-blog-id="${post.id}">Read Article</button>
                </div>
              </div>
            </div>
          </article>`
        ).join('')}
      </div>
    </div>
  `;
}

export function renderFaqsPage(state) {
  const q = state.faqQuery.trim().toLowerCase();
  const filtered = FAQ_ITEMS.filter((item) => {
    if (state.faqCategory !== 'All' && item.category !== state.faqCategory) return false;
    if (q && !`${item.question} ${item.answer}`.toLowerCase().includes(q)) return false;
    return true;
  });

  return `
    <div class="container container-narrow page-enter">
      <div class="page-header">
        <h1 class="page-title">Frequently Asked Questions</h1>
        <p class="page-subtitle">Quick answers about buying cars, posting ads, ordering accessories, and managing your account.</p>
      </div>

      <div class="store-toolbar">
        <div class="category-tabs">
          ${['All', 'Buying', 'Selling', 'Auto Store', 'Account']
            .map(
              (c) =>
                `<button type="button" class="cat-tab ${state.faqCategory === c ? 'active' : ''}" data-action="faq-cat" data-cat="${c}">${c}</button>`
            )
            .join('')}
        </div>
        <div class="input-search-wrap" style="max-width:260px;width:100%">
          <span class="search-icon">${ICONS.search}</span>
          <input type="text" class="input input-sm" id="faq-search-input" value="${escapeHtml(state.faqQuery)}" placeholder="Search FAQs..." />
        </div>
      </div>

      <div class="faq-list">
        ${
          filtered.length === 0
            ? `<p style="padding:40px;text-align:center;color:var(--muted)">No matching questions found.</p>`
            : filtered
                .map((item) => {
                  const isOpen = state.openFaqId === item.id;
                  return `<div class="faq-item">
                    <button type="button" class="faq-trigger" data-action="toggle-faq" data-faq-id="${item.id}" aria-expanded="${isOpen}">
                      <div>
                        <p style="font-size:12px;color:var(--muted-light)">${item.category}</p>
                        <p class="font-display" style="margin-top:2px;font-size:16px;font-weight:700">${escapeHtml(item.question)}</p>
                      </div>
                      <span class="faq-chevron ${isOpen ? 'open' : ''}">${ICONS.chevronDown}</span>
                    </button>
                    ${isOpen ? `<div class="faq-answer">${escapeHtml(item.answer)}</div>` : ''}
                  </div>`;
                })
                .join('')
        }
      </div>
    </div>
  `;
}

export function renderLoginPage(state) {
  return `
    <div class="container container-auth page-enter">
      <div class="surface-card auth-card">
        <p class="brand-mark" style="font-size:18px">AUTO<span>SPHERE</span></p>
        <h1 class="font-display" style="margin-top:12px;font-size:24px;font-weight:700">Sign in to your account</h1>
        <p style="margin-top:4px;font-size:14px;color:var(--muted)">Manage your saved cars, posted listings, seller inquiries, and Auto Store orders.</p>
        <form id="login-form" style="margin-top:24px;display:flex;flex-direction:column;gap:16px">
          ${state.authError ? `<div class="form-error">${escapeHtml(state.authError)}</div>` : ''}
          <div>
            <label class="field-label">Email Address</label>
            <input class="input" type="email" name="email" placeholder="name@example.com" />
          </div>
          <div>
            <label class="field-label">Password</label>
            <input class="input" type="password" name="password" placeholder="••••••••" />
          </div>
          <button type="submit" class="btn btn-navy btn-block">Sign In</button>
          <button type="button" class="btn btn-outline btn-block" data-action="demo-login">Continue with Demo Profile</button>
        </form>
        <p style="margin-top:24px;text-align:center;font-size:14px;color:var(--muted)">
          Don't have an account? <button type="button" class="link-btn" style="font-size:14px" data-nav="signup">Create Account</button>
        </p>
      </div>
    </div>
  `;
}

export function renderSignupPage(state) {
  return `
    <div class="container container-auth page-enter">
      <div class="surface-card auth-card">
        <p class="brand-mark" style="font-size:18px">AUTO<span>SPHERE</span></p>
        <h1 class="font-display" style="margin-top:12px;font-size:24px;font-weight:700">Create Account</h1>
        <p style="margin-top:4px;font-size:14px;color:var(--muted)">Join AUTOSPHERE to save favourites, sell your car, and track inquiries.</p>
        <form id="signup-form" style="margin-top:24px;display:flex;flex-direction:column;gap:16px">
          ${state.authError ? `<div class="form-error">${escapeHtml(state.authError)}</div>` : ''}
          <div>
            <label class="field-label">Full Name</label>
            <input class="input" type="text" name="fullName" placeholder="e.g. Bilal Raza" />
          </div>
          <div>
            <label class="field-label">Email Address</label>
            <input class="input" type="email" name="email" placeholder="name@example.com" />
          </div>
          <div class="form-grid-2">
            <div>
              <label class="field-label">Phone</label>
              <input class="input" type="tel" name="phone" placeholder="0300-1234567" />
            </div>
            <div>
              <label class="field-label">City</label>
              <select class="select" name="city">
                ${CITIES.map((c) => `<option value="${c}">${c}</option>`).join('')}
              </select>
            </div>
          </div>
          <div>
            <label class="field-label">Password</label>
            <input class="input" type="password" name="password" placeholder="Minimum 6 characters" />
          </div>
          <button type="submit" class="btn btn-crimson btn-block">Create Account</button>
        </form>
        <p style="margin-top:24px;text-align:center;font-size:14px;color:var(--muted)">
          Already have an account? <button type="button" class="link-btn" style="font-size:14px;color:var(--navy)" data-nav="login">Sign In</button>
        </p>
      </div>
    </div>
  `;
}

export function renderDashboardPage(state) {
  if (!state.user) {
    return `
      <div class="container container-auth page-enter" style="padding-top:80px;text-align:center">
        <div class="surface-card" style="padding:40px">
          <h1 class="font-display" style="font-size:24px;font-weight:700">Sign in to view your dashboard</h1>
          <p style="margin-top:8px;font-size:14px;color:var(--muted)">Access your profile, favourites, posted car listings, inquiries, and orders.</p>
          <div style="margin-top:24px;display:flex;justify-content:center;gap:12px">
            <button type="button" class="btn btn-navy" data-nav="login">Sign In</button>
            <button type="button" class="btn btn-outline" data-nav="signup">Create Account</button>
          </div>
        </div>
      </div>
    `;
  }

  const allCars = getAllCars(state);
  const favCars = allCars.filter((c) => state.favourites.includes(c.id));
  const tabs = [
    ['account', 'My Account', ICONS.user, null],
    ['favourites', 'My Favourites', ICONS.heart(false), favCars.length],
    ['listings', 'My Listings', ICONS.car, state.userCars.length],
    ['inquiries', 'My Inquiries', ICONS.message, state.inquiries.length],
    ['orders', 'Store Orders', ICONS.package, state.orders.length],
  ];

  let panel = '';
  if (state.dashboardTab === 'account') {
    panel = `
      <div class="surface-card" style="padding:28px">
        <h2 class="font-display" style="font-size:20px;font-weight:700">My Account</h2>
        <p style="margin-top:4px;font-size:14px;color:var(--muted)">Update your contact information used for seller inquiries and store deliveries.</p>
        <form id="profile-form" style="margin-top:24px;max-width:520px;display:flex;flex-direction:column;gap:16px">
          <div>
            <label class="field-label">Full Name</label>
            <input class="input" type="text" name="fullName" value="${escapeHtml(state.user.fullName)}" />
          </div>
          <div>
            <label class="field-label">Email</label>
            <input class="input" type="email" value="${escapeHtml(state.user.email)}" disabled />
          </div>
          <div class="form-grid-2">
            <div>
              <label class="field-label">Phone</label>
              <input class="input" type="tel" name="phone" value="${escapeHtml(state.user.phone)}" />
            </div>
            <div>
              <label class="field-label">City</label>
              <select class="select" name="city">
                ${CITIES.map((c) => `<option value="${c}" ${state.user.city === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
          </div>
          <button type="submit" class="btn btn-navy" style="width:fit-content">Save Profile Changes</button>
        </form>
      </div>
    `;
  } else if (state.dashboardTab === 'favourites') {
    panel = `
      <h2 class="font-display" style="font-size:20px;font-weight:700">My Favourites</h2>
      ${
        favCars.length === 0
          ? `<div class="empty-state" style="margin-top:16px">
              <p style="font-size:14px;color:var(--muted)">You have not saved any cars yet.</p>
              <button type="button" class="btn btn-navy" style="margin-top:16px" data-nav="buy">Browse Cars</button>
            </div>`
          : `<div class="cars-grid-2">${favCars.map((c) => renderCarCard(c, state)).join('')}</div>`
      }
    `;
  } else if (state.dashboardTab === 'listings') {
    panel = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
        <h2 class="font-display" style="font-size:20px;font-weight:700">My Listings</h2>
        <button type="button" class="btn btn-crimson btn-sm" data-nav="sell">Post New Car</button>
      </div>
      ${
        state.userCars.length === 0
          ? `<div class="empty-state" style="margin-top:16px">
              <p style="font-size:14px;color:var(--muted)">You haven't posted any car listings yet.</p>
              <button type="button" class="btn btn-navy" style="margin-top:16px" data-nav="sell">Sell Your Car</button>
            </div>`
          : `<div style="margin-top:16px;display:flex;flex-direction:column;gap:16px">
              ${state.userCars
                .map(
                  (car) => `<div class="surface-card listing-row">
                    <div class="listing-row-media">
                      ${renderVehicleVisual({
                        bodyType: car.bodyType,
                        colorHex: car.colorHex,
                        customImage: car.customImages?.[0] || '',
                        label: car.title,
                      })}
                    </div>
                    <div style="flex:1">
                      <p style="font-size:12px;color:var(--muted-light)">${escapeHtml(car.city)} · Posted ${escapeHtml(car.postedDate)}</p>
                      <h3 class="font-display" style="font-size:18px;font-weight:700">${escapeHtml(car.title)}</h3>
                      <p class="tabular-nums" style="font-size:16px;font-weight:700;color:var(--navy)">${formatPkrShort(car.pricePkr)}</p>
                      <p class="tabular-nums" style="margin-top:4px;font-size:12px;color:#475569">${car.year} · ${formatKm(car.mileageKm)} · ${escapeHtml(car.fuelType)} · ${escapeHtml(car.transmission)}</p>
                    </div>
                    <div style="display:flex;gap:8px">
                      <button type="button" class="btn btn-outline btn-sm" data-action="open-car" data-car-id="${escapeHtml(car.id)}">View</button>
                      <button type="button" class="btn btn-outline-danger btn-sm" data-action="delete-listing" data-car-id="${escapeHtml(car.id)}">${ICONS.trash} Delete</button>
                    </div>
                  </div>`
                )
                .join('')}
            </div>`
      }
    `;
  } else if (state.dashboardTab === 'inquiries') {
    panel = `
      <h2 class="font-display" style="font-size:20px;font-weight:700">My Inquiries</h2>
      ${
        state.inquiries.length === 0
          ? `<div class="empty-state" style="margin-top:16px">
              <p style="font-size:14px;color:var(--muted)">No seller inquiries sent yet. Open any car listing and click Contact Seller.</p>
            </div>`
          : `<div style="margin-top:16px;display:flex;flex-direction:column;gap:16px">
              ${state.inquiries
                .map(
                  (inq) => `<div class="surface-card" style="padding:20px">
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px">
                      <div>
                        <p style="font-size:12px;color:var(--muted-light)">${escapeHtml(inq.id)} · ${escapeHtml(inq.createdAt)} · ${escapeHtml(inq.status)}</p>
                        <h3 class="font-display" style="margin-top:2px;font-size:16px;font-weight:700">${escapeHtml(inq.carTitle)}</h3>
                      </div>
                      <span class="tabular-nums" style="font-size:14px;font-weight:700;color:var(--navy)">${formatPkrShort(inq.carPricePkr)}</span>
                    </div>
                    <p style="margin-top:10px;font-size:14px;color:var(--ink-soft)">${escapeHtml(inq.message)}</p>
                    <p style="margin-top:12px;font-size:12px;color:var(--muted-light)">Seller: ${escapeHtml(inq.sellerName)} (${escapeHtml(inq.sellerPhone)})</p>
                  </div>`
                )
                .join('')}
            </div>`
      }
    `;
  } else {
    panel = `
      <h2 class="font-display" style="font-size:20px;font-weight:700">Auto Store Orders</h2>
      ${
        state.orders.length === 0
          ? `<div class="empty-state" style="margin-top:16px">
              <p style="font-size:14px;color:var(--muted)">You have not placed any store orders yet.</p>
              <button type="button" class="btn btn-navy" style="margin-top:16px" data-nav="store">Visit Auto Store</button>
            </div>`
          : `<div style="margin-top:16px;display:flex;flex-direction:column;gap:16px">
              ${state.orders
                .map(
                  (o) => `<div class="surface-card" style="padding:20px">
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;padding-bottom:12px;border-bottom:1px solid #F1F5F9">
                      <div>
                        <p class="font-display" style="font-size:16px;font-weight:700">Order ${escapeHtml(o.id)}</p>
                        <p style="font-size:12px;color:var(--muted-light)">${escapeHtml(o.createdAt)} · ${escapeHtml(o.status)} · ${escapeHtml(o.city)}</p>
                      </div>
                      <span class="tabular-nums" style="font-size:16px;font-weight:700;color:var(--navy)">${formatPkrExact(o.totalPkr)}</span>
                    </div>
                    <ul style="margin-top:12px;display:flex;flex-direction:column;gap:4px;font-size:14px;color:var(--ink-soft)">
                      ${o.items
                        .map(
                          (item) =>
                            `<li style="display:flex;justify-content:space-between;gap:16px"><span>${escapeHtml(item.name)} × ${item.quantity}</span><span class="tabular-nums">${formatPkrExact(item.pricePkr * item.quantity)}</span></li>`
                        )
                        .join('')}
                    </ul>
                  </div>`
                )
                .join('')}
            </div>`
      }
    `;
  }

  return `
    <div class="container page-enter">
      <div class="dashboard-head">
        <div style="display:flex;align-items:center;gap:16px">
          <div class="avatar-box">${getInitials(state.user.fullName)}</div>
          <div>
            <h1 class="font-display" style="font-size:24px;font-weight:700">${escapeHtml(state.user.fullName)}</h1>
            <p style="font-size:12px;color:var(--muted-light)">${escapeHtml(state.user.email)} · ${escapeHtml(state.user.city)} · Member since ${escapeHtml(state.user.joinedDate)}</p>
          </div>
        </div>
        <button type="button" class="btn btn-outline" data-action="logout">${ICONS.logout} Logout</button>
      </div>

      <div class="dashboard-layout">
        <aside>
          <nav class="dashboard-nav" aria-label="Dashboard sections">
            ${tabs
              .map(
                ([id, label, icon, count]) =>
                  `<button type="button" class="dash-tab ${state.dashboardTab === id ? 'active' : ''}" data-action="dashboard-tab" data-tab="${id}">
                    <span class="dash-tab-left">${icon} ${label}</span>
                    ${count !== null ? `<span class="dash-count tabular-nums">${count}</span>` : ''}
                  </button>`
              )
              .join('')}
          </nav>
        </aside>
        <div>${panel}</div>
      </div>
    </div>
  `;
}
