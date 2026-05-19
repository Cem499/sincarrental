// kontakt.jsx — Kontaktseite mit Split-Layout (links Info, rechts Formular)
const { useState: uSC } = React;

function MailIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M3 7l9 6 9-6" /></svg>; }
function PhoneIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z" /></svg>; }
function PinIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s-7-7-7-12a7 7 0 0114 0c0 5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>; }
function ClockIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>; }
function TickG() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="4 12, 10 18, 20 6" /></svg>; }

function Kontakt({ onNavigate }) {
  const [form, setForm] = uSC({
    vorname: '', nachname: '',
    email: '', telefon: '',
    betreff: 'Fahrzeug mieten',
    customBetreff: '',
    nachricht: '',
  });
  const [sent, setSent] = uSC(false);

  const update = (k, v) => setForm(s => ({ ...s, [k]: v }));
  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.vorname || !form.nachname || !form.email) return;
    setSent(true);
  };

  const betreffs = ['Fahrzeug mieten', 'Gutschein', 'Allgemeine Anfrage'];

  return (
    <div className="view" key="kontakt">
      <section className="kontakt">
        {/* LEFT */}
        <div className="kontakt-left">
          <div className="eyebrow">Direkt erreichen</div>
          <h1>
            <RevealLines>In</RevealLines>
            <RevealLines delay={80}><em>Kontakt.</em></RevealLines>
          </h1>
          <FadeUp delay={150}>
            <p className="lede">
              Unser Team antwortet 24/7 — persönlich, nicht automatisiert.
              Egal ob Hochzeit, Filmproduktion oder Wochenend-Trip durch die Alpen:
              Wir kümmern uns.
            </p>
          </FadeUp>

          <div className="kontakt-items">
            <div className="kontakt-item">
              <span className="ico"><MailIcon /></span>
              <div>
                <div className="lbl">E-Mail</div>
                <div className="val"><a href="mailto:info@sincarrental.ch">info@sincarrental.ch</a></div>
              </div>
            </div>
            <div className="kontakt-item">
              <span className="ico"><PhoneIcon /></span>
              <div>
                <div className="lbl">Telefon</div>
                <div className="val"><a href="tel:+41785856016">+41 78 585 60 16</a></div>
              </div>
            </div>
            <div className="kontakt-item">
              <span className="ico"><PinIcon /></span>
              <div>
                <div className="lbl">Adresse</div>
                <div className="val">Riedmattstrasse 9 · 8153 Rümlang</div>
              </div>
            </div>
            <div className="kontakt-item">
              <span className="ico"><ClockIcon /></span>
              <div>
                <div className="lbl">Erreichbarkeit</div>
                <div className="val">24 / 7 erreichbar</div>
              </div>
            </div>
          </div>

          <div className="kontakt-trust">
            <span><TickG /> 24/7 erreichbar</span>
            <span><TickG /> Persönliche Beratung</span>
            <span><TickG /> Schweizweite Auslieferung</span>
            <span><TickG /> Vollkasko inkludiert</span>
          </div>
        </div>

        {/* RIGHT */}
        <form className="kontakt-right" onSubmit={onSubmit}>
          {sent ? (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', textAlign: 'center', gap: 16, padding: '64px 16px' }}>
              <div className="eyebrow gold">Empfangen</div>
              <h2 className="display" style={{ fontSize: 'clamp(40px, 6vw, 72px)', margin: 0 }}>
                Danke, <em style={{ color: 'var(--gold)' }}>{form.vorname || 'Sie'}.</em>
              </h2>
              <p style={{ color: 'var(--fg-dim)', maxWidth: 360, margin: '0 auto', fontSize: 14, lineHeight: 1.6 }}>
                Wir melden uns innerhalb der nächsten 30 Minuten unter <b style={{ color: 'var(--fg)' }}>{form.email}</b>.
              </p>
              <button type="button" className="btn ghost" onClick={() => { setSent(false); setForm({ vorname: '', nachname: '', email: '', telefon: '', betreff: 'Fahrzeug mieten', customBetreff: '', nachricht: '' }); }} style={{ alignSelf: 'center', marginTop: 16 }}>
                Weitere Anfrage <span className="arrow"><ArrowSm /></span>
              </button>
            </div>
          ) : (
            <React.Fragment>
              <div className="kontakt-section-lbl">Name</div>
              <div className="kontakt-form-row">
                <Field label="Vorname *" value={form.vorname} onChange={(v) => update('vorname', v)} />
                <Field label="Nachname *" value={form.nachname} onChange={(v) => update('nachname', v)} />
              </div>

              <div className="kontakt-section-lbl">Kontakt</div>
              <Field label="E-Mail Adresse *" type="email" value={form.email} onChange={(v) => update('email', v)} />
              <Field label="Telefon (optional)" value={form.telefon} onChange={(v) => update('telefon', v)} />

              <div className="kontakt-section-lbl">Betreff</div>
              <div className="kontakt-betreff">
                {betreffs.map(b => (
                  <button type="button" key={b}
                    className={`betreff-btn ${form.betreff === b ? 'active' : ''}`}
                    onClick={() => update('betreff', b)}>
                    {b}
                  </button>
                ))}
              </div>
              <Field label="Oder eigenen Betreff eingeben" value={form.customBetreff} onChange={(v) => update('customBetreff', v)} />

              <div className="kontakt-section-lbl">Nachricht</div>
              <Field label="Wie können wir helfen?" textarea value={form.nachricht} onChange={(v) => update('nachricht', v)} />

              <div className="kontakt-submit">
                <span className="fine">* Pflichtfelder</span>
                <button type="submit" className="btn">
                  Nachricht senden <span className="arrow"><ArrowDiag /></span>
                </button>
              </div>
            </React.Fragment>
          )}
        </form>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function Field({ label, value, onChange, type = 'text', textarea }) {
  const filled = value && value.length > 0;
  return (
    <div className={`kontakt-field ${filled ? 'filled' : ''}`}>
      <label>{label}</label>
      {textarea
        ? <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={3} />
        : <input type={type} value={value} onChange={(e) => onChange(e.target.value)} />
      }
    </div>
  );
}

window.Kontakt = Kontakt;
