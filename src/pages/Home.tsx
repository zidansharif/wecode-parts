import { CATEGORIES, CATEGORY_BLURB, PRODUCTS } from '../data';
import { ProductArt } from '../art';
import { ProductCard } from '../components';
import { shopLink } from '../router';
import type { ArtKind, Category } from '../data';

const CAT_ART: Record<Category, ArtKind> = {
  'Project Kits': 'robotcar',
  Electronics: 'board',
  Sensors: 'ultrasonic',
  'Motors & Motion': 'servo',
  Mechanical: 'gear',
  Tools: 'multimeter',
};

export function Home() {
  const kits = PRODUCTS.filter((p) => p.kit);
  const featured = PRODUCTS.filter((p) => p.featured && !p.kit).slice(0, 8);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-text">
            <span className="pill">New &middot; Project Kits with build guides</span>
            <h1>
              Engineering parts for your <span className="grad">next build</span>
            </h1>
            <p>
              Boards, sensors, motors, mechanical parts, tools and complete project kits, picked for students and makers. Order in a minute and Zidan confirms it personally.
            </p>
            <div className="hero-cta">
              <a className="btn big" href="#/shop">Shop all parts</a>
              <a className="btn big ghost" href={shopLink({ cat: 'Project Kits' })}>Explore project kits</a>
            </div>
            <ul className="hero-points">
              <li>{PRODUCTS.length} products</li>
              <li>5 part categories + kits</li>
              <li>Pre-order, no payment online</li>
            </ul>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-logo">
              <img src="./logo.jpg" alt="" />
            </div>
            <div className="floating f1"><ProductArt kind="board" size={84} /></div>
            <div className="floating f2"><ProductArt kind="servo" size={76} /></div>
            <div className="floating f3"><ProductArt kind="gear" size={80} /></div>
            <div className="floating f4"><ProductArt kind="ultrasonic" size={70} /></div>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Shop by category</h2>
          <a href="#/shop" className="link">View all &rarr;</a>
        </div>
        <div className="cat-grid">
          {CATEGORIES.map((c) => (
            <a key={c} className="cat-tile" href={shopLink({ cat: c })}>
              <div className="cat-art"><ProductArt kind={CAT_ART[c]} size={72} /></div>
              <h3>{c}</h3>
              <p className="muted small">{CATEGORY_BLURB[c]}</p>
              <span className="muted small">{PRODUCTS.filter((p) => p.category === c).length} items</span>
            </a>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap section">
          <div className="section-head">
            <div>
              <h2>Featured project kits</h2>
              <p className="muted">Everything you need for a complete build, with a 5-8 step guide.</p>
            </div>
            <a href={shopLink({ cat: 'Project Kits' })} className="link">All kits &rarr;</a>
          </div>
          <div className="grid">
            {kits.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Featured parts</h2>
          <a href="#/shop" className="link">Browse the shop &rarr;</a>
        </div>
        <div className="grid">
          {featured.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="steps-strip">
          <div><b>1</b><h4>Pick your parts</h4><p className="muted small">Add parts or a full kit to your cart.</p></div>
          <div><b>2</b><h4>Send your pre-order</h4><p className="muted small">Fill in your details and send it by email or WhatsApp.</p></div>
          <div><b>3</b><h4>Zidan confirms</h4><p className="muted small">He confirms by email or WhatsApp and arranges payment after that.</p></div>
        </div>
      </section>
    </>
  );
}
