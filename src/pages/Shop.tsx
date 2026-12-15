import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES, PRODUCTS } from '../data';
import { ProductCard } from '../components';
import { go, shopLink } from '../router';

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'name';

export function Shop({ query }: { query: URLSearchParams }) {
  const cat = query.get('cat') || '';
  const qParam = query.get('q') || '';
  const [q, setQText] = useState(qParam);
  useEffect(() => setQText(qParam), [qParam]);
  const sort = (query.get('sort') || 'featured') as Sort;

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = PRODUCTS.filter(
      (p) =>
        (!cat || p.category === cat) &&
        (!needle ||
          (p.name + ' ' + p.blurb + ' ' + p.category + ' ' + p.description).toLowerCase().includes(needle)),
    );
    list = [...list];
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [cat, q, sort]);

  const update = (next: { cat?: string; q?: string; sort?: string }) =>
    go(shopLink({ cat, q, sort: sort === 'featured' ? '' : sort, ...next }).slice(1));

  return (
    <div className="wrap section">
      <h1 className="page-title">{cat || 'Shop all parts'}</h1>
      <div className="shop-layout">
        <aside className="filters">
          <h4>Categories</h4>
          <button className={'chip' + (!cat ? ' on' : '')} onClick={() => update({ cat: '' })}>
            All <span>{PRODUCTS.length}</span>
          </button>
          {CATEGORIES.map((c) => (
            <button key={c} className={'chip' + (cat === c ? ' on' : '')} onClick={() => update({ cat: c })}>
              {c} <span>{PRODUCTS.filter((p) => p.category === c).length}</span>
            </button>
          ))}
        </aside>
        <div>
          <div className="toolbar">
            <input
              type="search"
              className="input"
              placeholder="Search parts, e.g. servo, ESP32, filament..."
              aria-label="Search products"
              value={q}
              onChange={(e) => {
                setQText(e.target.value);
                window.history.replaceState(null, '', shopLink({ cat, q: e.target.value, sort: sort === 'featured' ? '' : sort }));
              }}
            />
            <select
              className="input"
              aria-label="Sort products"
              value={sort}
              onChange={(e) => update({ sort: e.target.value === 'featured' ? '' : e.target.value })}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
          <p className="muted small results">
            {results.length} {results.length === 1 ? 'product' : 'products'}
            {cat ? ' in ' + cat : ''}
            {q ? ' matching "' + q + '"' : ''}
          </p>
          {results.length ? (
            <div className="grid">
              {results.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h3>No products found</h3>
              <p className="muted">Try a different search or category.</p>
              <a className="btn" href="#/shop">Clear filters</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
