import { useState } from 'react';
import { ProductArt } from './art';
import { addToCart } from './store';
import { formatPrice } from './data';
import type { Product } from './data';

export function ProductCard({ p }: { p: Product }) {
  const [added, setAdded] = useState(false);
  return (
    <article className="card product-card" data-id={p.id}>
      <a href={'#/product/' + p.id} className="card-art" aria-label={p.name}>
        <ProductArt kind={p.art} size={110} />
        {p.kit && <span className="tag kit-tag">Kit</span>}
      </a>
      <div className="card-body">
        <span className="cat-label">{p.category}</span>
        <h3>
          <a href={'#/product/' + p.id}>{p.name}</a>
        </h3>
        <p className="muted small">{p.blurb}</p>
        <div className="card-foot">
          <span className="price">{formatPrice(p.price)}</span>
          <button
            className={'btn small-btn' + (added ? ' ok' : '')}
            onClick={() => {
              addToCart(p.id, 1);
              setAdded(true);
              window.setTimeout(() => setAdded(false), 1200);
            }}
          >
            {added ? 'Added \u2713' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
