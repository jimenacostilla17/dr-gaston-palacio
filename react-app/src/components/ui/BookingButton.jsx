import { CalendarCheck } from 'lucide-react';
import { BOOKING_URL } from '../../data/site';

/**
 * Botón único para solicitar turno: siempre dirige al sistema central
 * de turnos del Centro Médico Palacio (ver BOOKING_URL en data/site.js).
 */
export default function BookingButton({ children = 'Solicitar turno', variant = 'primary', size, className = '' }) {
  const classes = ['btn', `btn--${variant}`, size && `btn--${size}`, className].filter(Boolean).join(' ');
  return (
    <a className={classes} href={BOOKING_URL} data-booking>
      <CalendarCheck size={18} aria-hidden="true" />
      <span>{children}</span>
    </a>
  );
}
