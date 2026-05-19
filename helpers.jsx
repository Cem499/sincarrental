// helpers.jsx — shared React hooks + small components for sincarrental

const { useEffect, useRef, useState, useLayoutEffect, useMemo, useCallback } = React;

/* -------- viewport reveal hook (scroll-based) --------
   We can't use IntersectionObserver in this preview env, so we register a
   single passive scroll listener and run all checks on it (rAF-throttled).
   Initial check runs after mount via rAF; once an element is seen, it's
   removed from the watch list — no polling, no layout thrashing. */
const __scrollSubs = new Set();
let __scrollRaf = null;
let __scrollWired = false;
function __runChecks() {
  __scrollRaf = null;
  __scrollSubs.forEach(fn => fn());
}
function __scheduleCheck() {
  if (__scrollRaf == null) __scrollRaf = requestAnimationFrame(__runChecks);
}
function __ensureScrollWired() {
  if (__scrollWired) return;
  __scrollWired = true;
  window.addEventListener('scroll', __scheduleCheck, { passive: true });
  window.addEventListener('resize', __scheduleCheck);
  window.addEventListener('load', __scheduleCheck);
}

function useInView(opts = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    __ensureScrollWired();
    const offsetPct = opts.rootMarginBottomPct ?? 8;
    let alive = true;
    const check = () => {
      if (!alive) return;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const triggerLine = vh - (vh * offsetPct / 100);
      const visible = r.top < triggerLine && r.bottom > 0;
      if (visible) {
        alive = false;
        __scrollSubs.delete(check);
        setInView(true);
      }
    };
    __scrollSubs.add(check);
    // Initial passes — first synchronous-ish, then after layout settles
    const t1 = setTimeout(check, 30);
    const t2 = setTimeout(check, 200);
    return () => {
      alive = false;
      __scrollSubs.delete(check);
      clearTimeout(t1); clearTimeout(t2);
    };
  }, []);
  return [ref, inView];
}

/* -------- animated count up -------- */
function useCountUp(target, { duration = 1400, decimals = 0, start = 0, when = true } = {}) {
  // In throttled/hidden environments rAF and setTimeout barely fire. Default the
  // value to the target so users always see the real number. The animation, when
  // it can run, will play from `start` to `target` like a normal count-up.
  const [val, setVal] = useState(target);
  const startedRef = useRef(false);
  useEffect(() => {
    if (!when || startedRef.current) return;
    startedRef.current = true;
    // Only attempt the animation when the page is actually visible.
    if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
      setVal(target);
      return;
    }
    setVal(start);
    const t0 = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const v = start + (target - start) * ease(p);
      setVal(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, when]);
  return decimals === 0 ? Math.round(val) : Number(val.toFixed(decimals));
}

function CountUp({ to, decimals = 0, when = true, prefix = '', suffix = '', duration = 1400 }) {
  const v = useCountUp(to, { decimals, when, duration });
  const fmt = decimals === 0 ? v.toLocaleString('de-CH') : v.toLocaleString('de-CH', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return <span>{prefix}{fmt}{suffix}</span>;
}

/* -------- reveal wrappers -------- */
function RevealLines({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView();
  return (
    <span ref={ref} className={`reveal-line ${inView ? 'in' : ''} ${className}`}>
      <span style={{ animationDelay: `${delay}ms` }}>{children}</span>
    </span>
  );
}

function FadeUp({ children, delay = 0, className = '', as: As = 'div', style = {} }) {
  const [ref, inView] = useInView();
  return (
    <As ref={ref} className={`fade-up ${inView ? 'in' : ''} ${className}`} style={{ ...style, animationDelay: `${delay}ms` }}>
      {children}
    </As>
  );
}

/* -------- custom cursor (subtle dot + ring) -------- */
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const target = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
      }
    };
    const onOver = (e) => {
      const el = e.target.closest('a, button, .flcard, .fcard, .chip, [data-cursor="hover"]');
      setHover(!!el);
    };
    let raf;
    const animateRing = () => {
      ring.current.x += (target.current.x - ring.current.x) * 0.14;
      ring.current.y += (target.current.y - ring.current.y) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(animateRing);
    };
    raf = requestAnimationFrame(animateRing);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerover', onOver);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <React.Fragment>
      <div ref={dotRef} className={`cursor ${hover ? 'hover' : ''}`} />
      <div ref={ringRef} className={`cursor-ring ${hover ? 'hover' : ''}`} />
    </React.Fragment>
  );
}

/* -------- arrow svg used in buttons -------- */
function ArrowSm({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6, 19 12, 13 18" />
    </svg>
  );
}
function ArrowDiag({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
      <line x1="6" y1="18" x2="18" y2="6" />
      <polyline points="9 6, 18 6, 18 15" />
    </svg>
  );
}
function Tick({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
      <polyline points="4 12, 10 18, 20 6" />
    </svg>
  );
}
function StarGlyph({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
    </svg>
  );
}

/* -------- Parallax image hook -------- */
function useParallax(ref, strength = 0.18) {
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const offset = (window.innerHeight / 2 - center) * strength;
      el.style.transform = `translate3d(0, ${-offset}px, 0) scale(1.08)`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [strength]);
}

/* -------- export -------- */
Object.assign(window, {
  useInView, useCountUp, useParallax,
  CountUp, RevealLines, FadeUp, CustomCursor,
  ArrowSm, ArrowDiag, Tick, StarGlyph,
});
