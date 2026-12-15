import { loadStoredOrders } from './store';
import type { OrderLine } from './store';

export const STATUSES = ['Pre-ordered', 'Confirmed', 'Paid', 'Shipped', 'Delivered'] as const;

export type Status =
  | 'Pre-ordered'
  | 'Confirmed'
  | 'Paid'
  | 'Shipped'
  | 'Ready for pickup'
  | 'Delivered'
  | 'Cancelled';

const STATUS_LIST: Status[] = ['Pre-ordered', 'Confirmed', 'Paid', 'Shipped', 'Ready for pickup', 'Delivered', 'Cancelled'];

export const STATUS_CLASS: Record<Status, string> = {
  'Pre-ordered': 'st-pre',
  Confirmed: 'st-confirmed',
  Paid: 'st-paid',
  Shipped: 'st-shipped',
  'Ready for pickup': 'st-pickup',
  Delivered: 'st-delivered',
  Cancelled: 'st-cancelled',
};

/** Accepts "WCP-12345", "wcp12345", "WCP 12345", "12345", or text/URL containing an order number. */
export function normalizeOrderNumber(input: string): string | null {
  const s = String(input || '').trim().toUpperCase();
  if (!s) return null;
  const m = s.match(/WCP[\s\-_]*(\d{4,8})/) || s.match(/^#?\s*(\d{4,8})$/);
  if (m) return 'WCP-' + m[1];
  return null;
}

export function normalizeStatus(s: unknown): Status {
  const t = String(s || '').trim().toLowerCase().replace(/[\s_-]+/g, ' ');
  const found = STATUS_LIST.find((x) => x.toLowerCase() === t);
  return found || 'Pre-ordered';
}

export interface LookupResult {
  number: string;
  status: Status;
  rawStatus?: string;
  date?: string;
  items?: OrderLine[];
  total?: number;
  note?: string;
  source: 'orders.json' | 'this device';
}

interface PublicEntry {
  status?: string;
  date?: string;
  note?: string;
  items?: (OrderLine | string)[];
  total?: number;
}

/** Remove // and /* *\/ comments, keeping anything inside strings. */
export function stripJsonComments(text: string): string {
  let out = '';
  let inStr = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const n = text[i + 1];
    if (inStr) {
      out += c;
      if (c === '\\') {
        out += n ?? '';
        i++;
      } else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') {
      inStr = true;
      out += c;
    } else if (c === '/' && n === '/') {
      while (i < text.length && text[i] !== '\n') i++;
      out += '\n';
    } else if (c === '/' && n === '*') {
      i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i++;
      i++;
    } else out += c;
  }
  return out.replace(/,(\s*[}\]])/g, '$1');
}

async function fetchPublicOrders(): Promise<Record<string, PublicEntry>> {
  try {
    const url = new URL('./orders.json', window.location.href);
    url.searchParams.set('t', String(Date.now()));
    const res = await fetch(url.toString(), { cache: 'no-store' });
    if (!res.ok) return {};
    const text = await res.text();
    const data = JSON.parse(stripJsonComments(text)) as Record<string, unknown>;
    const src = (data && typeof data.orders === 'object' && data.orders ? data.orders : data) as Record<string, PublicEntry>;
    const out: Record<string, PublicEntry> = {};
    for (const [k, v] of Object.entries(src || {})) {
      const n = normalizeOrderNumber(k);
      if (n && v && typeof v === 'object') out[n] = v;
    }
    return out;
  } catch {
    return {};
  }
}

function toItems(items: (OrderLine | string)[] | undefined): OrderLine[] | undefined {
  if (!Array.isArray(items)) return undefined;
  return items.map((it) =>
    typeof it === 'string'
      ? { id: '', name: it, qty: 1, price: 0 }
      : { id: it.id || '', name: String(it.name || ''), qty: Number(it.qty) || 1, price: Number(it.price) || 0 },
  );
}

export async function lookupOrder(input: string): Promise<{ number: string | null; result: LookupResult | null }> {
  const number = normalizeOrderNumber(input);
  if (!number) return { number: null, result: null };
  const pub = await fetchPublicOrders();
  const local = loadStoredOrders()[number];
  const p = pub[number];
  if (p) {
    const items = toItems(p.items) || local?.items;
    const total =
      typeof p.total === 'number'
        ? p.total
        : items && items.some((i) => i.price)
          ? items.reduce((s, i) => s + i.qty * i.price, 0)
          : local?.total;
    const status = normalizeStatus(p.status || local?.status || 'Pre-ordered');
    return {
      number,
      result: {
        number,
        status,
        rawStatus: p.status && !STATUS_LIST.includes(status) ? p.status : undefined,
        date: p.date || local?.date,
        items,
        total,
        note: p.note ? String(p.note) : undefined,
        source: 'orders.json',
      },
    };
  }
  if (local) {
    return {
      number,
      result: {
        number,
        status: normalizeStatus(local.status),
        date: local.date,
        items: local.items,
        total: local.total,
        note: local.note,
        source: 'this device',
      },
    };
  }
  return { number, result: null };
}

export function timelineSteps(status: Status): { label: string; state: 'done' | 'current' | 'todo' }[] {
  if (status === 'Cancelled') {
    return [
      { label: 'Pre-ordered', state: 'done' },
      { label: 'Cancelled', state: 'current' },
    ];
  }
  const steps: Status[] = ['Pre-ordered', 'Confirmed', 'Paid', status === 'Ready for pickup' ? 'Ready for pickup' : 'Shipped', 'Delivered'];
  const idx = steps.indexOf(status);
  return steps.map((label, i) => ({ label, state: i < idx ? 'done' : i === idx ? 'current' : 'todo' }));
}

export function formatDate(d?: string): string {
  if (!d) return '';
  const t = new Date(d.length === 10 ? d + 'T00:00:00' : d);
  if (isNaN(t.getTime())) return d;
  return t.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', ...(d.length === 10 ? {} : { hour: '2-digit', minute: '2-digit' }) });
}
