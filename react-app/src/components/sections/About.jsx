import { UserRound } from 'lucide-react';
import doctorImg from '../../assets/img/doctor1.webp';
import { doctor } from '../../data/site';
import { aboutHighlights, aboutParagraphs, values } from '../../data/content';
import { useInView } from '../../hooks/useInView';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

const highlightClass = (word) => {
  const clean = word.replace(/[.,;:!?]/g, '').toLowerCase();
  if (aboutHighlights.strong.includes(clean)) return 'word word--strong';
  if (aboutHighlights.light.includes(clean)) return 'word word--light';
  if (aboutHighlights.accent.includes(clean)) return 'word word--accent';
  return 'word';
};

/** Texto que aparece palabra por palabra (efecto "cascada" del sitio original). */
function CascadeText() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  return (
    <div ref={ref} className={`about__text cascade ${inView ? 'is-visible' : ''}`}>
      {aboutParagraphs.map((paragraph, p) => (
        <p key={p}>
          {paragraph.split(/\s+/).map((word, i) => (
            <span key={i} className={highlightClass(word)} style={{ '--i': i }}>
              {word}{' '}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <Section id="sobre-mi" eyebrow="Sobre mí" title={doctor.name} text="Una trayectoria al servicio de la salud">
      <div className="about__grid">
        <Reveal className="about__photo">
          <div className="about__frame">
            <img src={doctorImg} alt={`${doctor.name}, ${doctor.specialty.toLowerCase()}`} width="657" height="778" loading="lazy" />
          </div>
          <div className="about__caption">
            <span className="icon-badge" aria-hidden="true"><UserRound size={20} /></span>
            <span>
              <strong>{doctor.name}</strong>
              <small>{doctor.specialty}</small>
            </span>
          </div>
        </Reveal>
        <CascadeText />
      </div>

      <ul className="values-grid">
        {values.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="li" key={title} className="card value-card" delay={i * 90}>
            <span className="icon-badge" aria-hidden="true"><Icon size={22} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
