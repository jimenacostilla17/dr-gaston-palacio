import { useEffect, useState } from 'react';
import { prefiereMenosMovimiento } from '../utilidades/movimiento';

/**
 * Hook que anima un número desde 0 hasta `objetivo`.
 * La animación empieza cuando `iniciar` pasa a true y dura `duracion` milisegundos.
 */
export function useContador(objetivo, iniciar, duracion = 2000) {
  const [valor, setValor] = useState(0);

  useEffect(() => {
    if (!iniciar) return;

    // Sin animación: se muestra el número final directamente.
    if (prefiereMenosMovimiento()) {
      setValor(objetivo);
      return;
    }

    let cuadro;
    const inicio = performance.now();

    // Se ejecuta en cada cuadro de animación del navegador.
    function avanzar(ahora) {
      const progreso = Math.min((ahora - inicio) / duracion, 1); // de 0 a 1
      const suavizado = 1 - (1 - progreso) ** 3; // arranca rápido y frena al final
      setValor(progreso < 1 ? Math.floor(suavizado * objetivo) : objetivo);
      if (progreso < 1) cuadro = requestAnimationFrame(avanzar);
    }

    cuadro = requestAnimationFrame(avanzar);
    return () => cancelAnimationFrame(cuadro);
  }, [objetivo, iniciar, duracion]);

  return valor;
}
