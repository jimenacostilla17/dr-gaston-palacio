import { Award, CircleCheck } from 'lucide-react';
import doctorImg from '../../recursos/imagenes/doctor.webp';
import { doctor } from '../../datos/sitio';
import { heroTrust } from '../../datos/contenido';
import BotonTurno from '../comunes/BotonTurno';

/** Portada (hero): primera pantalla con presentación, botones y foto del doctor. */
export default function Portada() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="eyebrow eyebrow--pill">{doctor.specialty}</span>
          <h1 id="hero-title">
            Tu salud <em>auditiva, respiratoria y vocal</em> es mi prioridad.
          </h1>
          <p className="hero__lead">
            Como especialista en otorrinolaringología, te ofrezco una atención cercana y
            personalizada, respaldada por tecnología de vanguardia y más de 10 años de
            experiencia al cuidado de tu bienestar.
          </p>
          <div className="hero__buttons">
            <BotonTurno size="lg">Solicitar turno</BotonTurno>
            <a className="btn btn--outline btn--lg" href="#contacto">Contactar</a>
          </div>
          <ul className="hero__trust">
            {heroTrust.map((item) => (
              <li key={item}>
                <CircleCheck size={18} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <img
              src={doctorImg}
              alt={`${doctor.name}, especialista en Otorrinolaringología`}
              width="842"
              height="1073"
              fetchPriority="high"
            />
          </div>
          <div className="hero__badge">
            <span className="hero__badge-icon" aria-hidden="true"><Award size={22} /></span>
            <span>
              <small>Experiencia</small>
              <strong>+{doctor.yearsExperience} Años</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
