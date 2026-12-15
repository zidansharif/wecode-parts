import { useState } from 'react';
import { useRoute, shopLink } from './router';
import { useCart } from './store';
import { CONTACT } from './data';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';
import { Checkout } from './pages/Checkout';
import { Confirmation } from './pages/Confirmation';
import { Contact } from './pages/Contact';
import { Scan } from './pages/Scan';

function Header({ section }: { section: string }) {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const link = (href: string, label: string, key: string) => (
    <a href={href} className={section === key ? 'active' : ''} onClick={() => setOpen(false)}>
      {label}
    </a>
  );
  return (
    <header className="header">
      <div className="wrap header-in">
        <a href="#/" className="brand" aria-label="WeCode Parts home">
          <img src="./logo-sm.png" alt="WeCode logo" width="40" height="40" />
          <span>
            WeCode <b>Parts</b>
          </span>
        </a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
          <span />
        </button>
        <nav className={'nav' + (open ? ' open' : '')}>
          {link('#/', 'Home', 'home')}
          {link('#/shop', 'Shop', 'shop')}
          {link(shopLink({ cat: 'Project Kits' }), 'Project Kits', 'kits')}
          {link('#/contact', 'Contact', 'contact')}
        </nav>
        <div className="header-actions">
          <a href="#/scan" className={'hdr-btn' + (section === 'scan' ? ' active' : '')} id="scan-btn" onClick={() => setOpen(false)} aria-label="Scan or check order status">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3" /><path d="M7 8h3v3H7zM14 8h3v3h-3zM7 14h3v3H7zM14 14h3v3h-3z" /></svg>
            <span>Scan</span>
          </a>
          <a href="#/cart" className={'hdr-btn' + (section === 'cart' ? ' active' : '')} id="cart-btn" onClick={() => setOpen(false)}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.5 12h11L21 7H6" /></svg>
            <span>Cart</span> <span className="badge" data-testid="cart-count">{count}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <div className="brand foot-brand">
            <img src="./logo-sm.png" alt="" width="36" height="36" />
            <span>
              WeCode <b>Parts</b>
            </span>
          </div>
          <p className="muted-l">Engineering parts, sensors, tools and project kits for students and makers.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <a href="#/shop">All parts</a>
          <a href={shopLink({ cat: 'Project Kits' })}>Project Kits</a>
          <a href="#/cart">Cart</a>
        </div>
        <div>
          <h4>Contact</h4>
          <a href={'mailto:' + CONTACT.email}>{CONTACT.email}</a>
          <a href={'tel:' + CONTACT.phone.replace(/\s/g, '')}>{CONTACT.phone}</a>
          <a href={'https://wa.me/' + CONTACT.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
        <div>
          <h4>WeCode</h4>
          <a href={CONTACT.appUrl} target="_blank" rel="noreferrer">WeCode study app</a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p className="sample-note">
          All prices shown are <b>sample prices</b> in AED and are for demonstration only. Orders are pre-orders, confirmed by Zidan before any payment.
        </p>
        <p>
          <b>WeCode Parts by Zidan Sharif</b> &middot; Part of the{' '}
          <a href={CONTACT.appUrl} target="_blank" rel="noreferrer">WeCode</a> family
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const route = useRoute();
  const [first, second] = route.path;
  let section = 'home';
  let page;
  if (!first) page = <Home />;
  else if (first === 'shop') {
    section = route.query.get('cat') === 'Project Kits' ? 'kits' : 'shop';
    page = <Shop query={route.query} />;
  } else if (first === 'product' && second) {
    section = 'shop';
    page = <ProductPage id={second} />;
  } else if (first === 'cart') {
    section = 'cart';
    page = <CartPage />;
  } else if (first === 'checkout') {
    section = 'cart';
    page = <Checkout />;
  } else if (first === 'order' && second) {
    section = 'cart';
    page = <Confirmation number={second} />;
  } else if (first === 'scan') {
    section = 'scan';
    page = <Scan initial={second} />;
  } else if (first === 'contact') {
    section = 'contact';
    page = <Contact />;
  } else {
    page = (
      <div className="wrap section center">
        <h1>Page not found</h1>
        <p className="muted">That page does not exist.</p>
        <a className="btn" href="#/">Back to home</a>
      </div>
    );
  }
  return (
    <>
      <Header section={section} />
      <main>{page}</main>
      <Footer />
    </>
  );
}
