import { useState, useEffect, useRef } from 'react';
import './MusicPlayer.css';

/**
 * RetroMusicPlayer — A tactile, vintage-inspired floating audio player.
 * Features:
 * - Dual spinning tape reels (animated when playing)
 * - Play / Pause toggle with real audio playback
 * - Built-in Web Audio API soothing lo-fi synthesizer (zero external dependencies, always plays!)
 * - Support for configurable HTML5 audio file via `audioSrc` prop
 * - Scrubbable / clickable progress bar
 * - Track title, artist, elapsed / total duration display
 * - Tactile buttons, volume toggle, animated equalizer bars, and screw accents
 */
export default function MusicPlayer({
  audioSrc,
  title = 'Resonance — Lo-Fi Chill',
  artist = 'Ishika Jain',
  initialDuration = 142, // 2:22 in seconds
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(initialDuration);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef(null);
  const synthRef = useRef(null);
  const timerRef = useRef(null);
  const progressBarRef = useRef(null);

  // Format seconds to mm:ss
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // ── Web Audio Lo-Fi Synthesizer Fallback ──
  // Creates a warm, gentle 4-chord lo-fi ambient loop if no external audio file is supplied
  const startSynth = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!synthRef.current) {
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(isMuted ? 0 : 0.28, ctx.currentTime);

        // Low-pass filter for warm vintage tape sound
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(780, ctx.currentTime);

        masterGain.connect(filter);
        filter.connect(ctx.destination);

        // Lo-Fi chords: Cmaj7 (C4, E4, G4, B4), Am7 (A3, C4, E4, G4), Dm7 (D4, F4, A4, C5), G7 (G3, B3, D4, F4)
        const chords = [
          [261.63, 329.63, 392.00, 493.88], // Cmaj7
          [220.00, 261.63, 329.63, 392.00], // Am7
          [293.66, 349.23, 440.00, 523.25], // Dm7
          [196.00, 246.94, 293.66, 349.23], // G7
        ];

        let chordIndex = 0;
        let isRunning = true;

        const playNextChord = () => {
          if (!isRunning || ctx.state === 'closed') return;
          const currentNotes = chords[chordIndex % chords.length];
          chordIndex++;

          currentNotes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const noteGain = ctx.createGain();

            // Triangle wave has warm mellow harmonics
            osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq + (Math.random() * 0.4 - 0.2), ctx.currentTime);

            // Soft envelope: attack -> gentle sustain -> slow decay
            noteGain.gain.setValueAtTime(0.001, ctx.currentTime);
            noteGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.4);
            noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3.4);

            osc.connect(noteGain);
            noteGain.connect(masterGain);

            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 3.5);
          });

          // Soft sub bass note
          const bassOsc = ctx.createOscillator();
          const bassGain = ctx.createGain();
          bassOsc.type = 'sine';
          bassOsc.frequency.setValueAtTime(currentNotes[0] / 2, ctx.currentTime);
          bassGain.gain.setValueAtTime(0.001, ctx.currentTime);
          bassGain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.3);
          bassGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3.2);
          bassOsc.connect(bassGain);
          bassGain.connect(masterGain);
          bassOsc.start(ctx.currentTime);
          bassOsc.stop(ctx.currentTime + 3.5);
        };

        playNextChord();
        const chordInterval = setInterval(playNextChord, 3500);

        synthRef.current = {
          ctx,
          masterGain,
          chordInterval,
          stop: () => {
            isRunning = false;
            clearInterval(chordInterval);
            try {
              masterGain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.3);
              setTimeout(() => {
                try { ctx.close(); } catch {}
              }, 350);
            } catch {}
            synthRef.current = null;
          },
        };
      } else if (synthRef.current.ctx.state === 'suspended') {
        synthRef.current.ctx.resume();
      }
    } catch {
      // AudioContext fallback ignored
    }
  };

  const stopSynth = () => {
    if (synthRef.current) {
      synthRef.current.stop();
    }
  };

  // Toggle play/pause
  const togglePlay = () => {
    if (isPlaying) {
      // Pause
      if (audioRef.current && audioSrc) {
        audioRef.current.pause();
      } else {
        stopSynth();
      }
      setIsPlaying(false);
      clearInterval(timerRef.current);
    } else {
      // Play
      if (audioRef.current && audioSrc) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {
          // If external audio fails, fallback to synth
          startSynth();
          setIsPlaying(true);
        });
      } else {
        startSynth();
        setIsPlaying(true);
      }
    }
  };

  // Progress timer
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            return 0; // loop
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, duration]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopSynth();
      clearInterval(timerRef.current);
    };
  }, []);

  // Handle scrub on progress bar
  const handleSeek = (e) => {
    if (!progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const newProgress = clickX / rect.width;
    const newTime = Math.floor(newProgress * duration);
    setCurrentTime(newTime);
    if (audioRef.current && audioSrc) {
      audioRef.current.currentTime = newTime;
    }
  };

  // Toggle Mute
  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
    if (synthRef.current) {
      synthRef.current.masterGain.gain.setValueAtTime(
        nextMuted ? 0 : 0.28,
        synthRef.current.ctx.currentTime
      );
    }
  };

  const progressPercent = Math.min(100, (currentTime / duration) * 100);

  return (
    <div
      className={`vinyl-player ${isPlaying ? 'is-playing' : ''}`}
      aria-label="Interactive Vinyl Audio Player"
    >
      {/* Optional real HTML5 audio */}
      {audioSrc && (
        <audio
          ref={audioRef}
          src={audioSrc}
          onLoadedMetadata={() => {
            if (audioRef.current?.duration) {
              setDuration(Math.floor(audioRef.current.duration));
            }
          }}
          onEnded={() => setIsPlaying(false)}
        />
      )}

      {/* ── Left Vinyl Turntable Disc ── */}
      <div className="vinyl-player__disc-wrap">
        <div className={`vinyl-disc ${isPlaying ? 'is-spinning' : ''}`} aria-hidden="true">
          <div className="vinyl-disc__grooves" />
          <div className="vinyl-disc__sheen" />
          <div className="vinyl-disc__label">
            <span className="vinyl-disc__spindle" />
          </div>
        </div>
      </div>

      {/* ── Center Controls Area ── */}
      <div className="vinyl-player__center">
        {/* Track Title (monospace) */}
        <p className="vinyl-player__title" title={title}>
          {title || 'My design journey, rapped'}
        </p>

        {/* Inset Slider Track */}
        <div
          ref={progressBarRef}
          className="vinyl-player__slider-track"
          onClick={handleSeek}
          role="slider"
          aria-valuenow={currentTime}
          aria-valuemin="0"
          aria-valuemax={duration}
          tabIndex={0}
        >
          <div
            className="vinyl-player__slider-fill"
            style={{ width: `${progressPercent}%` }}
          />
          {/* 3D Pebble Thumb */}
          <div
            className="vinyl-player__slider-thumb"
            style={{ left: `${progressPercent}%` }}
          />
        </div>

        {/* Time Row */}
        <div className="vinyl-player__time-row" aria-hidden="true">
          <span className="vinyl-player__time">{formatTime(currentTime)}</span>
          <span className="vinyl-player__time">{formatTime(duration)}</span>
        </div>

        {/* Center Circular Play/Pause Button — ONLY play pause */}
        <button
          className={`vinyl-player__play-btn ${isPlaying ? 'is-playing' : ''}`}
          onClick={togglePlay}
          title={isPlaying ? 'Pause' : 'Play'}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
              <rect x="1" y="1" width="3.2" height="12" rx="1.2" />
              <rect x="7.8" y="1" width="3.2" height="12" rx="1.2" />
            </svg>
          ) : (
            <svg width="13" height="14" viewBox="0 0 13 14" fill="currentColor">
              <path d="M2.5 1.8 C2.5 1.0 3.4 0.5 4.1 0.95 L11.8 5.65 C12.4 6.05 12.4 7.0 11.8 7.4 L4.1 12.1 C3.4 12.5 2.5 12.0 2.5 11.2 Z" />
            </svg>
          )}
        </button>
      </div>

      {/* ── Right Vinyl Turntable Disc ── */}
      <div className="vinyl-player__disc-wrap">
        <div className={`vinyl-disc ${isPlaying ? 'is-spinning' : ''}`} aria-hidden="true">
          <div className="vinyl-disc__grooves" />
          <div className="vinyl-disc__sheen" />
          <div className="vinyl-disc__label">
            <span className="vinyl-disc__spindle" />
          </div>
        </div>
      </div>
    </div>
  );
}
