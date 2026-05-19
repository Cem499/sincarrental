// buchung.jsx — mehrstufige Buchungsstrecke
const { useState: uSB, useMemo: uMB } = React;

function Buchung({ onNavigate, prefillCarId }) {
  const [step, setStep] = uSB(0);
  const today = new Date(); today.setHours(0,0,0,0);
  const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);
  const later = new Date(today); later.setDate(later.getDate() + 3);

  const [carId, setCarId] = uSB(prefillCarId || window.FLEET[0].id);
  const [start, setStart] = uSB(tomorrow);
  const [end, setEnd] = uSB(later);
  const [delivery, setDelivery] = uSB('Zürich Hbf');
  const [extras, setExtras] = uSB({ vollkasko: true, zusatzfahrer: false, kindersitz: false });
  const [contact, setContact] = uSB({ name: '', email: '', phone: '' });

  const car = window.FLEET_BY_ID[carId];
  const days = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
  const sub = car.pricePerDay * days;
  const insPrice = extras.vollkasko ? 89 * days : 0;
  const driverPrice = extras.zusatzfahrer ? 39 * days : 0;
  const childPrice = extras.kindersitz ? 19 * days : 0;
  const delPrice = delivery === 'Privat-Adresse' ? 180 : 0;
  const total = sub + insPrice + driverPrice + childPrice + delPrice;

  const steps = ['Fahrzeug', 'Datum', 'Extras', 'Übersicht'];

  const fmt = (d) => d.toLocaleDateString('de-CH', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <div className="view buchung" key="buchung">
      <div className="buchung-head">
        <div>
          <div className="crumb">
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('landing'); }}>Home</a>
            <span className="crumb-sep">/</span>
            <b>Buchung</b>
          </div>
          <h1>
            <RevealLines>Ihre</RevealLines>
            <RevealLines delay={80}><em>Buchung.</em></RevealLines>
          </h1>
        </div>
        <FadeUp delay={150}>
          <p className="desc">
            Vier Schritte, fünf Minuten. Anschliessend bestätigen wir Ihre Buchung persönlich
            per Anruf — meistens schon vor Ablauf der nächsten halben Stunde.
          </p>
        </FadeUp>
      </div>

      <div className="steps-bar">
        {steps.map((s, i) => (
          <button key={s}
            className={`step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}
            onClick={() => setStep(i)}>
            <div className="n">SCHRITT {String(i + 1).padStart(2, '0')}</div>
            <div className="name">{s}</div>
          </button>
        ))}
      </div>

      <div className="buchung-body">
        <div className="buchung-stage">
          {step === 0 && (
            <Stage1 carId={carId} setCarId={setCarId} />
          )}
          {step === 1 && (
            <Stage2 start={start} end={end} setStart={setStart} setEnd={setEnd} delivery={delivery} setDelivery={setDelivery} fmt={fmt} />
          )}
          {step === 2 && (
            <Stage3 extras={extras} setExtras={setExtras} contact={contact} setContact={setContact} />
          )}
          {step === 3 && (
            <Stage4 car={car} start={start} end={end} days={days} delivery={delivery} extras={extras} contact={contact} fmt={fmt} total={total} />
          )}

          <div style={{ marginTop: 56, display: 'flex', gap: 12, justifyContent: 'space-between', flexWrap: 'wrap', borderTop: '1px solid var(--line)', paddingTop: 24 }}>
            <button className="btn ghost" onClick={() => step > 0 ? setStep(step - 1) : onNavigate('landing')}>
              {step > 0 ? '← Zurück' : '← Abbrechen'}
            </button>
            {step < 3
              ? <button className="btn" onClick={() => setStep(step + 1)}>
                  Weiter — {steps[step + 1]} <span className="arrow"><ArrowSm /></span>
                </button>
              : <button className="btn" onClick={() => alert('Buchung übermittelt! Wir melden uns innerhalb von 30 Minuten.')}>
                  Buchung bestätigen <span className="arrow"><ArrowDiag /></span>
                </button>
            }
          </div>
        </div>

        <aside className="buchung-sidebar">
          <h3>Zusammenfassung</h3>
          <div className="buchung-sum">
            <div className="ln"><span>Fahrzeug</span><b>{car.name} {car.model}</b></div>
            <div className="ln muted"><span>Kategorie</span><span>{car.category}</span></div>
            <hr />
            <div className="ln"><span>Abholung</span><b>{fmt(start)}</b></div>
            <div className="ln"><span>Rückgabe</span><b>{fmt(end)}</b></div>
            <div className="ln muted"><span>Dauer</span><span>{days} {days === 1 ? 'Tag' : 'Tage'}</span></div>
            <div className="ln muted"><span>Auslieferung</span><span>{delivery}</span></div>
            <hr />
            <div className="ln"><span>{days} × CHF {car.pricePerDay.toLocaleString('de-CH')}</span><b>CHF {sub.toLocaleString('de-CH')}</b></div>
            {extras.vollkasko && <div className="ln muted"><span>Vollkasko</span><span>CHF {insPrice.toLocaleString('de-CH')}</span></div>}
            {extras.zusatzfahrer && <div className="ln muted"><span>Zusatzfahrer</span><span>CHF {driverPrice.toLocaleString('de-CH')}</span></div>}
            {extras.kindersitz && <div className="ln muted"><span>Kindersitz</span><span>CHF {childPrice.toLocaleString('de-CH')}</span></div>}
            {delPrice > 0 && <div className="ln muted"><span>Hauslieferung</span><span>CHF {delPrice}</span></div>}
            <hr />
            <div className="total">
              <span>Total</span>
              <span className="num">CHF {total.toLocaleString('de-CH')}</span>
            </div>
          </div>
          <div className="buchung-actions">
            {step < 3
              ? <button className="btn" style={{ flex: 1 }} onClick={() => setStep(step + 1)}>
                  Weiter <span className="arrow"><ArrowSm /></span>
                </button>
              : <button className="btn" style={{ flex: 1 }} onClick={() => alert('Buchung übermittelt! Wir melden uns innerhalb von 30 Minuten.')}>
                  Bestätigen <span className="arrow"><ArrowDiag /></span>
                </button>
            }
          </div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--fg-mute)', textAlign: 'center' }}>
            Kostenfrei stornierbar bis 48h vorher
          </div>
        </aside>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

/* ---- Stages ---- */

function Stage1({ carId, setCarId }) {
  return (
    <React.Fragment>
      <h2>
        <RevealLines>Welches</RevealLines>
        <RevealLines delay={60}><em>Fahrzeug?</em></RevealLines>
      </h2>
      <p className="stage-desc">Wählen Sie aus unserer Kollektion — {window.FLEET.length} Fahrzeuge stehen bereit.</p>
      <div className="cars-picker">
        {window.FLEET.map(c => (
          <button key={c.id}
            className={`car-pick ${c.id === carId ? 'active' : ''}`}
            onClick={() => setCarId(c.id)}>
            <div className="thumb"><img src={c.card} alt={c.model} loading="lazy" /></div>
            <div className="info">
              <div className="ttl">{c.name} <em>{c.model}</em></div>
              <div className="meta">{c.specs.ps} PS · {c.category}</div>
            </div>
            <span className="price">CHF {c.pricePerDay.toLocaleString('de-CH')}</span>
          </button>
        ))}
      </div>
    </React.Fragment>
  );
}

function Stage2({ start, end, setStart, setEnd, delivery, setDelivery, fmt }) {
  const [active, setActive] = uSB('start');
  return (
    <React.Fragment>
      <h2>
        <RevealLines>Wann</RevealLines>
        <RevealLines delay={60}><em>fahren Sie?</em></RevealLines>
      </h2>
      <p className="stage-desc">Mindestens 24 Stunden, maximal 30 Tage. Schweizer und EU-Führerschein erforderlich.</p>
      <div className="date-grid">
        <div className={`date-cell ${active === 'start' ? 'active' : ''}`} onClick={() => setActive('start')}>
          <label>Abholung</label>
          <div className="val">{fmt(start)}</div>
        </div>
        <div className={`date-cell ${active === 'end' ? 'active' : ''}`} onClick={() => setActive('end')}>
          <label>Rückgabe</label>
          <div className="val">{fmt(end)}</div>
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        <Calendar
          start={start} end={end}
          onSet={(d) => {
            if (active === 'start') {
              setStart(d);
              if (d >= end) {
                const newEnd = new Date(d); newEnd.setDate(newEnd.getDate() + 1);
                setEnd(newEnd);
              }
              setActive('end');
            } else {
              if (d <= start) {
                const newStart = new Date(d); newStart.setDate(newStart.getDate() - 1);
                setStart(newStart);
              }
              setEnd(d);
            }
          }}
        />
      </div>

      <div style={{ marginTop: 40 }}>
        <h3 className="eyebrow" style={{ margin: '0 0 16px' }}>Auslieferung</h3>
        <div className="delivery-row">
          {[
            ['Zürich Hbf', 'kostenlos'],
            ['ZRH Airport', 'kostenlos'],
            ['Privat-Adresse', 'ab CHF 180'],
          ].map(([n, e]) => (
            <button key={n} className={`delivery-btn ${delivery === n ? 'active' : ''}`}
              onClick={() => setDelivery(n)}>
              <div className="nm">{n}</div>
              <div className="extra">{e}</div>
            </button>
          ))}
        </div>
      </div>
    </React.Fragment>
  );
}

function Stage3({ extras, setExtras, contact, setContact }) {
  const toggle = (k) => setExtras(e => ({ ...e, [k]: !e[k] }));
  return (
    <React.Fragment>
      <h2>
        <RevealLines>Extras</RevealLines>
        <RevealLines delay={60}><em>& Kontakt.</em></RevealLines>
      </h2>
      <p className="stage-desc">Optional, aber empfohlen. Vollkasko reduziert Ihren Selbstbehalt von CHF 3'000 auf null.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {[
          ['vollkasko', 'Vollkasko-Versicherung', 'CHF 3.000 Selbstbehalt → null', 89],
          ['zusatzfahrer', 'Zusatzfahrer', 'Bis zu 2 zusätzliche Fahrer', 39],
          ['kindersitz', 'Kindersitz', 'Premium Römer / Maxi-Cosi · alle Altersstufen', 19],
        ].map(([k, t, d, p]) => (
          <label key={k} className="delivery-btn" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 18, cursor: 'pointer', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <input type="checkbox" checked={extras[k]} onChange={() => toggle(k)}
                style={{ width: 18, height: 18, accentColor: 'var(--gold)' }} />
              <div>
                <div className="nm" style={{ fontSize: 14 }}>{t}</div>
                <div className="extra" style={{ marginTop: 4 }}>{d}</div>
              </div>
            </div>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--gold)' }}>+ CHF {p} / Tag</span>
          </label>
        ))}
      </div>

      <h3 className="eyebrow" style={{ margin: '40px 0 16px' }}>Ihre Kontaktdaten</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
        <KontaktInput label="Name" value={contact.name} onChange={(v) => setContact(s => ({ ...s, name: v }))} />
        <KontaktInput label="E-Mail Adresse" type="email" value={contact.email} onChange={(v) => setContact(s => ({ ...s, email: v }))} />
        <KontaktInput label="Telefon" value={contact.phone} onChange={(v) => setContact(s => ({ ...s, phone: v }))} />
      </div>
    </React.Fragment>
  );
}

function KontaktInput({ label, value, onChange, type = 'text' }) {
  return (
    <div className={`kontakt-field ${value ? 'filled' : ''}`}>
      <label>{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function Stage4({ car, start, end, days, delivery, extras, contact, fmt, total }) {
  return (
    <React.Fragment>
      <h2>
        <RevealLines>Final</RevealLines>
        <RevealLines delay={60}><em>prüfen.</em></RevealLines>
      </h2>
      <p className="stage-desc">Alles korrekt? Mit Bestätigung melden wir uns innerhalb von 30 Minuten persönlich.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 0, border: '1px solid var(--line)', borderRadius: 4, overflow: 'hidden' }}>
        <SummaryRow label="Fahrzeug" value={`${car.name} ${car.model} (${car.specs.ps} PS)`} />
        <SummaryRow label="Zeitraum" value={`${fmt(start)} → ${fmt(end)} · ${days} ${days === 1 ? 'Tag' : 'Tage'}`} />
        <SummaryRow label="Auslieferung" value={delivery} />
        <SummaryRow label="Vollkasko" value={extras.vollkasko ? 'Inkludiert' : 'Nicht gewünscht'} />
        <SummaryRow label="Zusatzfahrer" value={extras.zusatzfahrer ? 'Ja' : 'Nein'} />
        <SummaryRow label="Kindersitz" value={extras.kindersitz ? 'Ja' : 'Nein'} />
        <SummaryRow label="Kontakt" value={`${contact.name || '—'} · ${contact.email || '—'}`} />
        <SummaryRow label="Total" value={`CHF ${total.toLocaleString('de-CH')}`} highlight />
      </div>
    </React.Fragment>
  );
}

function SummaryRow({ label, value, highlight }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      padding: '16px 20px',
      borderBottom: '1px solid var(--line)',
      background: highlight ? 'rgba(212,175,106,.06)' : 'var(--bg-elev)',
      gap: 16,
    }}>
      <span style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--fg-mute)' }}>{label}</span>
      <span style={{ fontSize: highlight ? 22 : 14, color: highlight ? 'var(--gold)' : 'var(--fg)', fontFamily: highlight ? 'var(--display)' : 'inherit', letterSpacing: highlight ? '-0.02em' : 'normal' }}>{value}</span>
    </div>
  );
}

/* ---- Calendar ---- */
function Calendar({ start, end, onSet }) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [month, setMonth] = uSB(new Date(start.getFullYear(), start.getMonth(), 1));
  const firstDow = (month.getDay() + 6) % 7;
  const daysIn = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysIn; d++) cells.push(new Date(month.getFullYear(), month.getMonth(), d));
  const monthLabel = month.toLocaleDateString('de-CH', { month: 'long', year: 'numeric' });
  const inRange = (d) => d > start && d < end;
  const same = (a, b) => a && b && a.toDateString() === b.toDateString();

  return (
    <div style={{ border: '1px solid var(--line)', borderRadius: 4, padding: 20, background: 'var(--bg-elev)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
                style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--fg-dim)', cursor: 'pointer' }}>← prev</button>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold)' }}>{monthLabel}</div>
        <button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
                style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--fg-dim)', cursor: 'pointer' }}>next →</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4, fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--fg-mute)', textAlign: 'center', letterSpacing: '0.14em', marginBottom: 4 }}>
        {['MO', 'DI', 'MI', 'DO', 'FR', 'SA', 'SO'].map(w => <div key={w} style={{ padding: '6px 0' }}>{w}</div>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4 }}>
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const past = d < today;
          const isStart = same(d, start);
          const isEnd = same(d, end);
          const between = inRange(d);
          return (
            <button key={i} onClick={() => !past && onSet(d)}
              disabled={past}
              style={{
                aspectRatio: '1/1',
                fontFamily: 'var(--mono)',
                fontSize: 12,
                color: past ? 'var(--fg-mute)' : (isStart || isEnd ? '#0a0a0c' : 'var(--fg)'),
                background: (isStart || isEnd) ? 'var(--gold)' : (between ? 'rgba(212,175,106,.12)' : 'transparent'),
                border: 0,
                borderRadius: 4,
                opacity: past ? 0.3 : 1,
                cursor: past ? 'not-allowed' : 'none',
              }}>
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

window.Buchung = Buchung;
