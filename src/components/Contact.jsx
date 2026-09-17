import { useInView } from '../hooks/useInView';
import './Contact.css';

export default function Contact() {
  const [ref, isVisible] = useInView();

  return (
    <>
      <section className="contact section" id="contact">
        {/* Background grain texture */}
        <div className="contact__bg" aria-hidden="true">
          <svg width="100%" height="100%">
            <filter id="contact-noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#contact-noise)" />
          </svg>
        </div>

        {/* Floating decoration — yellow circle */}
        <div className="contact__deco" aria-hidden="true">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="contact-stripes" patternUnits="userSpaceOnUse"
                width="8" height="8" patternTransform="rotate(45)">
                <rect width="4" height="8" fill="#F9D342" />
                <rect x="4" width="4" height="8" fill="#FCEAA0" />
              </pattern>
            </defs>
            <circle cx="100" cy="100" r="98" fill="url(#contact-stripes)" />
          </svg>
        </div>

        <div className="container">
          <div ref={ref} className={`contact__inner reveal${isVisible ? ' is-visible' : ''}`}>
            <h2 className="contact__headline">
              Let's Build<br />
              Something<br />
              <span className="contact__headline-accent">Useful.</span>
            </h2>

            <p className="contact__subtext">
              I'm always open to discussing new projects, collaborations,
              or interesting problems worth solving.
            </p>

            <div className="contact__links">
              <a href="mailto:hello@ishikajain.com" className="contact__link">
                Email ↗
              </a>
              <a href="#" className="contact__link" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href="#" className="contact__link" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a href="#" className="contact__link" target="_blank" rel="noopener noreferrer">
                Resume ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="container">
          <div className="footer__inner">
            <p className="footer__copy">© {new Date().getFullYear()} Ishika Jain</p>
            <a href="#hero" className="footer__back">↑ Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
