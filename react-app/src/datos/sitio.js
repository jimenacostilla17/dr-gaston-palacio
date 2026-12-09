/**
 * Datos de identidad y contacto del Dr. Gastón Antonio Palacio.
 * Fuente: página original del doctor. Modificar acá actualiza todo el sitio.
 */

export const doctor = {
  name: 'Dr. Gastón Antonio Palacio',
  shortName: 'Dr. Gastón A. Palacio',
  specialty: 'Especialista en Otorrinolaringología',
  specialtyShort: 'Otorrinolaringología',
  yearsExperience: 10,
};

/**
 * Sistema central de turnos del Centro Médico Palacio (desarrollado por Javier).
 * Enlace tomado tal cual del sitio original. Verificado el 08/12/2026:
 * responde 200 y muestra "Turno con Palacio, Gastón Antonio" preseleccionado.
 * No modificar los parámetros sin confirmarlo con el administrador del sistema.
 */
export const BOOKING_URL = 'https://cpalacio.jizen.com.ar/online/1?mid=2';

export const contact = {
  phoneDisplay: '3865 425356',
  phoneHref: 'tel:+543865425356',
  whatsappDisplay: '3865 76-2230',
  whatsappHref: 'https://wa.me/543865762230',
  address: {
    street: '24 de Septiembre 2070',
    city: 'Concepción, Tucumán',
    zip: 'C.P. 4146',
  },
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=24+de+Septiembre+2070,+Concepcion,+Tucuman,+Argentina',
  schedule: {
    days: 'Lunes, martes, jueves y viernes',
    hours: '16:00 a 21:00 hs.',
  },
};

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'formacion', label: 'Formación' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'testimonios', label: 'Opiniones' },
  { id: 'galeria', label: 'Consultorio' },
  { id: 'contacto', label: 'Contacto' },
];
