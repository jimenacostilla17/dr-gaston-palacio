import { Expand } from 'lucide-react';

/** Miniatura que abre la imagen en el Lightbox. */
export default function Thumb({ image, iconSize, onOpen }) {
  return (
    <button type="button" className="thumb" onClick={onOpen} aria-label={`Ampliar imagen: ${image.alt}`}>
      <img src={image.src} alt={image.alt} loading="lazy" />
      <Expand size={iconSize} className="thumb__icon" aria-hidden="true" />
    </button>
  );
}
