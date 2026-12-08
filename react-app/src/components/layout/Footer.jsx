import { Clock, MapPin, Phone } from 'lucide-react';
import logo from '../../assets/img/logo.webp';
import { contact, doctor } from '../../data/site';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import BookingButton from '../ui/BookingButton';

const footerLinks = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#formacion', label: 'Formación y trayectoria' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#galeria', label: 'Consultorio' },
  { href: '#contacto', label: 'Contacto' },
  { href: '#turnos', label: 'Turnos' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#inicio" aria-label="Ir al inicio">
            <img src={logo} alt={`Logo ${doctor.shortName}`} width="88" height="79" loading="lazy" />
          </a>
          <p>
            <strong>{doctor.name}</strong>
            <span>{doctor.specialty}</span>
          </p>
          <BookingButton variant="light" size="sm">Solicitar turno</BookingButton>
        </div>

        <div>
          <h3>Información</h3>
          <ul className="footer__links">
            {footerLinks.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Contacto</h3>
          <ul className="footer__info">
            <li>
              <MapPin size={18} aria-hidden="true" />
              <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer">
                {contact.address.street}<br />{contact.address.city}<br />{contact.address.zip}
              </a>
            </li>
            <li>
              <Phone size={18} aria-hidden="true" />
              <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
            </li>
            <li>
              <WhatsAppIcon size={18} />
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">{contact.whatsappDisplay}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3>Horarios</h3>
          <ul className="footer__info">
            <li>
              <Clock size={18} aria-hidden="true" />
              <span>Lunes, martes,<br />jueves y viernes</span>
            </li>
          </ul>
          <p className="footer__hours">{contact.schedule.hours}</p>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {year} {doctor.name}. Todos los derechos reservados.</span>
        <span>{doctor.specialtyShort}</span>
      </div>
    </footer>
  );
}
