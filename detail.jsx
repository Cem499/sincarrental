// detail.jsx — vehicle detail page with sticky booking card

const { useState: uSD, useEffect: uED, useRef: uRD } = React;

function Detail({ carId, onNavigate }) {
  const car = window.FLEET_BY_ID[carId] || window.FLEET[0];
  const heroRef = uRD(null);
  useParallax(heroRef, 0.18);

  return (
    <div className="view" key={`detail-${carId}`}>
      {/* HERO */}
      <section className="detail-hero">
        <div className="detail-hero-img" ref={heroRef}>
          <img src={car.hero} alt={car.model} />
        </div>
        <div className="detail-hero-shade" />
        <div className="detail-hero-content">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24 }}>
            <a className="detail-back" href="#" onClick={(e) => { e.preventDefault(); onNavigate('brand', car.name === 'Mercedes-AMG' ? 'Mercedes-Benz' : car.name); }}>
              <span style={{ fontSize: 16 }}>←</span> zurück zu {car.name}
            </a>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.16em', color: 'var(--fg-dim)', textAlign: 'right', lineHeight: 1.7 }}>
              <div>FAHRZEUG · {car.no}</div>
              <div style={{ color: 'var(--fg)' }}>{car.category.toUpperCase()}</div>
              <div>BJ · {car.year}</div>
            </div>
          </div>

          <div>
            <div className="eyebrow" style={{ marginBottom: 24 }}>
              <RevealLines>{car.tagline}</RevealLines>
            </div>
            <h1>
              <RevealLines>{car.name}</RevealLines>
              <RevealLines delay={100}><em>{car.model}</em></RevealLines>
            </h1>
          </div>

          <div className="detail-hero-meta">
            <FadeUp delay={200} className="detail-hero-tags">
              <span>{car.specs.ps} PS</span>
              <span>0–100: {car.specs.zeroToHundred.toFixed(1)}s</span>
              <span>vmax: {car.specs.topSpeed} km/h</span>
              <span>{car.specs.drivetrain}</span>
            </FadeUp>
            <FadeUp delay={300}>
              <EngineSoundButton car={car} />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* BODY */}
      <div className="detail-body">
        <div className="detail-main">
          {/* Overview */}
          <div className="detail-overview">
            <div>
              <FadeUp className="eyebrow">Über das Fahrzeug</FadeUp>
              <h2 style={{ marginTop: 18 }}>
                <RevealLines>Das</RevealLines>
                <RevealLines delay={80}><em>Statement.</em></RevealLines>
              </h2>
            </div>
            <div>
              {car.description.map((p, i) => (
                <FadeUp key={i} delay={i * 120} as="p">{p}</FadeUp>
              ))}
            </div>
          </div>

          {/* Spec grid */}
          <FadeUp>
            <div className="eyebrow" style={{ marginTop: 64, marginBottom: 24 }}>Technische Daten · Animated</div>
          </FadeUp>
          <SpecGrid car={car} />

          {/* Gallery */}
          <FadeUp>
            <div className="eyebrow" style={{ marginTop: 96, marginBottom: 24 }}>Galerie · cinematic</div>
          </FadeUp>
          <div className="detail-gallery">
            {car.gallery.map((url, i) => (
              <FadeUp key={i} delay={i * 80} className={`gallery-tile ${i === 2 ? 'wide' : ''}`}>
                <img src={url} alt="" loading="lazy" />
              </FadeUp>
            ))}
          </div>

          {/* Features */}
          <FadeUp>
            <div className="eyebrow" style={{ marginTop: 96, marginBottom: 24 }}>Ausstattung & Sicherheit</div>
          </FadeUp>
          <h3 className="display" style={{ fontSize: 'clamp(36px, 4.5vw, 56px)', margin: '12px 0 32px' }}>
            <RevealLines>Premium-Features.</RevealLines>
          </h3>
          <div className="detail-features">
            <ul>
              {car.features.map((f, i) => (
                <FadeUp key={i} delay={i * 50} as="li">
                  <Tick /> <span>{f}</span>
                </FadeUp>
              ))}
            </ul>
            <ul>
              {car.safety.map((f, i) => (
                <FadeUp key={i} delay={i * 50} as="li">
                  <Tick /> <span>{f}</span>
                </FadeUp>
              ))}
            </ul>
          </div>

          {/* Related */}
          <FadeUp>
            <div className="eyebrow" style={{ marginTop: 96, marginBottom: 24 }}>Auch sehenswert</div>
          </FadeUp>
          <Related currentId={car.id} onNavigate={onNavigate} />
        </div>

        {/* Booking sticky card */}
        <BookingCard car={car} onNavigate={onNavigate} />
      </div>

      {/* Sticky mobile CTA */}
      <div className="mobile-cta">
        <button className="btn" onClick={() => onNavigate && onNavigate('buchung', car.id)}>
          Jetzt reservieren — CHF {car.pricePerDay.toLocaleString('de-CH')}/Tag <span className="arrow"><ArrowDiag /></span>
        </button>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function SpecGrid({ car }) {
  const [ref, inView] = useInView({ threshold: 0.15 });
  const items = [
    { lbl: 'PS / Power', val: car.specs.ps, suf: 'PS' },
    { lbl: '0 → 100 km/h', val: car.specs.zeroToHundred, suf: 's', dec: 1 },
    { lbl: 'Höchstgeschw.', val: car.specs.topSpeed, suf: 'km/h' },
    { lbl: 'Drehmoment', val: car.specs.torque, suf: 'Nm' },
    { lbl: 'Motor', text: car.specs.engine },
    { lbl: 'Getriebe', text: car.specs.transmission },
    { lbl: 'Antrieb', text: car.specs.drivetrain },
    { lbl: 'Verbrauch', val: car.specs.consumption, suf: car.specs.consumption < 25 ? 'l/100km' : 'kWh', dec: 1 },
    { lbl: 'Sitzplätze', val: car.specs.seats, suf: '' },
    { lbl: 'Baujahr', text: String(car.year) },
    { lbl: 'Kofferraum', val: car.specs.trunk, suf: car.specs.trunk > 5000 ? 'l' : 'l' },
    { lbl: 'Kategorie', text: car.category },
  ];
  return (
    <div className="detail-specgrid" ref={ref}>
      {items.map((s, i) => (
        <div className="spec" key={i}>
          <div className="spec-lbl">{s.lbl}</div>
          <div className="spec-val">
            {s.text
              ? <span style={{ fontSize: 22, lineHeight: 1.2, letterSpacing: '-0.01em' }}>{s.text}</span>
              : <React.Fragment>
                  <CountUp to={s.val} decimals={s.dec || 0} when={inView} duration={1400 + i * 60} />
                  {s.suf && <small>{s.suf}</small>}
                </React.Fragment>}
          </div>
        </div>
      ))}
    </div>
  );
}

function Related({ currentId, onNavigate }) {
  const rest = window.FLEET.filter(c => c.id !== currentId).slice(0, 3);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
      {rest.map((c, i) => (
        <FadeUp key={c.id} delay={i * 70}>
          <article onClick={() => { onNavigate('detail', c.id); window.scrollTo(0, 0); }}
            className="flcard" style={{ cursor: 'none' }}>
            <div className="flcard-img" style={{ aspectRatio: '16/10' }}>
              <img src={c.card} alt={c.model} loading="lazy" />
            </div>
            <div className="flcard-body" style={{ padding: 20 }}>
              <h3 className="flcard-name" style={{ fontSize: 24 }}>{c.name} <em>{c.model}</em></h3>
              <div className="flcard-foot" style={{ marginTop: 16 }}>
                <div className="flcard-price">
                  <small>ab / 24h</small>
                  CHF {c.pricePerDay.toLocaleString('de-CH')}
                </div>
                <span className="btn-icon"><ArrowDiag size={14} /></span>
              </div>
            </div>
          </article>
        </FadeUp>
      ))}
    </div>
  );
}

function BookingCard({ car, onNavigate }) {
  const today = new Date();
  const fmt = (d) => d.toLocaleDateString('de-CH', { weekday: 'short', day: '2-digit', month: 'short' });
  const tom = new Date(today); tom.setDate(tom.getDate() + 1);
  const later = new Date(today); later.setDate(later.getDate() + 3);

  const [start, setStart] = uSD(tom);
  const [end, setEnd] = uSD(later);
  const [delivery, setDelivery] = uSD('Zürich Hbf');
  const [openCal, setOpenCal] = uSD(false);

  const days = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
  const sub = car.pricePerDay * days;
  const ins = 89 * days;
  const concierge = days >= 2 ? 0 : 120;
  const total = sub + ins + concierge;

  return (
    <aside className="booking">
      <div className="booking-head">
        <div>
          <div className="lbl">ab pro 24h</div>
          <div className="price">
            CHF {car.pricePerDay.toLocaleString('de-CH')} <small>/ Tag</small>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="lbl">Bewertung</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 14 }}>4.9 ★</div>
        </div>
      </div>

      <div className="booking-row">
        <div onClick={() => setOpenCal(true)}>
          <label>Abholung</label>
          <div className="val">{fmt(start)}</div>
        </div>
        <div onClick={() => setOpenCal(true)}>
          <label>Rückgabe</label>
          <div className="val">{fmt(end)}</div>
        </div>
      </div>

      {openCal && <MiniCalendar start={start} end={end}
        onSelect={(s, e) => { setStart(s); setEnd(e); }}
        onClose={() => setOpenCal(false)} />}

      <div style={{ display: 'grid', gap: 8 }}>
        <label className="lbl" style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--fg-mute)' }}>Auslieferung</label>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['Zürich Hbf', 'ZRH Airport', 'Privat-Adresse'].map(opt => (
            <button key={opt} onClick={() => setDelivery(opt)}
              className={`chip ${delivery === opt ? 'active' : ''}`}
              style={{ fontSize: 11, padding: '6px 10px' }}>{opt}</button>
          ))}
        </div>
      </div>

      <div className="booking-summary">
        <div className="row"><span>{days} {days === 1 ? 'Tag' : 'Tage'} × CHF {car.pricePerDay.toLocaleString('de-CH')}</span><span>CHF {sub.toLocaleString('de-CH')}</span></div>
        <div className="row"><span>Vollkasko (CHF 89/Tag)</span><span>CHF {ins.toLocaleString('de-CH')}</span></div>
        <div className="row"><span>Premium-Service</span><span>{concierge === 0 ? 'inkl.' : `CHF ${concierge}`}</span></div>
        <div className="row total"><span>Total</span><b>CHF {total.toLocaleString('de-CH')}</b></div>
      </div>

      <button className="btn" style={{ width: '100%' }} onClick={() => onNavigate && onNavigate('buchung', car.id)}>
        Jetzt reservieren <span className="arrow"><ArrowDiag /></span>
      </button>
      <div className="booking-fine">Kostenfrei stornierbar bis 48h vorher</div>
    </aside>
  );
}

/* tiny in-place "calendar" — visual only */
function MiniCalendar({ start, end, onSelect, onClose }) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [month, setMonth] = uSD(new Date(today.getFullYear(), today.getMonth(), 1));
  const [pick, setPick] = uSD([start, end]);

  const firstDow = (month.getDay() + 6) % 7; // Mon-first
  const daysIn = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysIn; d++) cells.push(new Date(month.getFullYear(), month.getMonth(), d));

  const monthLabel = month.toLocaleDateString('de-CH', { month: 'long', year: 'numeric' });
  const inRange = (d) => pick[0] && pick[1] && d > pick[0] && d < pick[1];
  const same = (a, b) => a && b && a.toDateString() === b.toDateString();

  const onDay = (d) => {
    if (d < today) return;
    if (!pick[0] || (pick[0] && pick[1])) setPick([d, null]);
    else if (d <= pick[0]) setPick([d, null]);
    else setPick([pick[0], d]);
  };

  const confirm = () => {
    if (pick[0] && pick[1]) {
      onSelect(pick[0], pick[1]);
      onClose();
    }
  };

  return (
    <div style={{
      border: '1px solid var(--line)', borderRadius: 6, padding: 16, background: 'var(--bg)',
      display: 'flex', flexDirection: 'column', gap: 10
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
                style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--fg-dim)' }}>←</button>
        <div className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase' }}>{monthLabel}</div>
        <button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
                style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--fg-dim)' }}>→</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 2, fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--fg-mute)', textAlign: 'center', letterSpacing: '0.1em' }}>
        {['MO', 'DI', 'MI', 'DO', 'FR', 'SA', 'SO'].map(w => <div key={w} style={{ padding: '4px 0' }}>{w}</div>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 2 }}>
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const past = d < today;
          const isStart = same(d, pick[0]);
          const isEnd = same(d, pick[1]);
          const between = inRange(d);
          return (
            <button key={i} onClick={() => onDay(d)}
              disabled={past}
              style={{
                aspectRatio: '1/1',
                fontFamily: 'var(--mono)',
                fontSize: 11,
                color: past ? 'var(--fg-mute)' : (isStart || isEnd ? 'var(--bg)' : 'var(--fg)'),
                background: (isStart || isEnd) ? 'var(--fg)' : (between ? 'rgba(244,241,236,.12)' : 'transparent'),
                border: 0,
                borderRadius: 4,
                opacity: past ? 0.3 : 1,
              }}>
              {d.getDate()}
            </button>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
        <button className="chip" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>Abbrechen</button>
        <button className={`chip ${pick[0] && pick[1] ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center' }} onClick={confirm} disabled={!pick[0] || !pick[1]}>Bestätigen</button>
      </div>
    </div>
  );
}

/* -------- Engine sound (WebAudio synth) -------- */
function EngineSoundButton({ car }) {
  const [playing, setPlaying] = uSD(false);
  const ctxRef = uRD(null);
  const nodesRef = uRD(null);

  const start = () => {
    if (playing) return stop();
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = ctxRef.current || new Ctx();
    ctxRef.current = ctx;

    const out = ctx.createGain();
    out.gain.value = 0.0001;
    out.connect(ctx.destination);

    // Low rumble sawtooth
    const low = ctx.createOscillator();
    low.type = 'sawtooth';
    low.frequency.value = 56;
    const lowG = ctx.createGain(); lowG.gain.value = 0.18;
    low.connect(lowG).connect(out);

    // Mid sawtooth — engine harmonic
    const mid = ctx.createOscillator();
    mid.type = 'sawtooth';
    mid.frequency.value = 110;
    const midG = ctx.createGain(); midG.gain.value = 0.09;
    mid.connect(midG).connect(out);

    // Higher whine
    const hi = ctx.createOscillator();
    hi.type = 'square';
    hi.frequency.value = 220;
    const hiG = ctx.createGain(); hiG.gain.value = 0.025;
    hi.connect(hiG).connect(out);

    // White noise for grit
    const bufSize = 2 * ctx.sampleRate;
    const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const noiseData = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) noiseData[i] = (Math.random() * 2 - 1) * 0.5;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuf;
    noise.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = 320;
    const noiseG = ctx.createGain(); noiseG.gain.value = 0.06;
    noise.connect(noiseFilter).connect(noiseG).connect(out);

    // Low-pass to take edge off
    const master = ctx.createBiquadFilter();
    master.type = 'lowpass';
    master.frequency.value = 1200;

    [low, mid, hi].forEach(o => o.start());
    noise.start();

    // rev: ramp frequency up then back
    const t = ctx.currentTime;
    out.gain.linearRampToValueAtTime(0.45, t + 0.15);
    low.frequency.linearRampToValueAtTime(56, t + 0.0);
    low.frequency.exponentialRampToValueAtTime(180, t + 1.4);
    low.frequency.exponentialRampToValueAtTime(72, t + 3.2);
    mid.frequency.exponentialRampToValueAtTime(330, t + 1.4);
    mid.frequency.exponentialRampToValueAtTime(140, t + 3.2);
    hi.frequency.exponentialRampToValueAtTime(640, t + 1.4);
    hi.frequency.exponentialRampToValueAtTime(280, t + 3.2);
    out.gain.exponentialRampToValueAtTime(0.0001, t + 3.6);

    nodesRef.current = { osc: [low, mid, hi], noise, out };
    setPlaying(true);

    setTimeout(() => stop(), 3700);
  };

  const stop = () => {
    if (!nodesRef.current) { setPlaying(false); return; }
    try {
      nodesRef.current.osc.forEach(o => o.stop());
      nodesRef.current.noise.stop();
    } catch (e) {}
    nodesRef.current = null;
    setPlaying(false);
  };

  uED(() => () => stop(), []);

  return (
    <button className={`detail-sound ${playing ? 'playing' : ''}`} onClick={start} data-cursor="hover">
      <span className="play">
        {playing
          ? <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
          : <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20" /></svg>
        }
      </span>
      <span>Engine — {car.specs.engine.split(' ').slice(-1)[0]}</span>
      <span className="bars"><i /><i /><i /><i /></span>
    </button>
  );
}

window.Detail = Detail;
