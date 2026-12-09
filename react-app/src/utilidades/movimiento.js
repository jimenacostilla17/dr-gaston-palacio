/**
 * Devuelve true si la persona activó "reducir movimiento" en su sistema.
 * Se usa para no reproducir animaciones automáticas (carrusel y contadores).
 */
export function prefiereMenosMovimiento() {
  return typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
