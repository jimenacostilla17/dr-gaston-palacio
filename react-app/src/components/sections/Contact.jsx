import { ArrowUpRight, BookUser, CalendarCheck, Clock, MapPinned, Phone } from 'lucide-react';
import { contact } from '../../data/site';
import BookingButton from '../ui/BookingButton';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import WhatsAppIcon from '../ui/WhatsAppIcon';

export default function Contact() {
  return (
    <Section
      id="contacto"
      tinted
      eyebrow="Contacto"
      title="Contacto"
      text="Comunicate directamente para realizar consultas o solicitar información."
    >
      <div className="contact-grid">
        <div className="contact-col">
          <Reveal as="article" className="card contact-card">
            <span className="icon-badge" aria-hidden="true"><BookUser size={22} /></span>
            <h3>Contacto Directo</h3>
            <p>Comunicate por llamada o WhatsApp para realizar consultas o solicitar información.</p>
            <div className="contact-actions">
              <a className="contact-action" href={contact.phoneHref}>
                <span className="contact-action__icon"><Phone size={20} aria-hidden="true" /></span>
                <span><strong>Llamar</strong><small>{contact.phoneDisplay}</small></span>
              </a>
              <a className="contact-action" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
                <span className="contact-action__icon"><WhatsAppIcon size={20} /></span>
                <span><strong>WhatsApp</strong><small>Enviar mensaje</small></span>
              </a>
            </div>
          </Reveal>

          <Reveal as="article" className="card contact-card" delay={100}>
            <span className="icon-badge" aria-hidden="true"><Clock size={22} /></span>
            <h3>Horarios de Atención</h3>
            <p>
              {contact.schedule.days}<br />
              <strong>{contact.schedule.hours}</strong>
            </p>
          </Reveal>
        </div>

        <div className="contact-col">
          {/* TURNOS: dirige al sistema central del Centro Médico Palacio */}
          <Reveal as="article" className="appointment-card" id="turnos" aria-labelledby="turnos-title">
            <span className="appointment-card__icon" aria-hidden="true"><CalendarCheck size={24} /></span>
            <h3 id="turnos-title">¿Necesitás un turno?</h3>
            <p>Para solicitar un turno, ingresá directamente a la sección de turnos del Centro Médico.</p>
            <BookingButton variant="light" size="lg">Solicitar turno</BookingButton>
          </Reveal>

          <Reveal delay={100}>
            <a
              className="card location-card"
              href={contact.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver ubicación en Google Maps: ${contact.address.street}, ${contact.address.city}`}
            >
              <span className="icon-badge" aria-hidden="true"><MapPinned size={22} /></span>
              <span className="location-card__body">
                <small className="eyebrow">Ubicación</small>
                <strong>{contact.address.street}</strong>
                <span>{contact.address.city} · {contact.address.zip}</span>
              </span>
              <span className="location-card__cta">
                Ver mapa <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
