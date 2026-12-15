import { useEffect, useRef, useState } from 'react';

export interface Route {
  path: string[];
  query: URLSearchParams;
}

export function parseHash(hash: string): Route {
  let h = hash.replace(/^#/, '');
  if (!h.startsWith('/')) h = '/' + h;
  const [p, q = ''] = h.split('?');
  return { path: p.split('/').filter(Boolean).map(decodeURIComponent), query: new URLSearchParams(q) };
}

export function useRoute(): Route {
  const [hash, setHash] = useState(window.location.hash);
  const lastPath = useRef(parseHash(window.location.hash).path.join('/'));
  useEffect(() => {
    const on = () => {
      const h = window.location.hash;
      const p = parseHash(h).path.join('/');
      // only scroll to top on page changes, not when filters change
      if (p !== lastPath.current) window.scrollTo(0, 0);
      lastPath.current = p;
      setHash(h);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return parseHash(hash);
}

export const go = (to: string) => {
  window.location.hash = to;
};

export const shopLink = (params: { cat?: string; q?: string; sort?: string }) => {
  const sp = new URLSearchParams();
  if (params.cat) sp.set('cat', params.cat);
  if (params.q) sp.set('q', params.q);
  if (params.sort) sp.set('sort', params.sort);
  const s = sp.toString();
  return '#/shop' + (s ? '?' + s : '');
};
