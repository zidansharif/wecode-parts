import { useSyncExternalStore } from 'react';
import { getProduct, formatPrice, CONTACT } from './data';
import type { Product } from './data';

const CART_KEY = 'wcp-cart-v1';
const ORDER_KEY = 'wcp-last-order-v1';

export type CartMap = Record<string, number>;

function load(): CartMap {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return {};
    const obj = JSON.parse(raw) as CartMap;
    const clean: CartMap = {};
    for (const [id, q] of Object.entries(obj)) {
      if (getProduct(id) && Number.isFinite(q) && q > 0) clean[id] = Math.min(99, Math.floor(q));
    }
    return clean;
  } catch {
    return {};
  }
}

let cart: CartMap = load();
const listeners = new Set<() => void>();

function commit(next: CartMap) {
  cart = next;
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l());
}

window.addEventListener('storage', (e) => {
  if (e.key === CART_KEY) {
    cart = load();
    listeners.forEach((l) => l());
  }
});

export const addToCart = (id: string, qty = 1) =>
  commit({ ...cart, [id]: Math.min(99, (cart[id] || 0) + qty) });
export const setQty = (id: string, qty: number) => {
  const next = { ...cart };
  if (qty <= 0) delete next[id];
  else next[id] = Math.min(99, qty);
  commit(next);
};
export const removeFromCart = (id: string) => setQty(id, 0);
export const clearCart = () => commit({});

export function useCart() {
  const snap = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => cart,
  );
  const lines = Object.entries(snap)
    .map(([id, qty]) => ({ product: getProduct(id) as Product, qty }))
    .filter((l) => l.product);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.qty * l.product.price, 0);
  return { lines, count, subtotal };
}

/* ---------- orders ---------- */

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
}

export interface OrderLine {
  id: string;
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  number: string;
  placedAt: string;
  customer: Customer;
  lines: OrderLine[];
  subtotal: number;
}

export const newOrderNumber = () => 'WCP-' + String(Math.floor(10000 + Math.random() * 90000));

const ORDERS_KEY = 'wcp-orders-v2';

export interface StoredOrder {
  number: string;
  date: string; // ISO timestamp
  items: OrderLine[];
  total: number;
  status: string;
  note?: string;
  order?: Order; // full order incl. customer details, for the confirmation page
}

export function loadStoredOrders(): Record<string, StoredOrder> {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, StoredOrder>) : {};
    // migrate the previous single "last order" entry, if any
    const legacy = localStorage.getItem(ORDER_KEY);
    if (legacy) {
      const o = JSON.parse(legacy) as Order;
      if (o && o.number && !map[o.number]) {
        map[o.number] = { number: o.number, date: o.placedAt, items: o.lines, total: o.subtotal, status: 'Pre-ordered', order: o };
      }
    }
    return map;
  } catch {
    return {};
  }
}

export const saveOrder = (o: Order) => {
  try {
    localStorage.setItem(ORDER_KEY, JSON.stringify(o));
    const map = loadStoredOrders();
    map[o.number] = { number: o.number, date: o.placedAt, items: o.lines, total: o.subtotal, status: 'Pre-ordered', order: o };
    localStorage.setItem(ORDERS_KEY, JSON.stringify(map));
  } catch {
    /* ignore */
  }
};

export const loadOrder = (number: string): Order | null => {
  try {
    const stored = loadStoredOrders()[number];
    if (stored && stored.order) return stored.order;
    const raw = localStorage.getItem(ORDER_KEY);
    if (!raw) return null;
    const o = JSON.parse(raw) as Order;
    return o.number === number ? o : null;
  } catch {
    return null;
  }
};

export function orderText(o: Order): string {
  const lines = o.lines.map(
    (l) => '- ' + l.qty + ' x ' + l.name + ' (' + l.id + ') @ ' + formatPrice(l.price) + ' = ' + formatPrice(l.qty * l.price),
  );
  return [
    'New WeCode Parts pre-order ' + o.number,
    '',
    'Customer: ' + o.customer.name,
    'Email: ' + o.customer.email,
    'Phone: ' + o.customer.phone,
    'Address: ' + o.customer.address,
    o.customer.notes ? 'Notes: ' + o.customer.notes : '',
    '',
    'Items:',
    ...lines,
    '',
    'Subtotal: ' + formatPrice(o.subtotal) + ' (sample prices)',
    '',
    'This is a pre-order. Please confirm by email or WhatsApp; payment is arranged after confirmation.',
  ]
    .filter((l, i, a) => !(l === '' && a[i - 1] === ''))
    .join('\n');
}

export const mailtoHref = (o: Order) =>
  'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('WeCode Parts pre-order ' + o.number) + '&body=' + encodeURIComponent(orderText(o));

export const whatsappHref = (o: Order) =>
  'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(orderText(o));
