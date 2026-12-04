import { ChapterTitle, Copy, Flourish, Reveal } from '../components/Chapter.jsx';
import { formatDate, personal, photo, story } from '../data/story.js';

function Timeline({ events }) {
  if (!events.length) return null;
  return (
    <ol className="timeline">
      {events.map(({ date, title, description }) => (
        <li key={date + title}>
          <time dateTime={date}>{formatDate(date)}</time>
          <strong>{title}</strong>
          {description && <p>{description}</p>}
        </li>
      ))}
    </ol>
  );
}

export function Beginning() {
  return (
    <section id="pertemuan" className="chapter first-chapter" aria-labelledby="first-title">
      <Reveal className="shell photo-spread">
        <figure className="polaroid first-photo">
          <span className="paper-tape" aria-hidden="true" />
          <img src={photo('first-meeting')} alt="Dua pengendara motor di jalan yang dinaungi pepohonan" loading="lazy" decoding="async" />
          <figcaption>
            <span className="polaroid-caption">Berdua di perjalanan</span>
          </figcaption>
        </figure>
        <div className="photo-spread-copy">
          <ChapterTitle id="first-title" label="Awal cerita" title="How It All Started" />
          <Copy paragraphs={story.beginning} />
          {personal.firstMeeting && (
            <p className="first-date">Pertama bertemu pada <time dateTime={personal.firstMeeting}>{formatDate(personal.firstMeeting)}</time>.</p>
          )}
          {personal.beginningStory && <p>{personal.beginningStory}</p>}
          <Timeline events={personal.relationshipTimeline} />
          <Flourish />
        </div>
      </Reveal>
    </section>
  );
}

export function LittleThings() {
  return (
    <section id="hal-kecil" className="chapter little-chapter" aria-labelledby="little-title">
      <Reveal className="shell photo-spread photo-spread--reverse">
        <div className="photo-spread-copy">
          <ChapterTitle id="little-title" label="Yang kurindukan" title="The Little Things I Miss" />
          <Copy paragraphs={story.littleThings} />
          <Flourish />
        </div>
        <figure className="little-photo">
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet={photo('little-things-still')} />
            <img
              src={photo('little-things')}
              alt="Dua orang duduk bersebelahan dengan dua gelas minuman di atas meja"
              width="800"
              height="450"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <figcaption>Momen-momen sederhana</figcaption>
        </figure>
      </Reveal>
    </section>
  );
}

export function Gratitude() {
  return (
    <section id="terima-kasih" className="chapter gratitude-chapter" aria-labelledby="gratitude-title">
      <Reveal className="shell photo-spread">
        <figure className="gratitude-photo">
          <img src={photo('favorite')} alt="Foto berdua dengan buket bunga ungu" loading="lazy" decoding="async" />
        </figure>
        <div className="photo-spread-copy">
          <ChapterTitle id="gratitude-title" label="Rasa syukur" title="Thank You for Everything" />
          <Copy paragraphs={story.gratitude} />
          <Flourish />
        </div>
      </Reveal>
    </section>
  );
}
