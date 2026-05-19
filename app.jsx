// app.jsx — entry, view routing, smooth scroll

const { useState: uS, useEffect: uE } = React;

function App() {
  const [view, setView] = uS('landing');
  const [detailId, setDetailId] = uS(null);
  const [brandName, setBrandName] = uS(null);
  const [buchungCarId, setBuchungCarId] = uS(null);

  // Lenis smooth scroll
  uE(() => {
    if (!window.Lenis) return;
    const lenis = new window.Lenis({ duration: 1.2, easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)), smoothWheel: true });
    let raf;
    const tick = (time) => { lenis.raf(time); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, [view]);

  const navigate = (next, payload) => {
    if (next === 'detail') setDetailId(payload);
    if (next === 'brand') setBrandName(payload);
    if (next === 'buchung') setBuchungCarId(payload || null);
    setView(next);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <React.Fragment>
      <CustomCursor />
      <Nav view={view} onNavigate={navigate} />
      <main className="page">
        {view === 'landing' && <Landing onNavigate={navigate} />}
        {view === 'kollektion' && <Kollektion onNavigate={navigate} />}
        {view === 'brand' && <BrandCars brandName={brandName} onNavigate={navigate} />}
        {view === 'detail' && <Detail carId={detailId} onNavigate={navigate} />}
        {view === 'buchung' && <Buchung onNavigate={navigate} prefillCarId={buchungCarId} />}
        {view === 'kontakt' && <Kontakt onNavigate={navigate} />}
      </main>
    </React.Fragment>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
