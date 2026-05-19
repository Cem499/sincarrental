// landing.jsx — the landing page (hero, marquee, fleet preview, stats, experience, closing)

const { useState: uSL, useEffect: uEL, useRef: uRL, useMemo: uML } = React;

function Hero({ onNavigate }) {
  const imgRef = uRL(null);
  useParallax(imgRef, 0.16);

  return (
    <section className="hero">
      <div className="hero-media">
        <img ref={imgRef}
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=2400&q=85&auto=format&fit=crop"
          alt="" />
        <div className="hero-vignette" />
      </div>

      <div className="hero-content">
        <div className="hero-top">
          <div>
            <div className="eyebrow"><RevealLines>zürich</RevealLines></div>
            <div className="eyebrow" style={{ marginTop: 8, color: 'var(--fg-mute)' }}>
              <RevealLines delay={150}>luxus-fahrzeugvermietung mit persönlichem service</RevealLines>
            </div>
          </div>
        </div>

        <h1 className="hero-headline">
          <RevealLines>Fahren Sie</RevealLines>
          <RevealLines delay={100}><em>das</em></RevealLines>
          <RevealLines delay={200}>Aussergewöhnliche.</RevealLines>
        </h1>

        <div className="hero-bottom">
          <FadeUp delay={400}>
            <p className="hero-tagline">
              Ein kuratierter Fundus aus Sportwagen, Limousinen und SUVs.<br/>
              Geliefert dort, wo Sie sind. 24 Stunden, drei Tage, ein Wochenende.
            </p>
          </FadeUp>
          <FadeUp delay={500} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => onNavigate('kollektion')}>
              Kollektion ansehen <span className="arrow"><ArrowDiag /></span>
            </button>
          </FadeUp>
        </div>
      </div>

    </section>
  );
}

function Marquee() {
  const words = ['Ferrari', 'Lamborghini', 'Porsche', 'McLaren', 'Rolls-Royce', 'Mercedes-AMG', 'Bentley', 'BMW M', 'Aston Martin', 'Bugatti'];
  const seq = [...words, ...words]; // duplicate for seamless loop
  return (
    <div className="marquee">
      <div className="marquee-track">
        {seq.map((w, i) => (
          <React.Fragment key={i}>
            <span>{w}</span>
            <span className="marquee-star"><StarGlyph /></span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function FleetPreview({ onNavigate }) {
  // Pick a curated 4 — hero sportscars + one limousine + one SUV
  const pick = ['ferrari-296', 'lambo-huracan', 'rolls-phantom', 'lambo-urus'];
  const cars = pick.map(id => window.FLEET_BY_ID[id]);

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow"><RevealLines>02 — Collection</RevealLines></div>
          <h2>
            <RevealLines><em>Collection.</em></RevealLines>
          </h2>
          <FadeUp delay={200} className="desc">
            Wir führen nicht alles. Wir führen das, was wir selbst fahren würden. Jedes Fahrzeug wird vor der Auslieferung detailliert, getankt, kalibriert. Nur Schweizer Zulassungen, vollständig versichert.
          </FadeUp>
        </div>

        <div className="fleet-preview">
          {cars.map((c, i) => (
            <FleetPreviewCard key={c.id} car={c} index={i} onNavigate={onNavigate} />
          ))}
        </div>

        <div style={{ marginTop: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 24, borderTop: '1px solid var(--line)', paddingTop: 28 }}>
          <FadeUp className="eyebrow" style={{ color: 'var(--fg-mute)' }}>
            {window.FLEET.length} weitere Fahrzeuge in der Flotte
          </FadeUp>
          <FadeUp delay={100}>
            <button className="btn ghost" onClick={() => onNavigate('kollektion')}>
              Gesamte Flotte ansehen <span className="arrow"><ArrowSm /></span>
            </button>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function FleetPreviewCard({ car, index, onNavigate }) {
  const [ref, inView] = useInView({ threshold: 0.1 });
  return (
    <article ref={ref}
      className="fcard"
      onClick={() => onNavigate('detail', car.id)}>
      <div className="fcard-img"><img src={car.card} alt={car.model} loading="lazy" /></div>
      <div className="fcard-shade" />
      <div className="fcard-meta">
        <div className="fcard-top">
          <span className="fcard-tag">{car.category}</span>
          <span className="fcard-no">/ {car.no}</span>
        </div>
        <div>
          <div className="fcard-name">
            {car.name} <em>{car.model}</em>
          </div>
          <div className="fcard-foot" style={{ marginTop: 16 }}>
            <div className="fcard-price">
              <span className="lbl">ab / 24h</span>
              CHF {car.pricePerDay.toLocaleString('de-CH')}
            </div>
            <span className="fcard-arrow"><ArrowDiag /></span>
          </div>
        </div>
      </div>
    </article>
  );
}

function Stats() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  return (
    <section className="section" style={{ padding: '40px 0' }} ref={ref}>
      <div className="container">
        <div className="stats">
          <div className="stat">
            <div className="stat-num"><CountUp to={124} when={inView} /></div>
            <div className="stat-lbl">Fahrzeuge im Fundus</div>
          </div>
          <div className="stat">
            <div className="stat-num"><CountUp to={830} when={inView} /><small>PS</small></div>
            <div className="stat-lbl">Top-Maschine</div>
          </div>
          <div className="stat">
            <div className="stat-num">Zürich</div>
            <div className="stat-lbl">Standort</div>
          </div>
          <div className="stat">
            <div className="stat-num"><CountUp to={4.9} decimals={1} when={inView} duration={1600} /><small>/5</small></div>
            <div className="stat-lbl">Bewertung</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section">
      <div className="container">
        <div className="experience">
          <div className="experience-text">
            <FadeUp className="eyebrow">04 — Service</FadeUp>
            <h3 style={{}}>
              <RevealLines>Nicht ein</RevealLines>
              <RevealLines delay={80}>Auto mieten —</RevealLines>
              <RevealLines delay={160}><em>einen Tag </em></RevealLines>
              <RevealLines delay={240}><em>komponieren.</em></RevealLines>
            </h3>
            <FadeUp delay={200} as="p">
              Anlieferung an Ihr Hotel, Ihren Flughafen, Ihre Adresse. Vollgetankt, gereinigt, kalibriert. Unser Team plant Strecken durch die Schweizer Alpen, koordiniert Restaurant-Reservierungen, organisiert eine Fotografin am Sustenpass.
            </FadeUp>
            <FadeUp delay={300} as="p">
              Sie fahren. Wir kümmern uns um den Rest.
            </FadeUp>

            <ul className="experience-list">
              {[
                ['01', 'Direktauslieferung 24/7', 'In Zürich kostenlos. Schweizweit ab CHF 180.'],
                ['02', 'Vollkasko bereits inkludiert', 'Selbstbehalt CHF 3.000. Reduzierbar auf 0.'],
                ['03', 'Routen-Konzeption inklusive', 'Furka, Susten, Klausen — kuratiert, fotografiert.'],
                ['04', 'Multi-Fahrzeug-Wochenenden', 'Tag eins Limousine, Tag zwei Sportwagen.'],
              ].map(([n, t, d], i) => (
                <li key={n}>
                  <span className="num">{n}</span>
                  <div>
                    <div className="ti">{t}</div>
                    <div className="ds">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <FadeUp delay={150} className="experience-media">
            <img src="https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1400&q=85&auto=format&fit=crop" alt="" />
            <div className="experience-tag">[ Service · CH ]</div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function ClosingCTA({ onNavigate }) {
  return (
    <section className="closing">
      <h2 className="closing-headline">
        <RevealLines>Schreiben Sie</RevealLines>
        <RevealLines delay={100}><em>Ihr</em></RevealLines>
        <RevealLines delay={200}>Wochenende.</RevealLines>
      </h2>
      <FadeUp delay={300} style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button className="btn" onClick={() => onNavigate('kollektion')}>
          Fahrzeug auswählen <span className="arrow"><ArrowDiag /></span>
        </button>
        <button className="btn ghost" onClick={() => onNavigate('kollektion')}>
          Anrufen <span className="arrow"><ArrowSm /></span>
        </button>
      </FadeUp>
      <div className="mono" style={{ marginTop: 56, fontSize: 11, color: 'var(--fg-mute)', letterSpacing: '0.18em' }}>
        +41 78 585 60 16 · 24 / 7 · INFO@SINCARRENTAL.CH
      </div>
    </section>
  );
}

function Footer({ onNavigate }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">sincarrental.</div>
            <p className="footer-tag">
              Luxus-Fahrzeugvermietung mit persönlichem Service. Schweizer Präzision, italienisches Temperament, britische Diskretion.
            </p>
            <div style={{ marginTop: 24, display: 'flex', gap: 8 }}>
              {['IG', 'YT', 'X', 'IN'].map(s => (
                <a key={s} href="#" className="btn-icon" onClick={(e) => e.preventDefault()}
                   style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.1em' }}>
                  {s}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4>Kollektion</h4>
            <ul>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('kollektion'); }}>Sportwagen</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('kollektion'); }}>Luxuslimousinen</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('kollektion'); }}>SUVs</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('kollektion'); }}>Business</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('kollektion'); }}>Transporter</a></li>
            </ul>
          </div>
          <div>
            <h4>Service</h4>
            <ul>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Premium-Service</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Direktauslieferung</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Versicherung</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Business-Konten</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Fotografie-Routen</a></li>
            </ul>
          </div>
          <div>
            <h4>Kontakt</h4>
            <ul>
              <li><a href="#">+41 78 585 60 16</a></li>
              <li><a href="#">info@sincarrental.ch</a></li>
              <li><a href="#">Riedmattstrasse 9<br/>8153 Rümlang</a></li>
              <li><a href="#">WhatsApp Beratung</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-credit">
          <span>Website erstellt von</span>
          <a href="https://www.sin-digital.com" target="_blank" rel="noopener">
            <img src="Logo_Sin-Digital.png" alt="Sin Digital" className="footer-credit-logo" />
          </a>
        </div>
        <div className="footer-foot">
          <div>© {year} sincarrental ag · alle rechte vorbehalten</div>
          <div style={{ display: 'flex', gap: 24 }}>
            <a href="#">AGB</a>
            <a href="#">Datenschutz</a>
            <a href="#">Impressum</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Landing({ onNavigate }) {
  return (
    <div className="view" key="landing">
      <Hero onNavigate={onNavigate} />
      <Marquee />
      <FleetPreview onNavigate={onNavigate} />
      <Stats />
      <Experience />
      <ClosingCTA onNavigate={onNavigate} />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

window.Landing = Landing;
