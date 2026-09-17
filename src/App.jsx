import Nav from './components/Nav';
import Hero from './components/Hero';
import WaveTransition from './components/WaveTransition';
import Work from './components/Work';
import Expertise from './components/Expertise';
import Experience from './components/Experience';
import Contact from './components/Contact';

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      {/* Main content with organic wavy transition rising over the sticky hero */}
      <main style={{ position: 'relative', zIndex: 10, background: 'transparent' }}>
        <WaveTransition />
        <Work />
        <Expertise />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
