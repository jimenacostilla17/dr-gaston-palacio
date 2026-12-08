import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import logo from '../../assets/img/logo.webp';
import { contact, doctor, navLinks } from '../../data/site';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import BookingButton from '../ui/BookingButton';

const sectionIds = navLinks.map((l) => l.id);
const DESKTOP_BREAKPOINT = 1180; // debe coincidir con header.css

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cerrar el menú al volver a pantalla grande o con Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onResize = () => window.innerWidth >= DESKTOP_BREAKPOINT && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('resize', onResize);
    document.addEventListener('keydown', onKey);
    document.body.classList.add('menu-open');
    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('menu-open');
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''} ${open ? 'header--open' : ''}`}>
      <div className="header__inner container">
        <a href="#inicio" className="brand" onClick={close} aria-label={`${doctor.name}, ir al inicio`}>
          <img src={logo} alt="" className="brand__logo" width="44" height="40" />
          <span className="brand__text">
            <strong>{doctor.name}</strong>
            <small>{doctor.specialtyShort}</small>
          </span>
        </a>

        <nav id="main-nav" className="nav" aria-label="Navegación principal">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={active === link.id ? 'is-active' : undefined}
                  aria-current={active === link.id ? 'location' : undefined}
                  onClick={close}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav__mobile-actions">
            <a className="btn btn--outline" href={contact.phoneHref} onClick={close}>
              <Phone size={18} aria-hidden="true" />
              <span>Llamar {contact.phoneDisplay}</span>
            </a>
            <BookingButton>Agendar turno</BookingButton>
          </div>
        </nav>

        <div className="header__actions">
          <a className="btn btn--outline btn--call" href={contact.phoneHref}>
            <Phone size={17} aria-hidden="true" />
            <span>Llamar</span>
          </a>
          <BookingButton className="header__booking">Agendar turno</BookingButton>
          <button
            type="button"
            className="menu-toggle"
            aria-controls="main-nav"
            aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <div className="nav-backdrop" onClick={close} aria-hidden="true" />
    </header>
  );
}
