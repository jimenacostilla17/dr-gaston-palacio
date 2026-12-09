import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import logo from '../../recursos/imagenes/logo.webp';
import { contact, doctor, navLinks } from '../../datos/sitio';
import { useSeccionActiva } from '../../hooks/useSeccionActiva';
import BotonTurno from '../comunes/BotonTurno';

// Ids de las secciones del menú (se usan para saber cuál está activa).
const idsSecciones = navLinks.map((enlace) => enlace.id);

// Ancho desde el que se muestra el menú de escritorio (coincide con encabezado.css).
const ANCHO_ESCRITORIO = 1180;

/**
 * Encabezado fijo con logo, menú de navegación y botones de llamar y turno.
 * En pantallas chicas el menú se abre con el botón "hamburguesa".
 */
export default function Encabezado() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [conScroll, setConScroll] = useState(false);
  const seccionActiva = useSeccionActiva(idsSecciones);

  // Cuando se baja un poco la página, el encabezado cambia de estilo (sombra).
  useEffect(() => {
    function alHacerScroll() {
      setConScroll(window.scrollY > 12);
    }
    alHacerScroll();
    window.addEventListener('scroll', alHacerScroll, { passive: true });
    return () => window.removeEventListener('scroll', alHacerScroll);
  }, []);

  // Mientras el menú móvil está abierto: se cierra con Escape o al agrandar la pantalla.
  useEffect(() => {
    if (!menuAbierto) return;

    function alCambiarTamano() {
      if (window.innerWidth >= ANCHO_ESCRITORIO) setMenuAbierto(false);
    }
    function alPresionarTecla(e) {
      if (e.key === 'Escape') setMenuAbierto(false);
    }

    window.addEventListener('resize', alCambiarTamano);
    document.addEventListener('keydown', alPresionarTecla);
    document.body.classList.add('menu-open'); // bloquea el scroll del fondo

    return () => {
      window.removeEventListener('resize', alCambiarTamano);
      document.removeEventListener('keydown', alPresionarTecla);
      document.body.classList.remove('menu-open');
    };
  }, [menuAbierto]);

  function cerrarMenu() {
    setMenuAbierto(false);
  }

  let clasesEncabezado = 'header';
  if (conScroll) clasesEncabezado += ' header--scrolled';
  if (menuAbierto) clasesEncabezado += ' header--open';

  return (
    <header className={clasesEncabezado}>
      <div className="header__inner container">
        <a href="#inicio" className="brand" onClick={cerrarMenu} aria-label={`${doctor.name}, ir al inicio`}>
          <img src={logo} alt="" className="brand__logo" width="44" height="40" />
          <span className="brand__text">
            <strong>{doctor.name}</strong>
            <small>{doctor.specialtyShort}</small>
          </span>
        </a>

        <nav id="main-nav" className="nav" aria-label="Navegación principal">
          <ul>
            {navLinks.map((enlace) => {
              const esActivo = seccionActiva === enlace.id;
              return (
                <li key={enlace.id}>
                  <a
                    href={`#${enlace.id}`}
                    className={esActivo ? 'is-active' : undefined}
                    aria-current={esActivo ? 'location' : undefined}
                    onClick={cerrarMenu}
                  >
                    {enlace.label}
                  </a>
                </li>
              );
            })}
          </ul>
          {/* Botones que solo se ven dentro del menú móvil */}
          <div className="nav__mobile-actions">
            <a className="btn btn--outline" href={contact.phoneHref} onClick={cerrarMenu}>
              <Phone size={18} aria-hidden="true" />
              <span>Llamar {contact.phoneDisplay}</span>
            </a>
            <BotonTurno>Agendar turno</BotonTurno>
          </div>
        </nav>

        <div className="header__actions">
          <a className="btn btn--outline btn--call" href={contact.phoneHref}>
            <Phone size={17} aria-hidden="true" />
            <span>Llamar</span>
          </a>
          <BotonTurno className="header__booking">Agendar turno</BotonTurno>
          {/* Botón hamburguesa: alterna entre abrir y cerrar el menú */}
          <button
            type="button"
            className="menu-toggle"
            aria-controls="main-nav"
            aria-expanded={menuAbierto}
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuAbierto(!menuAbierto)}
          >
            {menuAbierto ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {/* Fondo oscuro detrás del menú móvil: al tocarlo se cierra el menú */}
      <div className="nav-backdrop" onClick={cerrarMenu} aria-hidden="true" />
    </header>
  );
}
