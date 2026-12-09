import { CalendarCheck } from 'lucide-react';
import { BOOKING_URL } from '../../datos/sitio';

/**
 * Botón para solicitar turno. Todos los botones de turno del sitio usan este
 * componente, así siempre llevan al sistema de turnos del Centro Médico Palacio.
 * - `variant`: estilo del botón ("primary" o "light").
 * - `size`: tamaño opcional ("sm" o "lg").
 */
export default function BotonTurno({ children = 'Solicitar turno', variant = 'primary', size, className = '' }) {
  // Se arma la lista de clases CSS según las props recibidas.
  let clases = `btn btn--${variant}`;
  if (size) clases += ` btn--${size}`;
  if (className) clases += ` ${className}`;

  return (
    <a className={clases} href={BOOKING_URL} data-booking>
      <CalendarCheck size={18} aria-hidden="true" />
      <span>{children}</span>
    </a>
  );
}
