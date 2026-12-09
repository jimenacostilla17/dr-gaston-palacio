import { useEffect, useRef, useState } from 'react';

/**
 * Hook que indica si un elemento ya apareció en pantalla.
 * Devuelve [ref, estaVisible]: la ref se coloca en el elemento a observar.
 * Se activa una sola vez (cuando aparece, queda visible para siempre).
 */
export function useEnPantalla({ threshold = 0.15, rootMargin = '0px 0px -50px 0px' } = {}) {
  const ref = useRef(null);
  const [estaVisible, setEstaVisible] = useState(false);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;

    // Si el navegador no soporta IntersectionObserver, se muestra directamente.
    if (typeof IntersectionObserver === 'undefined') {
      setEstaVisible(true);
      return;
    }

    // IntersectionObserver avisa cuando el elemento entra en la pantalla.
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setEstaVisible(true);
          observador.disconnect(); // ya no hace falta seguir observando
        }
      },
      { threshold, rootMargin },
    );
    observador.observe(elemento);

    // Al desmontar el componente se deja de observar.
    return () => observador.disconnect();
  }, [threshold, rootMargin]);

  return [ref, estaVisible];
}
