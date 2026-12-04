import { useState } from 'react';
import { AudioLines, Music2, Pause, Volume2, VolumeX } from 'lucide-react';
import { media } from '../data/story.js';

const muteKey = 'sepucuk-surat:muted';

function savedMute() {
  try {
    return window.localStorage.getItem(muteKey) === 'true';
  } catch {
    return false;
  }
}

export default function MusicPlayer({ audioRef, track, onPlaybackStart }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(savedMute);
  const [message, setMessage] = useState('');

  if (!track) return null;

  async function togglePlayback() {
    const audio = audioRef.current;
    setMessage('');
    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
    } catch (error) {
      if (error.name !== 'AbortError') setMessage('Musik belum bisa diputar.');
    }
  }

  function toggleMute() {
    const nextMuted = !muted;
    audioRef.current.muted = nextMuted;
    setMuted(nextMuted);
    try {
      window.localStorage.setItem(muteKey, String(nextMuted));
    } catch {
      // The control still works when storage is unavailable.
    }
  }

  return (
    <div className="music-controls">
      <audio
        ref={audioRef}
        src={media(track)}
        preload="none"
        autoPlay
        muted={muted}
        loop
        onPlay={() => {
          setPlaying(true);
          onPlaybackStart();
        }}
        onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setMessage('Musik belum bisa diputar.'); }}
      />
      <button type="button" className="music-button" aria-label={playing ? 'Jeda musik' : 'Putar musik'} onClick={togglePlayback}>
        {playing ? <Pause size={16} /> : <Music2 size={16} />}
        <span>Musik</span>
        {playing && !muted && <AudioLines size={14} className="music-wave" aria-hidden="true" />}
      </button>
      {playing && (
        <button className="icon-button music-mute" type="button" onClick={toggleMute} aria-label={muted ? 'Nyalakan suara' : 'Bisukan musik'}>
          {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
      )}
      <span className={message ? 'music-message' : 'sr-only'} role="status">{message}</span>
    </div>
  );
}
