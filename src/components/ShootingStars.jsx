import { useEffect, useState } from 'react';
import './ShootingStars.css';

let nextStarId = 1;

function createShootingStar() {
  const id = nextStarId++;
  // Start across the upper-left to upper-right sky so streaks travel gracefully down-right
  const top = 4 + Math.random() * 48; // 4% to 52% viewport height
  const left = 8 + Math.random() * 82; // 8% to 90% viewport width
  const angle = 24 + Math.random() * 18; // 24deg to 42deg downward diagonal
  const length = 95 + Math.random() * 115; // 95px to 210px luminous tail
  const distance = 220 + Math.random() * 260; // 220px to 480px travel distance
  const duration = 0.75 + Math.random() * 0.65; // 0.75s to 1.4s
  const brightness = 0.75 + Math.random() * 0.25;

  return { id, top, left, angle, length, distance, duration, brightness };
}

/**
 * ShootingStars — Ambient night-sky layer that spawns organic,
 * randomly falling shooting stars across the viewport in Night Mode.
 */
export default function ShootingStars() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let spawnTimer;
    const cleanupTimers = new Set();

    const spawn = () => {
      const star = createShootingStar();
      setStars((prev) => [...prev.slice(-6), star]);

      const removeTimer = setTimeout(() => {
        setStars((prev) => prev.filter((s) => s.id !== star.id));
        cleanupTimers.delete(removeTimer);
      }, (star.duration + 0.2) * 1000);
      cleanupTimers.add(removeTimer);

      // Random natural interval between 1.1s and 3.4s (occasionally a quick pair!)
      const isQuickPair = Math.random() < 0.22;
      const nextDelay = isQuickPair
        ? 350 + Math.random() * 450
        : 1200 + Math.random() * 2300;
      spawnTimer = setTimeout(spawn, nextDelay);
    };

    // Trigger an initial welcoming shooting star shortly after entering night mode
    spawnTimer = setTimeout(spawn, 450);

    return () => {
      clearTimeout(spawnTimer);
      cleanupTimers.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <div className="shooting-stars" aria-hidden="true">
      {stars.map((s) => (
        <div
          key={s.id}
          className="shooting-star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            '--star-angle': `${s.angle}deg`,
            '--star-length': `${s.length}px`,
            '--star-distance': `${s.distance}px`,
            '--star-duration': `${s.duration}s`,
            '--star-brightness': s.brightness,
          }}
        >
          <span className="shooting-star__streak" />
        </div>
      ))}
    </div>
  );
}
