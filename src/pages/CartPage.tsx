import { ProductArt } from '../art';
import { formatPrice } from '../data';
import { clearCart, removeFromCart, setQty, useCart } from '../store';

export function CartPage() {
  const { lines, count, subtotal } = useCart();
  if (!lines.length) {
    return (
      <div className="wrap section center">
        <h1>Your cart is empty</h1>
        <p className="muted">Add some parts or a project kit to get started.</p>
        <a className="btn big" href="#/shop">Browse the shop</a>
      </div>
    );
  }
  return (
    <div className="wrap section">
      <h1 className="page-title">Your cart</h1>
      <div className="cart-layout">
        <div className="cart-lines">
          {lines.map(({ product: p, qty }) => (
            <div className="cart-line" key={p.id} data-id={p.id}>
              <a href={'#/product/' + p.id} className="cart-art"><ProductArt kind={p.art} size={64} /></a>
              <div className="cart-info">
                <a href={'#/product/' + p.id} className="cart-name">{p.name}</a>
                <span className="muted small">{p.category} &middot; {formatPrice(p.price)} each</span>
                <button className="link-btn" onClick={() => removeFromCart(p.id)}>Remove</button>
              </div>
              <div className="qty">
                <button onClick={() => setQty(p.id, qty - 1)} aria-label={'Decrease ' + p.name}>-</button>
                <span>{qty}</span>
                <button onClick={() => setQty(p.id, qty + 1)} aria-label={'Increase ' + p.name}>+</button>
              </div>
              <div className="line-total">{formatPrice(p.price * qty)}</div>
            </div>
          ))}
          <button className="link-btn" onClick={clearCart}>Clear cart</button>
        </div>
        <aside className="summary">
          <h3>Order summary</h3>
          <div className="sum-row"><span>Items</span><span>{count}</span></div>
          <div className="sum-row total"><span>Subtotal</span><span data-testid="subtotal">{formatPrice(subtotal)}</span></div>
          <p className="muted small">Sample prices. Delivery, if any, is agreed with Zidan when he confirms your pre-order.</p>
          <a className="btn big block" href="#/checkout">Checkout</a>
          <a className="btn ghost dark block" href="#/shop">Continue shopping</a>
        </aside>
      </div>
    </div>
  );
}
