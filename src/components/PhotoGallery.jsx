import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Pause, Play, X } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y } from 'swiper/modules';
import 'swiper/css';
import { formatDate, photo } from '../data/story.js';

function PhotoDate({ date }) {
  return date && <time dateTime={date}>{formatDate(date)}</time>;
}

function Lightbox({ entries, selected, changePhoto, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const isOpen = selected !== null;

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    dialog.showModal();
    closeRef.current.focus();
    document.body.classList.add('lightbox-open');
    return () => {
      if (dialog.open) dialog.close();
      document.body.classList.remove('lightbox-open');
    };
  }, [isOpen]);

  const entry = entries[selected];

  function onKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    changePhoto(event.key === 'ArrowLeft' ? -1 : 1);
  }

  return (
    <dialog
      className="lightbox"
      ref={dialogRef}
      aria-label="Foto kenangan"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={onKeyDown}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      {entry && (
        <div className="lightbox-panel">
          <button ref={closeRef} type="button" className="icon-button lightbox-close" aria-label="Tutup foto" onClick={onClose}><X size={22} /></button>
          <figure>
            <img src={photo(entry.asset)} alt={entry.alt} />
            <figcaption><span>{entry.caption}</span><PhotoDate date={entry.date} /></figcaption>
          </figure>
          <div className="lightbox-navigation">
            <button type="button" className="icon-button" aria-label="Foto sebelumnya di tampilan besar" onClick={() => changePhoto(-1)}><ChevronLeft size={20} /></button>
            <p aria-live="polite">{selected + 1} / {entries.length}</p>
            <button type="button" className="icon-button" aria-label="Foto berikutnya di tampilan besar" onClick={() => changePhoto(1)}><ChevronRight size={20} /></button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function PhotoGallery({ entries }) {
  const swiperRef = useRef(null);
  const triggerRef = useRef(null);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(null);
  const [slideshow, setSlideshow] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!slideshow) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) swiperRef.current?.slideNext();
    }, 4300);
    return () => window.clearInterval(timer);
  }, [slideshow]);

  function step(direction) {
    setSlideshow(false);
    if (direction === 1) swiperRef.current?.slideNext();
    else swiperRef.current?.slidePrev();
  }

  function openPhoto(index, element) {
    triggerRef.current = element;
    setSlideshow(false);
    setSelected(index);
  }

  function closePhoto() {
    setSelected(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }

  return (
    <div
      className="gallery"
      role="region"
      aria-label="Galeri foto kenangan"
      onKeyDown={(event) => {
        if (selected !== null || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
      }}
    >
      <Swiper
        modules={[A11y]}
        a11y={{ slideLabelMessage: '{{index}} dari {{slidesLength}}', itemRoleDescriptionMessage: 'Foto' }}
        onSwiper={(instance) => { swiperRef.current = instance; }}
        onRealIndexChange={(instance) => setActive(instance.realIndex)}
        onSliderFirstMove={() => setSlideshow(false)}
        focusableElements="input, select, option, textarea, video, label"
        longSwipesRatio={0.34}
        slidesPerView="auto"
        spaceBetween={20}
        speed={reducedMotion ? 0 : 420}
        centeredSlides
        loop={entries.length > 4}
        className="memory-swiper"
        breakpoints={{ 700: { spaceBetween: 38 }, 1024: { spaceBetween: 46 } }}
      >
        {entries.map(({ asset, caption, date, alt, position }, index) => (
          <SwiperSlide key={asset}>
            <button
              type="button"
              className="polaroid memory-card"
              onClick={(event) => openPhoto(index, event.currentTarget)}
              aria-label={`Perbesar foto: ${caption}`}
            >
              <span className="memory-picture">
                <img src={photo(asset + '-sm')} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: position }} />
                <span className="memory-expand" aria-hidden="true"><Expand size={16} /></span>
              </span>
              <span className="polaroid-caption">{caption}</span>
              <PhotoDate date={date} />
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="gallery-controls">
        <button type="button" className="icon-button" onClick={() => step(-1)} aria-label="Foto sebelumnya"><ChevronLeft size={20} /></button>
        <p className="gallery-count" aria-live={slideshow ? 'off' : 'polite'}>
          <span>{String(active + 1).padStart(2, '0')}</span><span aria-hidden="true">/</span>{String(entries.length).padStart(2, '0')}
        </p>
        <button type="button" className="icon-button" onClick={() => step(1)} aria-label="Foto berikutnya"><ChevronRight size={20} /></button>
        <span className="gallery-control-divider" aria-hidden="true" />
        <button
          type="button"
          className="icon-button"
          onClick={() => setSlideshow(!slideshow)}
          aria-label={slideshow ? 'Jeda slideshow' : 'Putar slideshow'}
        >
          {slideshow ? <Pause size={17} /> : <Play size={17} />}
        </button>
      </div>
      <Lightbox
        entries={entries}
        selected={selected}
        onClose={closePhoto}
        changePhoto={(direction) => setSelected((index) => (index + entries.length + direction) % entries.length)}
      />
    </div>
  );
}
