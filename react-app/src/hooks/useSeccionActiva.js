import { useEffect, useState } from 'react';

/**
 * Hook que devuelve el id de la sección que se está viendo.
 * El encabezado lo usa para resaltar el enlace activo del menú.
 * @param ids lista de ids de las secciones, en el orden de la página
 * @param margen distancia (px) desde el borde superior para considerar una sección como activa
 */
export function useSeccionActiva(ids, margen = 140) {
  const [seccionActiva, setSeccionActiva] = useState(ids[0]);

  useEffect(() => {
    function actualizar() {
      // La sección activa es la última cuyo borde superior ya pasó el margen.
      let actual = ids[0];
      for (const id of ids) {
        const seccion = document.getElementById(id);
        if (seccion && seccion.getBoundingClientRect().top - margen <= 0) actual = id;
      }

      // Al llegar al final de la página se activa la última sección.
      const llegoAlFinal =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (llegoAlFinal) actual = ids[ids.length - 1];

      setSeccionActiva(actual);
    }

    actualizar();
    window.addEventListener('scroll', actualizar, { passive: true });
    window.addEventListener('resize', actualizar);
    return () => {
      window.removeEventListener('scroll', actualizar);
      window.removeEventListener('resize', actualizar);
    };
  }, [ids, margen]);

  return seccionActiva;
}
