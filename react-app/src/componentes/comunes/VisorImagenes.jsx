import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

/**
 * Visor de imágenes a pantalla completa (lightbox).
 * - `images`: lista de imágenes { src, alt }.
 * - `index`: posición de la imagen abierta, o null si el visor está cerrado.
 * - `onClose`: función para cerrar el visor.
 * - `onChange`: función que recibe la nueva posición al navegar.
 * Teclado: Escape cierra, flechas izquierda/derecha cambian de imagen.
 */
export default function VisorImagenes({ images, index, onClose, onChange }) {
  const botonCerrarRef = useRef(null);
  const abierto = index !== null && index !== undefined;
  const total = images.length;

  // Avanza (paso = 1) o retrocede (paso = -1). El % hace que de la última vuelva a la primera.
  function moverse(paso) {
    onChange((index + paso + total) % total);
  }

  // Al abrir: bloquea el scroll de la página y pone el foco en el botón de cerrar.
  // Al cerrar: restaura el scroll y devuelve el foco al elemento anterior.
  useEffect(() => {
    if (!abierto) return;
    const elementoAnterior = document.activeElement;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    botonCerrarRef.current?.focus();
    return () => {
      document.body.style.overflow = overflowAnterior;
      elementoAnterior?.focus?.();
    };
  }, [abierto]);

  // Atajos de teclado mientras el visor está abierto.
  useEffect(() => {
    if (!abierto) return;
    function alPresionarTecla(e) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && total > 1) moverse(1);
      if (e.key === 'ArrowLeft' && total > 1) moverse(-1);
    }
    document.addEventListener('keydown', alPresionarTecla);
    return () => document.removeEventListener('keydown', alPresionarTecla);
  });

  if (!abierto) return null;
  const imagen = images[index];

  return (
    // Hacer clic en el fondo oscuro cierra el visor.
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={imagen.alt} onClick={onClose}>
      {/* stopPropagation evita que un clic sobre la imagen cierre el visor */}
      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img src={imagen.src} alt={imagen.alt} />
        <figcaption>
          {imagen.alt}
          {total > 1 && <span> · {index + 1} / {total}</span>}
        </figcaption>
      </figure>

      <button ref={botonCerrarRef} type="button" className="lightbox__btn lightbox__close" onClick={onClose} aria-label="Cerrar imagen">
        <X size={22} />
      </button>

      {/* Las flechas solo se muestran si hay más de una imagen */}
      {total > 1 && (
        <>
          <button type="button" className="lightbox__btn lightbox__prev" onClick={(e) => { e.stopPropagation(); moverse(-1); }} aria-label="Imagen anterior">
            <ChevronLeft size={26} />
          </button>
          <button type="button" className="lightbox__btn lightbox__next" onClick={(e) => { e.stopPropagation(); moverse(1); }} aria-label="Imagen siguiente">
            <ChevronRight size={26} />
          </button>
        </>
      )}
    </div>
  );
}
