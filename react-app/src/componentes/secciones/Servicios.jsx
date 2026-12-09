import { Check } from 'lucide-react';
import { services } from '../../datos/contenido';
import BotonTurno from '../comunes/BotonTurno';
import Aparecer from '../comunes/Aparecer';
import Seccion from '../comunes/Seccion';

/** Sección "Servicios": tarjetas de consultas, estudios y cirugías. */
export default function Servicios() {
  return (
    <Seccion
      id="servicios"
      eyebrow="Servicios"
      title="Servicios Médicos"
      text="Atención médica integral con tecnología de vanguardia y trato personalizado."
    >
      <ul className="services-grid">
        {services.map(({ icon: Icono, title, text, listTitle, subtitle, items, featured }, i) => (
          <Aparecer as="li" key={title} className={`card service-card ${featured ? 'service-card--featured' : ''}`} delay={i * 100}>
            <span className="icon-badge icon-badge--lg" aria-hidden="true"><Icono size={26} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
            <h4>{listTitle}</h4>
            {subtitle && <p className="service-card__subtitle">{subtitle}</p>}
            <ul className="check-list">
              {items.map((item) => (
                <li key={item}><Check size={16} aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </Aparecer>
        ))}
      </ul>
      <Aparecer className="services__cta">
        <p>¿Querés hacer una consulta o un estudio?</p>
        <BotonTurno>Solicitar turno</BotonTurno>
      </Aparecer>
    </Seccion>
  );
}
