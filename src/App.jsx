import Nav from './components/Nav';
import Hero from './components/Hero';
import WaveTransition from './components/WaveTransition';
import Work from './components/Work';
import Expertise from './components/Expertise';
import Experience from './components/Experience';
import Contact from './components/Contact';
import PaperPlane from './components/PaperPlane';

export default function App() {
  return (
    <div style={{ position: 'relative' }}>
      <Nav />
      <PaperPlane />
      <Hero />
      {/* Main content with organic wavy transition rising over the sticky hero */}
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
