import { useState, useEffect } from 'react';
import './Nav.css';

const links = [
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'About', href: '#expertise', id: 'expertise' },
  { label: 'Experience', href: '#experience', id: 'experience' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.55);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section for subtle pill highlight
  useEffect(() => {
    const sectionIds = ['hero', 'work', 'expertise', 'experience', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === 'hero' ? '' : entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll & handle Escape key when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="nav-root">
      {/* ── Top-left: Role label ── */}
      <a
        href="#hero"
        className={`nav-location${scrolled ? ' nav-location--scrolled' : ''}`}
        aria-label="Back to top"
      >
        <span className="nav-location__icon" aria-hidden="true">✦</span>
        <span>AI / ML ENGINEER</span>
      </a>

      {/* ── Top-center: Floating glass capsule ── */}
      <nav
        className={`nav-capsule${scrolled ? ' nav-capsule--scrolled' : ''}`}
        id="nav"
        aria-label="Primary navigation"
      >
        <a href="#hero" className="nav-capsule__avatar" aria-label="Ishika Jain home">
          IJ
        </a>

        <div className="nav-capsule__links">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`nav-capsule__link${activeId === l.id ? ' nav-capsule__link--active' : ''}`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className={`nav-capsule__cta${activeId === 'contact' ? ' nav-capsule__cta--active' : ''}`}
        >
          <span aria-hidden="true">✉</span> Work with me
        </a>
      </nav>

      {/* ── Mobile toggle ── */}
      <button
        type="button"
        className={`nav-mobile-toggle${scrolled ? ' nav-mobile-toggle--scrolled' : ''}${mobileOpen ? ' nav-mobile-toggle--open' : ''}`}
        onClick={() => setMobileOpen((open) => !open)}
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen}
      >
        <span />
        <span />
        <span />
      </button>

      {/* ── Full-screen mobile menu ── */}
      <div
        className={`nav-mobile-menu${mobileOpen ? ' nav-mobile-menu--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <a href="#hero" className="nav-mobile-menu__brand" onClick={closeMobile}>
          IJ
        </a>
        <div className="nav-mobile-menu__links">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`nav-mobile-menu__link${activeId === l.id ? ' is-active' : ''}`}
              onClick={closeMobile}
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="nav-mobile-menu__cta" onClick={closeMobile}>
            ✉ Work with me
          </a>
        </div>
      </div>
    </header>
  );
}
