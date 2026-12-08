import { useState } from 'react';
import { officeFeatures, officeGallery } from '../../data/content';
import Lightbox from '../ui/Lightbox';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import Thumb from '../ui/Thumb';

export default function Office() {
  const [current, setCurrent] = useState(null);
  return (
    <Section
      id="galeria"
      eyebrow="Consultorio"
      title="Consultorio"
      text="Instalaciones modernas diseñadas para brindarte comodidad y confianza."
    >
      <ul className="features-grid">
        {officeFeatures.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="li" key={title} className="feature" delay={i * 80}>
            <span className="icon-badge" aria-hidden="true"><Icon size={22} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </ul>
      <div className="gallery">
        {officeGallery.map((img, i) => (
          <Reveal key={img.src} className={`gallery__item gallery__item--${i + 1}`} delay={i * 100}>
            <Thumb image={img} iconSize={18} onOpen={() => setCurrent(i)} />
          </Reveal>
        ))}
      </div>
      <Lightbox images={officeGallery} index={current} onClose={() => setCurrent(null)} onChange={setCurrent} />
    </Section>
  );
}
