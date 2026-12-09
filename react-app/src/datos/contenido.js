/**
 * Contenido de las secciones. Textos copiados de la página original.
 * Las imágenes se importan para que Vite las optimice con hash de caché.
 */
import {
  Activity, GraduationCap, HandHeart, HeartPulse, Hospital, Microscope,
  Plane, Sofa, Sparkles, Stethoscope, MapPin, Building2,
} from 'lucide-react';

import unt1 from '../recursos/imagenes/unt1.webp';
import unt2 from '../recursos/imagenes/unt2.webp';
import unt3 from '../recursos/imagenes/unt3.webp';
import padilla from '../recursos/imagenes/padilla.webp';
import padilla1 from '../recursos/imagenes/padilla1.webp';
import padilla2 from '../recursos/imagenes/padilla2.webp';
import italiano1 from '../recursos/imagenes/italiano1.webp';
import italiano2 from '../recursos/imagenes/italiano2.webp';
import italiano3 from '../recursos/imagenes/italiano3.webp';
import nino1 from '../recursos/imagenes/nino1.webp';
import nino2 from '../recursos/imagenes/nino2.webp';
import nino3 from '../recursos/imagenes/nino3.webp';
import logosc1 from '../recursos/imagenes/logosc1.webp';
import logoc2 from '../recursos/imagenes/logoc2.webp';
import logoc3 from '../recursos/imagenes/logoc3.webp';
import logoc4 from '../recursos/imagenes/logoc4.webp';
import consul from '../recursos/imagenes/consul.webp';
import consul2 from '../recursos/imagenes/consul2.webp';
import consul3 from '../recursos/imagenes/consul3.webp';

export const heroTrust = [
  '+10 años de experiencia',
  'Atención personalizada',
  'Tecnología de vanguardia',
];

export const aboutParagraphs = [
  'Con más de 10 años de experiencia en otorrinolaringología, he dedicado mi carrera a cuidar la salud del oído, la nariz, la garganta y la voz, brindando una atención médica de excelencia con un enfoque cercano y humano.',
  'Mi formación especializada y actualización constante en los avances de la disciplina me permiten ofrecer diagnósticos precisos y tratamientos personalizados para cada paciente.',
  'Creo que la medicina va más allá de aliviar síntomas: implica escuchar, comprender y acompañar a cada persona para encontrar la mejor solución y alcanzar un bienestar integral.',
];

/** Palabras resaltadas en el texto "Sobre mí" (misma lista que el script original). */
export const aboutHighlights = {
  strong: ['10', 'años', 'bienestar', 'integral'],
  light: ['experiencia', 'otorrinolaringología', 'formación', 'especializada'],
  accent: ['excelencia', 'diagnósticos', 'precisos'],
};

export const values = [
  { icon: HeartPulse, title: 'Compromiso', text: 'Una atención responsable y dedicada al bienestar de cada paciente.' },
  { icon: HandHeart, title: 'Cercanía', text: 'Escucha, acompañamiento y atención personalizada.' },
  { icon: Microscope, title: 'Actualización', text: 'Formación continua y actualización en los avances de la especialidad.' },
  { icon: Stethoscope, title: 'Experiencia', text: 'Más de 10 años dedicados al cuidado de la salud otorrinolaringológica.' },
];

export const trajectory = [
  {
    icon: GraduationCap,
    title: 'Universidad Nacional de Tucumán',
    text: 'Formación médica y preparación profesional.',
    images: [
      { src: unt1, alt: 'Universidad Nacional de Tucumán' },
      { src: unt2, alt: 'Formación en la Universidad Nacional de Tucumán' },
      { src: unt3, alt: 'Trayectoria universitaria' },
    ],
  },
  {
    icon: Hospital,
    title: 'Hospital Padilla',
    text: 'Formación y experiencia hospitalaria vinculada a la especialidad.',
    images: [
      { src: padilla, alt: 'Hospital Padilla' },
      { src: padilla1, alt: 'Experiencia en Hospital Padilla' },
      { src: padilla2, alt: 'Trayectoria hospitalaria' },
    ],
  },
  {
    icon: Plane,
    title: 'Hospital Italiano de Buenos Aires',
    text: 'Formación y actualización profesional en una institución de referencia.',
    images: [
      { src: italiano1, alt: 'Hospital Italiano de Buenos Aires' },
      { src: italiano2, alt: 'Formación profesional' },
      { src: italiano3, alt: 'Actualización profesional' },
    ],
  },
  {
    icon: Building2,
    title: 'Hospital de Niños',
    text: 'Experiencia relacionada con la atención otorrinolaringológica.',
    images: [
      { src: nino1, alt: 'Hospital de Niños' },
      { src: nino2, alt: 'Experiencia hospitalaria' },
      { src: nino3, alt: 'Trayectoria profesional' },
    ],
  },
];

export const certifications = [
  {
    logo: logosc1,
    logoAlt: 'Logo de recertificación de la especialidad',
    title: 'Recertificación de la especialidad',
    text: 'Consejo de Certificación y Recertificación de Especialidades Médicas.',
  },
  {
    logo: logoc2,
    logoAlt: 'Logo de la Sociedad Tucumana de Otorrinolaringología',
    title: 'Sociedad Tucumana de Otorrinolaringología',
    text: 'Miembro de la Sociedad Tucumana de Otorrinolaringología.',
  },
  {
    logo: logoc3,
    logoAlt: 'Logo de la Federación Argentina de Sociedades de ORL',
    title: 'Federación Argentina de Sociedades de ORL',
    text: 'Miembro de la Federación Argentina de Sociedades de Otorrinolaringología.',
  },
  {
    logo: logoc4,
    logoAlt: 'Logo del Círculo Médico del Sur',
    title: 'Círculo Médico del Sur',
    text: 'Miembro del Círculo Médico del Sur.',
  },
];

export const services = [
  {
    icon: Stethoscope,
    title: 'Consultas Especializadas',
    text: 'Atención personalizada para evaluar síntomas, realizar diagnósticos y definir el tratamiento adecuado para cada paciente.',
    listTitle: 'Áreas de atención',
    items: ['Oído', 'Nariz', 'Garganta', 'Voz'],
    featured: true,
  },
  {
    icon: Microscope,
    title: 'Estudios Médicos',
    text: 'Evaluación especializada de garganta, nariz y oído para lograr diagnósticos precisos.',
    listTitle: 'Estudios disponibles',
    items: ['Rinofibrolaringoscopia', 'Fibroscopia', 'Rinoscopia', 'Otomicroscopia', 'Laringoscopia'],
  },
  {
    icon: Activity,
    title: 'Cirugías',
    text: 'Procedimientos de otorrinolaringología para garganta, nariz y oído, con evaluación personalizada.',
    listTitle: 'Otorrinolaringología',
    subtitle: 'Garganta, nariz y oído',
    items: [
      'Amigdalectomía',
      'Adenoidectomía',
      'Cirugía funcional de nariz',
      'Cirugía estética de nariz',
      'Cirugías de oído',
      'Sinusotomías endoscópicas',
    ],
  },
];

/**
 * PENDIENTE DE CONFIRMAR: testimonios e indicadores copiados sin cambios
 * del sitio original. Verificar con el doctor que correspondan a opiniones
 * y datos reales antes de publicar.
 */
export const testimonials = [
  { text: 'Excelente atención, muy profesional y siempre dispuesto a explicar cada detalle.', author: 'María González', type: 'Consulta médica' },
  { text: 'Una atención muy cálida y profesional. Me sentí acompañado durante todo el proceso.', author: 'Carlos Rodríguez', type: 'Cirugía' },
  { text: 'Muy recomendable. La atención fue excelente y me brindó mucha tranquilidad.', author: 'Ana Martínez', type: 'Estudio médico' },
  { text: 'El doctor es muy atento y se toma el tiempo necesario para explicar todo.', author: 'Juan Pérez', type: 'Consulta médica' },
  { text: 'Profesionalismo y humanidad en cada consulta. Excelente experiencia.', author: 'Laura Sánchez', type: 'Tratamiento' },
];

export const metrics = [
  { value: 98, suffix: '%', title: 'Satisfacción', text: 'Pacientes satisfechos con la atención recibida.' },
  { value: 500, suffix: '+', title: 'Opiniones 5★', text: 'Valoraciones positivas de nuestros pacientes.' },
  { value: 95, suffix: '%', title: 'Recomendación', text: 'Pacientes que recomiendan la atención.' },
  { value: 10, suffix: '+', title: 'Años de Experiencia', text: 'Dedicados al cuidado de la salud otorrinolaringológica.' },
];

export const officeFeatures = [
  { icon: MapPin, title: 'Ubicación Central', text: 'Fácil acceso y estacionamiento.' },
  { icon: Sparkles, title: 'Ambiente Limpio', text: 'Protocolos de higiene estrictos.' },
  { icon: Microscope, title: 'Tecnología Avanzada', text: 'Equipos de última generación.' },
  { icon: Sofa, title: 'Comodidad', text: 'Espacios diseñados para tu bienestar.' },
];

export const officeGallery = [
  { src: consul, alt: 'Consultorio médico' },
  { src: consul2, alt: 'Equipamiento del consultorio' },
  { src: consul3, alt: 'Instalaciones del consultorio' },
];
