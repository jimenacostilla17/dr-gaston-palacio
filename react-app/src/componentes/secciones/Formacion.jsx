import { useState } from 'react';
import { Images } from 'lucide-react';
import { certifications, trajectory } from '../../datos/contenido';
import VisorImagenes from '../comunes/VisorImagenes';
import Aparecer from '../comunes/Aparecer';
import Seccion from '../comunes/Seccion';
import TituloSeccion from '../comunes/TituloSeccion';
import Miniatura from '../comunes/Miniatura';

/**
 * Una etapa de la línea de tiempo con sus fotos.
 * Cada etapa tiene su propio visor: `imagenAbierta` guarda la posición
 * de la foto abierta, o null si no hay ninguna abierta.
 */
function EtapaTrayectoria({ etapa, posicion }) {
  const [imagenAbierta, setImagenAbierta] = useState(null);
  const { icon: Icono, title, text, images } = etapa;

  return (
    <Aparecer as="li" className="timeline__item" delay={posicion * 80}>
      <span className="timeline__icon" aria-hidden="true"><Icono size={22} /></span>
      <div className="timeline__card card">
        <h3>{title}</h3>
        <p>{text}</p>
        <span className="timeline__hint" aria-hidden="true"><Images size={15} /> Ver fotos</span>
        <div className="timeline__gallery">
          {images.map((imagen, i) => (
            <Miniatura key={imagen.src} image={imagen} iconSize={16} onOpen={() => setImagenAbierta(i)} />
          ))}
        </div>
      </div>
      <VisorImagenes images={images} index={imagenAbierta} onClose={() => setImagenAbierta(null)} onChange={setImagenAbierta} />
    </Aparecer>
  );
}

/** Sección "Formación y Trayectoria": línea de tiempo y certificaciones. */
export default function Formacion() {
  return (
    <Seccion
      id="formacion"
      tinted
      eyebrow="Formación académica"
      title="Formación y Trayectoria"
      text="Formación profesional y experiencia que respaldan una atención especializada."
    >
      <ol className="timeline">
        {trajectory.map((etapa, i) => (
          <EtapaTrayectoria key={etapa.title} etapa={etapa} posicion={i} />
        ))}
      </ol>

      <div className="certifications">
        <TituloSeccion
          eyebrow="Acreditaciones profesionales"
          title="Certificaciones y Membresías"
          text="Formación profesional, recertificación y pertenencia a instituciones vinculadas a la especialidad."
        />
        <ul className="cert-grid">
          {certifications.map((certificacion, i) => (
            <Aparecer as="li" key={certificacion.title} className="card cert-card" delay={i * 80}>
              <span className="cert-card__logo">
                <img src={certificacion.logo} alt={certificacion.logoAlt} loading="lazy" />
              </span>
              <div>
                <h3>{certificacion.title}</h3>
                <p>{certificacion.text}</p>
              </div>
            </Aparecer>
          ))}
        </ul>
      </div>
    </Seccion>
  );
}
