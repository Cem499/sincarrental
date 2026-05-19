// kollektion.jsx — Marken-Übersicht → Marken-Cars
const { useState: uSK, useMemo: uMK } = React;

// Build the brand index from FLEET data
function buildBrands() {
  const map = {};
  for (const car of window.FLEET) {
    // Group Mercedes-AMG with Mercedes-Benz visually for tighter brand list
    const brand = car.name === 'Mercedes-AMG' ? 'Mercedes-Benz' : car.name;
    if (!map[brand]) map[brand] = { name: brand, cars: [], minPrice: Infinity };
    map[brand].cars.push(car);
    map[brand].minPrice = Math.min(map[brand].minPrice, car.pricePerDay);
  }
  // Brand-level hero card image: pick the first/most iconic car of that brand
  const order = ['Ferrari', 'Lamborghini', 'Porsche', 'McLaren', 'Mercedes-Benz', 'BMW', 'Rolls-Royce'];
  return order
    .filter(o => map[o])
    .map((o, i) => ({
      ...map[o],
      no: String(i + 1).padStart(2, '0'),
      heroImage: map[o].cars[0].card,
    }))
    .concat(Object.keys(map).filter(k => !order.includes(k)).map((k, i) => ({
      ...map[k], no: String(order.length + i + 1).padStart(2, '0'), heroImage: map[k].cars[0].card,
    })));
}

function Kollektion({ onNavigate }) {
  const brands = uMK(() => buildBrands(), []);

  return (
    <div className="view" key="kollektion">
      <section className="kollektion-hero">
        <div className="container">
          <div className="crumb">
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('landing'); }}>Home</a>
            <span className="crumb-sep">/</span>
            <b>Kollektion</b>
          </div>
          <h1>
            <RevealLines>Unsere</RevealLines>
            <RevealLines delay={80}><em>Marken.</em></RevealLines>
          </h1>
          <FadeUp delay={200}>
            <p className="lede">
              {brands.length} Marken, {window.FLEET.length} Fahrzeuge — vom kompakten Sportwagen
              bis zur Repräsentations­limousine. Wählen Sie zuerst Ihre Marke.
            </p>
          </FadeUp>
        </div>
      </section>

      <div className="brands-grid">
        {brands.map((b, i) => (
          <BrandCard key={b.name} brand={b} index={i} onNavigate={onNavigate} />
        ))}
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function BrandCard({ brand, index, onNavigate }) {
  return (
    <article className="brand-card"
      onClick={() => onNavigate('brand', brand.name)}
      data-cursor="hover">
      <div className="brand-card-img">
        <img src={brand.heroImage} alt={brand.name} loading="lazy" />
      </div>
      <div className="brand-card-shade" />
      <div className="brand-card-meta">
        <div className="brand-card-top">
          <span className="brand-card-num">/ {brand.no}</span>
          <span className="brand-card-count">{brand.cars.length} {brand.cars.length === 1 ? 'Fahrzeug' : 'Fahrzeuge'}</span>
        </div>
        <div>
          <h2 className="brand-card-name">{brand.name}</h2>
          <div className="brand-card-foot" style={{ marginTop: 16 }}>
            <div className="brand-card-price">
              ab <b>CHF {brand.minPrice.toLocaleString('de-CH')}</b> / 24h
            </div>
            <span className="brand-card-arrow"><ArrowDiag /></span>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------- BRAND-CARS view (all cars of one brand) ---------- */
function BrandCars({ brandName, onNavigate }) {
  const cars = window.FLEET.filter(c =>
    c.name === brandName || (brandName === 'Mercedes-Benz' && c.name === 'Mercedes-AMG')
  );
  const minPrice = Math.min(...cars.map(c => c.pricePerDay));
  const maxPS = Math.max(...cars.map(c => c.specs.ps));

  return (
    <div className="view" key={`brand-${brandName}`}>
      <section className="kollektion-hero">
        <div className="container">
          <div className="crumb">
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('landing'); }}>Home</a>
            <span className="crumb-sep">/</span>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('kollektion'); }}>Kollektion</a>
            <span className="crumb-sep">/</span>
            <b>{brandName}</b>
          </div>
          <h1>
            <RevealLines>{brandName.split('-')[0]}</RevealLines>
            {brandName.includes('-') && <RevealLines delay={80}><em>{'-' + brandName.split('-').slice(1).join('-')}</em></RevealLines>}
          </h1>
          <div className="fleet-hero-meta">
            <div>Fahrzeuge<b>{cars.length}</b></div>
            <div>Ab Preis / 24h<b>CHF {minPrice.toLocaleString('de-CH')}</b></div>
            <div>Stärkste Maschine<b>{maxPS} PS</b></div>
            <div>Auslieferung<b>24 / 7 — landesweit</b></div>
          </div>
        </div>
      </section>

      <div className="fleet-grid">
        {cars.map((car, i) => (
          <FleetCard key={car.id} car={car} index={i} onNavigate={onNavigate} />
        ))}
      </div>

      <div style={{ padding: '64px 32px', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <a href="#" className="eyebrow"
           onClick={(e) => { e.preventDefault(); onNavigate('kollektion'); }}
           style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          ← andere Marken ansehen
        </a>
        <button className="btn ghost" onClick={() => onNavigate('buchung')}>
          Buchung starten <span className="arrow"><ArrowSm /></span>
        </button>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

window.Kollektion = Kollektion;
window.BrandCars = BrandCars;
