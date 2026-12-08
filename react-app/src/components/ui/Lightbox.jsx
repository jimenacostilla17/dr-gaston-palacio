import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

/**
 * Visor de imágenes accesible (Escape para cerrar, flechas para navegar).
 * `index` null = cerrado.
 */
export default function Lightbox({ images, index, onClose, onChange }) {
  const closeRef = useRef(null);
  const open = index !== null && index !== undefined;
  const total = images.length;

  const go = useCallback(
    (step) => onChange((index + step + total) % total),
    [index, total, onChange],
  );

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && total > 1) go(1);
      if (e.key === 'ArrowLeft' && total > 1) go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [open, onClose, go, total]);

  if (!open) return null;
  const image = images[index];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={image.alt} onClick={onClose}>
      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img src={image.src} alt={image.alt} />
        <figcaption>
          {image.alt}
          {total > 1 && <span> · {index + 1} / {total}</span>}
        </figcaption>
      </figure>
      <button ref={closeRef} type="button" className="lightbox__btn lightbox__close" onClick={onClose} aria-label="Cerrar imagen">
        <X size={22} />
      </button>
      {total > 1 && (
        <>
          <button type="button" className="lightbox__btn lightbox__prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Imagen anterior">
            <ChevronLeft size={26} />
          </button>
          <button type="button" className="lightbox__btn lightbox__next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Imagen siguiente">
            <ChevronRight size={26} />
          </button>
        </>
      )}
    </div>
  );
}
