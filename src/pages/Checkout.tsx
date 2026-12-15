import { useState } from 'react';
import { ProductArt } from '../art';
import { formatPrice } from '../data';
import { go } from '../router';
import { clearCart, mailtoHref, newOrderNumber, saveOrder, useCart, whatsappHref } from '../store';
import type { Customer, Order } from '../store';

type Errors = Partial<Record<keyof Customer, string>>;

function validate(c: Customer): Errors {
  const e: Errors = {};
  if (c.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim())) e.email = 'Please enter a valid email address.';
  if (c.phone.replace(/\D/g, '').length < 7) e.phone = 'Please enter a valid phone number.';
  if (c.address.trim().length < 5) e.address = 'Please enter your delivery address.';
  return e;
}

export function PreOrderNotice() {
  return (
    <div className="notice" role="note">
      <b>Pre-order only.</b> Orders are pre-orders. Zidan confirms your order by email or WhatsApp, and payment is arranged after confirmation. No payment is taken on this website.
    </div>
  );
}

export function Checkout() {
  const { lines, subtotal } = useCart();
  const [number] = useState(newOrderNumber);
  const [c, setC] = useState<Customer>({ name: '', email: '', phone: '', address: '', notes: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);

  if (!lines.length) {
    return (
      <div className="wrap section center">
        <h1>Nothing to check out</h1>
        <p className="muted">Your cart is empty.</p>
        <a className="btn big" href="#/shop">Browse the shop</a>
      </div>
    );
  }

  const order: Order = {
    number,
    placedAt: new Date().toISOString(),
    customer: {
      name: c.name.trim() || '(not entered yet)',
      email: c.email.trim() || '(not entered yet)',
      phone: c.phone.trim() || '(not entered yet)',
      address: c.address.trim() || '(not entered yet)',
      notes: c.notes.trim(),
    },
    lines: lines.map((l) => ({ id: l.product.id, name: l.product.name, qty: l.qty, price: l.product.price })),
    subtotal,
  };

  const set = (k: keyof Customer, v: string) => {
    const next = { ...c, [k]: v };
    setC(next);
    if (tried) setErrors(validate(next));
  };

  const finish = (): boolean => {
    const e = validate(c);
    setErrors(e);
    setTried(true);
    if (Object.keys(e).length) {
      const first = document.querySelector('.field.bad input, .field.bad textarea') as HTMLElement | null;
      first?.focus();
      return false;
    }
    saveOrder(order);
    clearCart();
    go('/order/' + number);
    return true;
  };

  const field = (k: keyof Customer, label: string, type: string, auto: string, ph: string) => (
    <label className={'field' + (errors[k] ? ' bad' : '')}>
      <span>{label}</span>
      <input type={type} name={k} autoComplete={auto} placeholder={ph} value={c[k]} onChange={(e) => set(k, e.target.value)} />
      {errors[k] && <em className="err">{errors[k]}</em>}
    </label>
  );

  return (
    <div className="wrap section">
      <h1 className="page-title">Checkout</h1>
      <PreOrderNotice />
      <div className="cart-layout">
        <form
          className="panel form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            finish();
          }}
        >
          <h3>Your details</h3>
          {field('name', 'Full name', 'text', 'name', 'Your name')}
          <div className="two">
            {field('email', 'Email', 'email', 'email', 'you@example.com')}
            {field('phone', 'Phone', 'tel', 'tel', '+971 5x xxx xxxx')}
          </div>
          <label className={'field' + (errors.address ? ' bad' : '')}>
            <span>Delivery address</span>
            <textarea name="address" rows={3} autoComplete="street-address" placeholder="Building, street, area, city" value={c.address} onChange={(e) => set('address', e.target.value)} />
            {errors.address && <em className="err">{errors.address}</em>}
          </label>
          <label className="field">
            <span>Notes (optional)</span>
            <textarea name="notes" rows={2} placeholder="Anything Zidan should know" value={c.notes} onChange={(e) => set('notes', e.target.value)} />
          </label>

          <h3>Send your pre-order to Zidan</h3>
          <p className="muted small">
            Use either button to send the order summary below, or place the pre-order first and send it from the confirmation page. Nothing is sent automatically, and no payment is taken.
          </p>
          <div className="send-row">
            <a
              className="btn big"
              id="send-email"
              href={mailtoHref(order)}
              onClick={(e) => {
                if (!finish()) e.preventDefault();
              }}
            >
              Email order to Zidan
            </a>
            <a
              className="btn big wa"
              id="send-whatsapp"
              href={whatsappHref(order)}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => {
                if (!finish()) e.preventDefault();
              }}
            >
              Send on WhatsApp
            </a>
          </div>
          <button type="submit" className="btn big ghost dark block" id="place-order">
            Place pre-order ({number})
          </button>
        </form>

        <aside className="summary">
          <h3>Order {number}</h3>
          {lines.map(({ product: p, qty }) => (
            <div className="sum-line" key={p.id}>
              <ProductArt kind={p.art} size={36} />
              <span>{qty} x {p.name}</span>
              <b>{formatPrice(p.price * qty)}</b>
            </div>
          ))}
          <div className="sum-row total"><span>Subtotal</span><span data-testid="checkout-subtotal">{formatPrice(subtotal)}</span></div>
          <p className="muted small">Sample prices. Zidan confirms the final amount when he replies.</p>
        </aside>
      </div>
    </div>
  );
}
