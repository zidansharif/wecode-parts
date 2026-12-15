import { useState } from 'react';
import { ProductArt } from '../art';
import { ProductCard } from '../components';
import { PRODUCTS, formatPrice, getProduct, kitsUsing } from '../data';
import { addToCart } from '../store';
import { shopLink } from '../router';

export function ProductPage({ id }: { id: string }) {
  const p = getProduct(id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  if (!p) {
    return (
      <div className="wrap section center">
        <h1>Product not found</h1>
        <a className="btn" href="#/shop">Back to shop</a>
      </div>
    );
  }
  const usedIn = kitsUsing(p.id);
  const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  return (
    <div className="wrap section">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href="#/">Home</a> / <a href="#/shop">Shop</a> / <a href={shopLink({ cat: p.category })}>{p.category}</a> / <span>{p.name}</span>
      </nav>
      <div className="detail">
        <div className="detail-art">
          <ProductArt kind={p.art} size={260} />
        </div>
        <div className="detail-info">
          <span className="cat-label">{p.category}</span>
          <h1>{p.name}</h1>
          <div className="price big-price">{formatPrice(p.price)}</div>
          <p className="muted small">Sample price. Pre-order, confirmed by Zidan.</p>
          <p>{p.description}</p>
          <div className="buy">
            <div className="qty" aria-label="Quantity">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">-</button>
              <span data-testid="qty">{qty}</span>
              <button onClick={() => setQty(Math.min(99, qty + 1))} aria-label="Increase quantity">+</button>
            </div>
            <button
              className={'btn big' + (added ? ' ok' : '')}
              onClick={() => {
                addToCart(p.id, qty);
                setAdded(true);
                window.setTimeout(() => setAdded(false), 1500);
              }}
            >
              {added ? 'Added to cart \u2713' : 'Add to cart'}
            </button>
            <a className="btn big ghost dark" href="#/cart">View cart</a>
          </div>
          <h3 className="sub">Specifications</h3>
          <table className="specs">
            <tbody>
              {p.specs.map(([k, v]) => (
                <tr key={k}>
                  <th>{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {usedIn.length > 0 && (
            <p className="used-in">
              Used in:{' '}
              {usedIn.map((k, i) => (
                <span key={k.id}>
                  {i > 0 && ', '}
                  <a href={'#/product/' + k.id}>{k.name}</a>
                </span>
              ))}
            </p>
          )}
        </div>
      </div>

      {p.kit && (
        <div className="kit-sections">
          <section className="panel">
            <h2>What is included</h2>
            <p className="muted small">
              {p.kit.level} &middot; about {p.kit.time}. Items marked &quot;kit only&quot; are supplied in the kit and are not sold separately.
            </p>
            <ul className="parts-list">
              {p.kit.parts.map((k, i) => {
                const linked = k.id ? getProduct(k.id) : undefined;
                return (
                  <li key={i}>
                    <span className="qty-pill">{k.qty} x</span>
                    {linked ? (
                      <a href={'#/product/' + linked.id}>
                        <ProductArt kind={linked.art} size={36} /> {k.name}
                      </a>
                    ) : (
                      <span>{k.name} <em className="kit-only">kit only</em></span>
                    )}
                    {linked && <span className="muted small">{formatPrice(linked.price)} each</span>}
                  </li>
                );
              })}
            </ul>
          </section>
          <section className="panel">
            <h2>Build guide</h2>
            <ol className="guide">
              {p.kit.steps.map((s, i) => (
                <li key={i}>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}

      {related.length > 0 && (
        <section className="section-tight">
          <h2>More in {p.category}</h2>
          <div className="grid">
            {related.map((r) => (
              <ProductCard key={r.id} p={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
