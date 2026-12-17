import { useState, useEffect, useRef } from 'react';
import './MusicPlayer.css';

/**
 * Dual-Vinyl Pill Audio Player — adapts automatically to Day & Night themes.
 * - Plays real HTML5 MP3 via `audioSrc` (falls back to built-in Web Audio lo-fi synth if file is missing)
 * - Smoothly switches tracks when theme changes
 * - Scrubbable progress bar + dual spinning vinyl discs
 */
export default function MusicPlayer({
  audioSrc,
  title = 'Love nwantiti',
  artist = 'Ishika Jain',
  theme = 'day',
  initialDuration = 142,
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [usingSynth, setUsingSynth] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(initialDuration);

  const audioRef = useRef(null);
  const synthRef = useRef(null);
  const timerRef = useRef(null);
  const progressBarRef = useRef(null);
  const isPlayingRef = useRef(false);
  const prevSrcRef = useRef(audioSrc);

  isPlayingRef.current = isPlaying;

  const formatTime = (secs) => {
    const safe = Number.isFinite(secs) && secs >= 0 ? secs : 0;
    const m = Math.floor(safe / 60);
    const s = Math.floor(safe % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // ── Web Audio Lo-Fi Synthesizer Fallback ──
  const startSynth = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!synthRef.current) {
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.24, ctx.currentTime);

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(theme === 'night' ? 620 : 820, ctx.currentTime);

        masterGain.connect(filter);
        filter.connect(ctx.destination);

        // Warmer major chords for day, dreamy minor chords for night
        const chords =
          theme === 'night'
            ? [
                [220.0, 261.63, 329.63, 392.0], // Am7
                [174.61, 220.0, 261.63, 329.63], // Fmaj7
                [146.83, 220.0, 261.63, 329.63], // Dm9
                [164.81, 196.0, 246.94, 293.66], // Em7
              ]
            : [
                [261.63, 329.63, 392.0, 493.88], // Cmaj7
                [220.0, 261.63, 329.63, 392.0], // Am7
                [293.66, 349.23, 440.0, 523.25], // Dm7
                [196.0, 246.94, 293.66, 349.23], // G7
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

            osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq + (Math.random() * 0.4 - 0.2), ctx.currentTime);

            noteGain.gain.setValueAtTime(0.001, ctx.currentTime);
            noteGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.4);
            noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3.4);

            osc.connect(noteGain);
            noteGain.connect(masterGain);

            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 3.5);
          });

          const bassOsc = ctx.createOscillator();
          const bassGain = ctx.createGain();
          bassOsc.type = 'sine';
          bassOsc.frequency.setValueAtTime(currentNotes[0] / 2, ctx.currentTime);
          bassGain.gain.setValueAtTime(0.001, ctx.currentTime);
          bassGain.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + 0.3);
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
              masterGain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.25);
              setTimeout(() => {
                try {
                  ctx.close();
                } catch {}
              }, 300);
            } catch {}
            synthRef.current = null;
          },
        };
      } else if (synthRef.current.ctx.state === 'suspended') {
        synthRef.current.ctx.resume();
      }
    } catch {
      // Ignore AudioContext errors
    }
  };

  const stopSynth = () => {
    if (synthRef.current) {
      synthRef.current.stop();
    }
  };

  // Switch audio seamlessly when Day / Night theme changes `audioSrc`
  useEffect(() => {
    if (prevSrcRef.current === audioSrc) return;
    prevSrcRef.current = audioSrc;

    const wasPlaying = isPlayingRef.current;
    stopSynth();
    setUsingSynth(false);
    setCurrentTime(0);
    setDuration(initialDuration);

    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.load();

      if (wasPlaying) {
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            setUsingSynth(false);
          })
          .catch(() => {
            // Fallback to synth if the theme's MP3 file hasn't been added yet
            startSynth();
            setUsingSynth(true);
            setIsPlaying(true);
          });
      }
    }
  }, [audioSrc, initialDuration]);

  // Toggle play / pause
  const togglePlay = () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopSynth();
      setIsPlaying(false);
      setUsingSynth(false);
    } else if (audioRef.current && audioSrc) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setUsingSynth(false);
        })
        .catch(() => {
          startSynth();
          setUsingSynth(true);
          setIsPlaying(true);
        });
    } else {
      startSynth();
      setUsingSynth(true);
      setIsPlaying(true);
    }
  };

  // Synth timer (only runs when using the fallback synth; real MP3 uses onTimeUpdate)
  useEffect(() => {
    if (isPlaying && usingSynth) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => (prev >= duration ? 0 : prev + 1));
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, usingSynth, duration]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSynth();
      clearInterval(timerRef.current);
    };
  }, []);

  const handleSeek = (e) => {
    if (!progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const newProgress = clickX / rect.width;
    const newTime = Math.floor(newProgress * duration);
    setCurrentTime(newTime);
    if (audioRef.current && audioSrc && !usingSynth) {
      audioRef.current.currentTime = newTime;
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      className={`vinyl-player${isPlaying ? ' is-playing' : ''}`}
      aria-label={`Interactive Vinyl Audio Player — ${title} by ${artist}`}
    >
      {audioSrc && (
        <audio
          ref={audioRef}
          src={audioSrc}
          preload="metadata"
          onLoadedMetadata={() => {
            if (audioRef.current?.duration && Number.isFinite(audioRef.current.duration)) {
              setDuration(Math.floor(audioRef.current.duration));
            }
          }}
          onTimeUpdate={() => {
            if (audioRef.current && !usingSynth) {
              setCurrentTime(Math.floor(audioRef.current.currentTime));
            }
          }}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentTime(0);
          }}
        />
      )}

      {/* ── Left Vinyl Turntable Disc ── */}
      <div className="vinyl-player__disc-wrap">
        <div className={`vinyl-disc${isPlaying ? ' is-spinning' : ''}`} aria-hidden="true">
          <div className="vinyl-disc__grooves" />
          <div className="vinyl-disc__sheen" />
          <div className="vinyl-disc__label">
            <span className="vinyl-disc__spindle" />
          </div>
        </div>
      </div>

      {/* ── Center Controls Area ── */}
      <div className="vinyl-player__center">
        <p className="vinyl-player__title" title={title}>
          {title}
        </p>

        <div
          ref={progressBarRef}
          className="vinyl-player__slider-track"
          onClick={handleSeek}
          role="slider"
          aria-label="Audio progress"
          aria-valuenow={currentTime}
          aria-valuemin={0}
          aria-valuemax={duration}
          tabIndex={0}
        >
          <div
            className="vinyl-player__slider-fill"
            style={{ width: `${progressPercent}%` }}
          />
          <div
            className="vinyl-player__slider-thumb"
            style={{ left: `${progressPercent}%` }}
          />
        </div>

        <div className="vinyl-player__time-row" aria-hidden="true">
          <span className="vinyl-player__time">{formatTime(currentTime)}</span>
          <span className="vinyl-player__time">{formatTime(duration)}</span>
        </div>

        <button
          type="button"
          className={`vinyl-player__play-btn${isPlaying ? ' is-playing' : ''}`}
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
        <div className={`vinyl-disc${isPlaying ? ' is-spinning' : ''}`} aria-hidden="true">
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
