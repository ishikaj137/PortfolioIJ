import { useState, useEffect } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import WaveTransition from './components/WaveTransition';
import Work from './components/Work';
import Expertise from './components/Expertise';
import Experience from './components/Experience';
import Contact from './components/Contact';
import PaperPlane from './components/PaperPlane';
import ShootingStars from './components/ShootingStars';
import { useSmoothScroll } from './hooks/useSmoothScroll';

export default function App() {
  useSmoothScroll();

  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'day';
    return localStorage.getItem('portfolio-theme') === 'night' ? 'night' : 'day';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'day' ? 'night' : 'day'));
  };

  return (
    <div style={{ position: 'relative' }}>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      {theme === 'day' ? <PaperPlane /> : <ShootingStars />}
      <Hero theme={theme} />
      {/* Main content with organic cloud-wave transition */}
      <main style={{ position: 'relative', zIndex: 10, background: 'transparent' }}>
        <WaveTransition />
        <Work />
        <Expertise />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
