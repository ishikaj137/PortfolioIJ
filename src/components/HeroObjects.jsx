import { useParallax } from '../hooks/useParallax';
import MusicPlayer from './MusicPlayer';

/**
 * Theme-specific audio tracks.
 * Add your MP3 files to `public/audio/day.mp3` and `public/audio/night.mp3`
 * and customize the titles below anytime.
 */
const THEME_TRACKS = {
  day: {
    audioSrc: '/audio/day.mp3',
    title: 'Love nwantiti',
    artist: 'Ishika Jain',
  },
  night: {
    audioSrc: '/audio/night.mp3',
    title: 'Talking to the Moon',
    artist: 'Ishika Jain',
  },
};

/**
 * HeroObjects — The retro-style Dual-Vinyl Music Player anchored with its
 * handwritten "tune in ♫" doodle and floating musical notes.
 * Switches song, track title, and styling automatically with Day / Night mode.
 */
export default function HeroObjects({ theme = 'day' }) {
  const playerRef = useParallax(0.12);
  const track = THEME_TRACKS[theme] || THEME_TRACKS.day;

  return (
    <div ref={playerRef} className="hero-object hero-object--player">
      {/* Hand-drawn cursive 'tune in ♫' + sketched curved arrow */}
      <div className="doodle-tune-in" aria-hidden="true">
        <span className="doodle-tune-text">
          {theme === 'night' ? 'night vibes ♫' : 'tune in ♫'}
        </span>
        <svg className="doodle-tune-arrow" width="56" height="40" viewBox="0 0 56 40">
          <path
            d="M8,6 C20,4 38,10 43,29"
            fill="none"
            stroke="#FFF9E9"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
          />
          <path
            d="M34,24 L44,31 L46,19"
            fill="none"
            stroke="#FFF9E9"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.95"
          />
        </svg>
      </div>

      {/* Floating musical notes beside the player */}
      <span className="doodle-music-note doodle-music-note--1" aria-hidden="true">♪</span>
      <span className="doodle-music-note doodle-music-note--2" aria-hidden="true">♫</span>

      <MusicPlayer
        audioSrc={track.audioSrc}
        title={track.title}
        artist={track.artist}
        theme={theme}
      />
    </div>
  );
}
