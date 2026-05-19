// nav.jsx — sticky top navigation with logo + German tabs + mobile hamburger
const { useState: useStateN, useEffect: useEffectN } = React;

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.1-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.5-.9-.8-1.5-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.5-.3z"/>
      <path d="M20.5 3.5C18.3 1.2 15.3 0 12 0 5.4 0 .1 5.4.1 12c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.6c1.7.9 3.7 1.4 5.7 1.4 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.3zM12 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.8 1 1-3.7-.2-.4c-1-1.6-1.5-3.4-1.5-5.3 0-5.5 4.5-10 10-10 2.7 0 5.2 1 7.1 2.9 1.9 1.9 2.9 4.4 2.9 7.1 0 5.5-4.5 10-10 10z"/>
    </svg>
  );
}

function Nav({ view, onNavigate }) {
  const [scrolled, setScrolled] = useStateN(false);
  const [menuOpen, setMenuOpen] = useStateN(false);

  useEffectN(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when menu open
  useEffectN(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navigate = (target) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  const isHome = view === 'landing';
  const isKoll = view === 'kollektion' || view === 'brand' || view === 'detail';
  const isBuch = view === 'buchung';
  const isKont = view === 'kontakt';

  const links = [
    { label: 'Home', active: isHome, target: 'landing' },
    { label: 'Kollektion', active: isKoll, target: 'kollektion' },
    { label: 'Buchung', active: isBuch, target: 'buchung' },
    { label: 'Kontakt', active: isKont, target: 'kontakt' },
  ];

  return (
    <React.Fragment>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a className="nav-brand" href="#" onClick={(e) => { e.preventDefault(); navigate('landing'); }}>
          <img src="logo.webp" alt="sincarrental" />
        </a>
        <div className="nav-links">
          {links.map(l => (
            <a key={l.target}
               className={`nav-link ${l.active ? 'active' : ''}`}
               href="#"
               onClick={(e) => { e.preventDefault(); navigate(l.target); }}>
              {l.label}
            </a>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <a href="https://wa.me/41785856016"
             target="_blank"
             rel="noopener"
             className="nav-wa"
             data-cursor="hover">
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>
          <button className="btn nav-cta-desktop" onClick={() => navigate('buchung')}>
            Buchung <span className="arrow"><ArrowDiag /></span>
          </button>
          <button className={`nav-burger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menü">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {links.map(l => (
          <button key={l.target}
            className={`mobile-menu-link ${l.active ? 'active' : ''}`}
            onClick={() => navigate(l.target)}>
            {l.active ? <em>{l.label}</em> : l.label}
          </button>
        ))}
        <div className="mobile-menu-bottom">
          <a href="https://wa.me/41785856016" target="_blank" rel="noopener"
             className="btn ghost" onClick={() => setMenuOpen(false)}>
            WhatsApp <span className="arrow"><ArrowSm /></span>
          </a>
          <button className="btn" onClick={() => navigate('buchung')}>
            Buchung starten <span className="arrow"><ArrowDiag /></span>
          </button>
          <div className="mobile-menu-contact">
            +41 78 585 60 16<br />
            info@sincarrental.ch
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

window.Nav = Nav;
