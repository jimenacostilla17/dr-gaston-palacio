import { Expand } from 'lucide-react';

/** Imagen pequeña con forma de botón: al hacer clic se abre en el visor de imágenes. */
export default function Miniatura({ image, iconSize, onOpen }) {
  return (
    <button type="button" className="thumb" onClick={onOpen} aria-label={`Ampliar imagen: ${image.alt}`}>
      <img src={image.src} alt={image.alt} loading="lazy" />
      <Expand size={iconSize} className="thumb__icon" aria-hidden="true" />
    </button>
  );
}
