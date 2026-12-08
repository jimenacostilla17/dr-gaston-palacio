import { useState } from 'react';
import { Images } from 'lucide-react';
import { certifications, trajectory } from '../../data/content';
import Lightbox from '../ui/Lightbox';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Thumb from '../ui/Thumb';

function TrajectoryItem({ item, index }) {
  const [current, setCurrent] = useState(null);
  const { icon: Icon, title, text, images } = item;
  return (
    <Reveal as="li" className="timeline__item" delay={index * 80}>
      <span className="timeline__icon" aria-hidden="true"><Icon size={22} /></span>
      <div className="timeline__card card">
        <h3>{title}</h3>
        <p>{text}</p>
        <span className="timeline__hint" aria-hidden="true"><Images size={15} /> Ver fotos</span>
        <div className="timeline__gallery">
          {images.map((img, i) => (
            <Thumb key={img.src} image={img} iconSize={16} onOpen={() => setCurrent(i)} />
          ))}
        </div>
      </div>
      <Lightbox images={images} index={current} onClose={() => setCurrent(null)} onChange={setCurrent} />
    </Reveal>
  );
}

export default function Training() {
  return (
    <Section
      id="formacion"
      tinted
      eyebrow="Formación académica"
      title="Formación y Trayectoria"
      text="Formación profesional y experiencia que respaldan una atención especializada."
    >
      <ol className="timeline">
        {trajectory.map((item, i) => (
          <TrajectoryItem key={item.title} item={item} index={i} />
        ))}
      </ol>

      <div className="certifications">
        <SectionHeading
          eyebrow="Acreditaciones profesionales"
          title="Certificaciones y Membresías"
          text="Formación profesional, recertificación y pertenencia a instituciones vinculadas a la especialidad."
        />
        <ul className="cert-grid">
          {certifications.map((c, i) => (
            <Reveal as="li" key={c.title} className="card cert-card" delay={i * 80}>
              <span className="cert-card__logo">
                <img src={c.logo} alt={c.logoAlt} loading="lazy" />
              </span>
              <div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
