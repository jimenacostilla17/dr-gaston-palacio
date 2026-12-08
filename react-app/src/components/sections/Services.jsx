import { Check } from 'lucide-react';
import { services } from '../../data/content';
import BookingButton from '../ui/BookingButton';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

export default function Services() {
  return (
    <Section
      id="servicios"
      eyebrow="Servicios"
      title="Servicios Médicos"
      text="Atención médica integral con tecnología de vanguardia y trato personalizado."
    >
      <ul className="services-grid">
        {services.map(({ icon: Icon, title, text, listTitle, subtitle, items, featured }, i) => (
          <Reveal as="li" key={title} className={`card service-card ${featured ? 'service-card--featured' : ''}`} delay={i * 100}>
            <span className="icon-badge icon-badge--lg" aria-hidden="true"><Icon size={26} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
            <h4>{listTitle}</h4>
            {subtitle && <p className="service-card__subtitle">{subtitle}</p>}
            <ul className="check-list">
              {items.map((item) => (
                <li key={item}><Check size={16} aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
      <Reveal className="services__cta">
        <p>¿Querés hacer una consulta o un estudio?</p>
        <BookingButton>Solicitar turno</BookingButton>
      </Reveal>
    </Section>
  );
}
