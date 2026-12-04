import { Heart } from 'lucide-react';
import { photo } from '../data/story.js';

export default function Envelope({ opened }) {
  return (
    <div className={`envelope-art${opened ? ' is-open' : ''}`} aria-hidden="true">
      <div className="orbit orbit--outer" />
      <div className="orbit orbit--inner" />
      <span className="art-moon" />
      <span className="art-star art-star--one">✧</span>
      <span className="art-star art-star--two">✦</span>
      <span className="art-star art-star--three">✧</span>
      <span className="art-star art-star--four">✦</span>
      <div className="hero-polaroid">
        <img
          src={photo('cover-sm')}
          srcSet={`${photo('cover-sm')} 360w, ${photo('cover')} 619w`}
          sizes="(min-width: 900px) 248px, (min-width: 700px) 21vw, 165px"
          alt=""
          fetchPriority="high"
        />
        <span>with love, always</span>
      </div>
      <div className="envelope">
        <div className="envelope-letter"><span>Untukmu,</span><Heart size={20} strokeWidth={1.4} /></div>
        <div className="envelope-pocket" />
        <div className="envelope-flap" />
        <div className="wax-seal"><Heart size={24} strokeWidth={1.45} /></div>
      </div>
    </div>
  );
}
