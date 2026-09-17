import { useState, useEffect } from 'react';
import './Nav.css';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* ── Top-left: Location label ── */}
      <div className={`nav-location${scrolled ? ' nav-location--scrolled' : ''}`}>
        <span className="nav-location__icon">⌖</span>
        <span>AI / ML ENGINEER</span>
      </div>

      {/* ── Top-center: Floating capsule ── */}
      <nav className={`nav-capsule${scrolled ? ' nav-capsule--scrolled' : ''}`} id="nav">
        <div className="nav-capsule__avatar">IJ</div>

        <div className="nav-capsule__links">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="nav-capsule__link">
              {l.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-capsule__cta">
          <span>✉</span> Work with me
        </a>
      </nav>

      {/* ── Top-right: Controls ── */}
      <div className="nav-controls">
        <button
          className={`nav-control-btn${scrolled ? ' nav-control-btn--scrolled' : ''}`}
          aria-label="Menu"
        >
          —
        </button>
        <button
          className={`nav-control-btn${scrolled ? ' nav-control-btn--scrolled' : ''}`}
          aria-label="Theme"
        >
          ☼
        </button>
      </div>

      {/* ── Mobile toggle ── */}
      <button
        className={`nav-mobile-toggle${scrolled ? ' nav-mobile-toggle--scrolled' : ''}${mobileOpen ? ' nav-mobile-toggle--open' : ''}`}
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>

      {/* ── Mobile menu ── */}
      <div className={`nav-mobile-menu${mobileOpen ? ' nav-mobile-menu--open' : ''}`}>
        {links.map((l) => (
          <a key={l.label} href={l.href} className="nav-capsule__link" onClick={closeMobile}>
            {l.label}
          </a>
        ))}
        <a href="#contact" className="nav-capsule__link" onClick={closeMobile}>Contact</a>
      </div>
    </>
  );
}
