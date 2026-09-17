import { useParallax } from '../hooks/useParallax';
import MusicPlayer from './MusicPlayer';

/**
 * HeroObjects — The sole floating physical object in the hero:
 * The retro-style Music Player / Cassette Deck.
 * Positioned in the middle-right area with generous breathing room.
 */
export default function HeroObjects() {
  const playerRef = useParallax(0.14);

  return (
    <div ref={playerRef} className="hero-object hero-object--player">
      <MusicPlayer
        audioSrc="/audio/track.mp3" // Put your MP3 file in public/audio/track.mp3
        title="Resonance — Lo-Fi Chill"
        artist="Ishika Jain"
      />
    </div>
  );
}
