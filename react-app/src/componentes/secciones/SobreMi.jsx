import { UserRound } from 'lucide-react';
import doctorImg from '../../recursos/imagenes/doctor1.webp';
import { doctor } from '../../datos/sitio';
import { aboutHighlights, aboutParagraphs, values } from '../../datos/contenido';
import { useEnPantalla } from '../../hooks/useEnPantalla';
import Aparecer from '../comunes/Aparecer';
import Seccion from '../comunes/Seccion';

/**
 * Devuelve la clase CSS de una palabra según si debe resaltarse.
 * Se quitan los signos de puntuación y se pasa a minúsculas para comparar.
 */
function claseDePalabra(palabra) {
  const limpia = palabra.replace(/[.,;:!?]/g, '').toLowerCase();
  if (aboutHighlights.strong.includes(limpia)) return 'word word--strong';
  if (aboutHighlights.light.includes(limpia)) return 'word word--light';
  if (aboutHighlights.accent.includes(limpia)) return 'word word--accent';
  return 'word';
}

/**
 * Texto que aparece palabra por palabra (efecto "cascada").
 * Cada palabra es un <span> con la variable CSS --i (su posición),
 * que el CSS usa para calcular el retraso de la animación.
 */
function TextoCascada() {
  const [ref, estaVisible] = useEnPantalla({ threshold: 0.2 });
  return (
    <div ref={ref} className={`about__text cascade ${estaVisible ? 'is-visible' : ''}`}>
      {aboutParagraphs.map((parrafo, p) => (
        <p key={p}>
          {parrafo.split(/\s+/).map((palabra, i) => (
            <span key={i} className={claseDePalabra(palabra)} style={{ '--i': i }}>
              {palabra}{' '}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

/** Sección "Sobre mí": foto, texto de presentación y tarjetas de valores. */
export default function SobreMi() {
  return (
    <Seccion id="sobre-mi" eyebrow="Sobre mí" title={doctor.name} text="Una trayectoria al servicio de la salud">
      <div className="about__grid">
        <Aparecer className="about__photo">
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
        </Aparecer>
        <TextoCascada />
      </div>

      {/* Tarjetas de valores. "icon: Icono" renombra el ícono para usarlo como componente. */}
      <ul className="values-grid">
        {values.map(({ icon: Icono, title, text }, i) => (
          <Aparecer as="li" key={title} className="card value-card" delay={i * 90}>
            <span className="icon-badge" aria-hidden="true"><Icono size={22} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Aparecer>
        ))}
      </ul>
    </Seccion>
  );
}
