import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Mail } from 'lucide-react';
import { MotionConfig, useInView, useReducedMotion } from 'motion/react';
import { ChapterTitle, Copy, Reveal } from './components/Chapter.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import Opening from './sections/Opening.jsx';
import { Beginning, Gratitude, LittleThings } from './sections/PhotoChapters.jsx';
import { Apology, Ending, LastLetter, UnspokenWords, Wishes } from './sections/LetterChapters.jsx';
import { memories, personal, story } from './data/story.js';

const PhotoGallery = lazy(() => import('./components/PhotoGallery.jsx'));

function Header({ audioRef, onMusicStart }) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a href="#awal" className="brand"><span className="brand-icon"><Mail size={16} strokeWidth={1.5} /></span>surat tuk eca</a>
        <nav className="site-nav" aria-label="Bagian surat">
          <a href="#pertemuan">Awal Cerita</a>
          <a href="#kenangan">Kenangan</a>
          <a href="#surat">Surat Terakhir</a>
        </nav>
        <MusicPlayer audioRef={audioRef} track={personal.music} onPlaybackStart={onMusicStart} />
      </div>
    </header>
  );
}

function Memories() {
  const galleryRef = useRef(null);
  const galleryIsNear = useInView(galleryRef, { once: true, margin: '400px' });

  return (
    <section id="kenangan" className="chapter memories-chapter" aria-labelledby="memories-title">
      <Reveal className="shell center-copy">
        <ChapterTitle id="memories-title" label="Album kenangan" title="Our Beautiful Memories" />
        <Copy paragraphs={story.memories} />
      </Reveal>
      <div className="gallery-space" ref={galleryRef}>
        {galleryIsNear && (
          <Suspense fallback={<p className="gallery-loading" role="status">Memuat galeri…</p>}>
            <PhotoGallery entries={memories} />
          </Suspense>
        )}
      </div>
    </section>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [finished, setFinished] = useState(false);
  const audioRef = useRef(null);
  const musicHasStarted = useRef(false);
  const openingTimer = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => () => window.clearTimeout(openingTimer.current), []);

  function showBeginning() {
    const chapter = document.getElementById('pertemuan');
    if (window.location.hash !== '#pertemuan') {
      window.history.pushState(null, '', '#pertemuan');
    }
    chapter.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    document.getElementById('first-title').focus({ preventScroll: true });
  }

  function openLetter() {
    if (openingTimer.current) return;

    const audio = audioRef.current;
    if (audio?.paused && !musicHasStarted.current) {
      audio.play().catch(() => {
        // The Music button remains available if playback needs a separate tap.
      });
    }

    if (opened || reducedMotion) {
      setOpened(true);
      showBeginning();
      return;
    }

    setOpened(true);
    openingTimer.current = window.setTimeout(() => {
      openingTimer.current = null;
      showBeginning();
    }, 760);
  }

  function replay() {
    window.clearTimeout(openingTimer.current);
    openingTimer.current = null;
    setOpened(false);
    setFinished(false);
    document.getElementById('opening-title').focus({ preventScroll: true });
  }

  function finish() {
    musicHasStarted.current = true;
    audioRef.current?.pause();
    setFinished(true);
  }

  return (
    <MotionConfig reducedMotion="user">
      <a href="#cerita" className="skip-link">Lewati navigasi</a>
      <Header audioRef={audioRef} onMusicStart={() => { musicHasStarted.current = true; }} />
      <main id="cerita" tabIndex={-1}>
        <Opening opened={opened} onOpen={openLetter} />
        <Beginning />
        <Memories />
        <LittleThings />
        <Gratitude />
        <Apology />
        <UnspokenWords />
        <Wishes />
        <LastLetter />
        <Ending finished={finished} onFinish={finish} onReplay={replay} />
      </main>
    </MotionConfig>
  );
}
