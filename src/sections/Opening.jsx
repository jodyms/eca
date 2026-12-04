import { ChevronDown, Heart } from 'lucide-react';
import Envelope from '../components/Envelope.jsx';
import FloatingParticles from '../components/FloatingParticles.jsx';
import { personal, story } from '../data/story.js';

export default function Opening({ opened, onOpen }) {
  return (
    <section className="opening" id="awal" aria-labelledby="opening-title">
      <FloatingParticles />
      <div className="shell opening-inner">
        <div className="opening-copy">
          <p className="eyebrow opening-kicker" lang={personal.recipient ? 'id' : 'en'}><span aria-hidden="true">✦</span>{personal.recipient ? `Untuk ${personal.recipient}` : 'A little letter from my heart'}</p>
          <h1 id="opening-title" className="opening-title" tabIndex={-1}>
            <span>surat</span>{' '}<em>tuk eca</em>
          </h1>
          <p className="opening-quote">{story.opening[0]}</p>
          <div className="opening-actions">
            <button className="button button--primary" type="button" onClick={onOpen}>
              <Heart size={17} strokeWidth={1.6} /><span>{opened ? 'Lanjut Baca Surat' : 'Buka Surat Ini'}</span>
            </button>
          </div>
          <p className="opening-note">{story.opening[1]}</p>
        </div>
        <Envelope opened={opened} />
      </div>
      <a className="scroll-cue" href="#pertemuan"><span>Gulir untuk membaca</span><ChevronDown size={17} strokeWidth={1.6} /></a>
      <nav className="mobile-jump" aria-label="Lompat ke bagian">
        <a href="#kenangan">Kenangan</a><a href="#surat">Surat Terakhir</a>
      </nav>
    </section>
  );
}
