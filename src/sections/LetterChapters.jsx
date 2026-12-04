import { Heart } from 'lucide-react';
import { ChapterTitle, Copy, Flourish, Reveal } from '../components/Chapter.jsx';
import FloatingParticles from '../components/FloatingParticles.jsx';
import { personal, photo, story } from '../data/story.js';

export function Apology() {
  return (
    <section id="maaf" className="chapter apology-chapter" aria-labelledby="apology-title">
      <FloatingParticles />
      <Reveal className="shell center-copy">
        <Flourish />
        <ChapterTitle id="apology-title" label="Dari hati" title="I’m Sorry" />
        <Copy paragraphs={story.apology} />
      </Reveal>
    </section>
  );
}

export function UnspokenWords() {
  return (
    <section id="tak-terucap" className="chapter unspoken-chapter" aria-labelledby="unspoken-title">
      <Reveal className="shell">
        <div className="unspoken-paper">
          <ChapterTitle id="unspoken-title" title="Things I Never Said" />
          <Copy paragraphs={story.unspoken} />
          <Flourish />
        </div>
      </Reveal>
    </section>
  );
}

export function Wishes() {
  return (
    <section id="doa" className="chapter wishes-chapter" aria-labelledby="wishes-title">
      <img className="wishes-blooms" src={photo('memory-07-sm')} alt="" loading="lazy" decoding="async" />
      <Reveal className="shell center-copy">
        <div className="sunrise" aria-hidden="true"><span>✧</span><i /><span>✦</span></div>
        <ChapterTitle id="wishes-title" label="Doa dan harapan" title="My Wishes for You" />
        <Copy paragraphs={story.wishes} />
      </Reveal>
    </section>
  );
}

export function LastLetter() {
  const { salutation, paragraphs, closing } = story.letter;
  return (
    <section id="surat" className="chapter last-letter-chapter" aria-labelledby="letter-title">
      <Reveal className="shell">
        <div className="letter-heading">
          <ChapterTitle id="letter-title" label="Surat terakhir" title="One Last Letter" />
          <Flourish />
        </div>
        <article className="letter-paper" aria-label="Isi surat terakhir">
          <Heart className="letter-heart" size={23} strokeWidth={1.3} aria-hidden="true" />
          <p className="letter-salutation">{salutation}</p>
          <div className="story-copy">
            {paragraphs.map((text) => (
              <p key={text}>
                {text.split(/\*([^*]+)\*/).map((part, index) => (
                  index % 2 === 0 ? part : <em key={index}>{part}</em>
                ))}
              </p>
            ))}
          </div>
          <p className="letter-closing"><strong>{closing}</strong></p>
          {personal.sender && <p className="letter-sender">{personal.sender}</p>}
        </article>
      </Reveal>
    </section>
  );
}

export function Ending({ finished, onFinish, onReplay }) {
  return (
    <section id="penutup" className="chapter ending-chapter" aria-labelledby="ending-title">
      <FloatingParticles />
      <Reveal className="shell ending-inner">
        <figure className="ending-photo">
          <img src={photo('ending')} alt="Foto berdua di antara tanaman hijau" loading="lazy" decoding="async" />
        </figure>
        <ChapterTitle id="ending-title" title="Until We Meet Again" />
        <Copy paragraphs={story.ending} />
        <p className="ending-quote" lang="en">Be happy, even if it’s without me. ♡</p>
        <div className="ending-actions">
          <a className="button button--primary" href="#awal" onClick={onReplay}>Baca Kembali</a>
          <button className="button button--outline" type="button" onClick={onFinish}>Selesai Membaca</button>
        </div>
        <p className="finish-message" role="status">{finished && 'Terima kasih sudah membaca. ♡'}</p>
      </Reveal>
    </section>
  );
}
