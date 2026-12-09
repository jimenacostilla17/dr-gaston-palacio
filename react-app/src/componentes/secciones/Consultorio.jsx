import { useState } from 'react';
import { officeFeatures, officeGallery } from '../../datos/contenido';
import VisorImagenes from '../comunes/VisorImagenes';
import Aparecer from '../comunes/Aparecer';
import Seccion from '../comunes/Seccion';
import Miniatura from '../comunes/Miniatura';

/** Sección "Consultorio": características del lugar y galería de fotos. */
export default function Consultorio() {
  // Posición de la foto abierta en el visor (null = visor cerrado).
  const [imagenAbierta, setImagenAbierta] = useState(null);

  return (
    <Seccion
      id="galeria"
      eyebrow="Consultorio"
      title="Consultorio"
      text="Instalaciones modernas diseñadas para brindarte comodidad y confianza."
    >
      <ul className="features-grid">
        {officeFeatures.map(({ icon: Icono, title, text }, i) => (
          <Aparecer as="li" key={title} className="feature" delay={i * 80}>
            <span className="icon-badge" aria-hidden="true"><Icono size={22} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Aparecer>
        ))}
      </ul>
      <div className="gallery">
        {officeGallery.map((imagen, i) => (
          <Aparecer key={imagen.src} className={`gallery__item gallery__item--${i + 1}`} delay={i * 100}>
            <Miniatura image={imagen} iconSize={18} onOpen={() => setImagenAbierta(i)} />
          </Aparecer>
        ))}
      </div>
      <VisorImagenes images={officeGallery} index={imagenAbierta} onClose={() => setImagenAbierta(null)} onChange={setImagenAbierta} />
    </Seccion>
  );
}
