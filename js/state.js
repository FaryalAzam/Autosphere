// AUTOSPHERE — State Management, localStorage Persistence & Formatters

import { INITIAL_CARS, INITIAL_REVIEWS } from './data.js';

const STORAGE_KEY = 'autosphere_html_state_v1';

export const DEFAULT_FILTERS = {
  condition: 'all',
  query: '',
  brand: '',
  model: '',
  city: '',
  minYear: '',
  minPrice: '',
  maxPrice: '',
  fuelType: '',
  transmission: '',
  sortBy: 'featured',
};

export function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        userCars: Array.isArray(parsed.userCars) ? parsed.userCars : [],
        favourites: Array.isArray(parsed.favourites) ? parsed.favourites : ['car-1', 'car-4'],
        compareIds: Array.isArray(parsed.compareIds) ? parsed.compareIds : ['car-1', 'car-2'],
        reviews:
          Array.isArray(parsed.reviews) && parsed.reviews.length > 0
            ? parsed.reviews
            : INITIAL_REVIEWS,
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
        user: parsed.user || null,
      };
    }
  } catch {
    // Ignore storage access errors
  }
  return {
    userCars: [],
    favourites: ['car-1', 'car-4'],
    compareIds: ['car-1', 'car-2'],
    reviews: [...INITIAL_REVIEWS],
    cart: [],
    orders: [],
    inquiries: [],
    user: null,
  };
}

export function savePersisted(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        userCars: state.userCars,
        favourites: state.favourites,
        compareIds: state.compareIds,
        reviews: state.reviews,
        cart: state.cart,
        orders: state.orders,
        inquiries: state.inquiries,
        user: state.user,
      })
    );
  } catch {
    // Ignore quota overflow from large images
  }
}

export function getAllCars(state) {
  return [...state.userCars, ...INITIAL_CARS];
}

export function formatPkrShort(pricePkr) {
  if (pricePkr >= 10000000) {
    const crores = pricePkr / 10000000;
    return `PKR ${crores.toFixed(crores % 1 === 0 ? 1 : 2)} Crore`;
  }
  if (pricePkr >= 100000) {
    const lacs = pricePkr / 100000;
    return `PKR ${lacs.toFixed(lacs % 1 === 0 ? 0 : 1)} Lacs`;
  }
  return `PKR ${Math.round(pricePkr).toLocaleString('en-PK')}`;
}

export function formatPkrExact(pricePkr) {
  return `PKR ${Math.round(pricePkr).toLocaleString('en-PK')}`;
}

export function formatKm(km) {
  if (!km || km === 0) return 'Brand New';
  return `${Math.round(km).toLocaleString('en-PK')} km`;
}

export function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
