import { describe, expect, it, vi } from 'vitest';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { BOOKING_URL, contact, navLinks } from '../datos/sitio';
import { certifications, services, testimonials, trajectory } from '../datos/contenido';

const setup = () => {
  const user = userEvent.setup();
  const utils = render(<App />);
  return { user, ...utils };
};

describe('Sitio Dr. Gastón Antonio Palacio', () => {
  it('muestra la identidad del doctor', () => {
    setup();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/auditiva, respiratoria y vocal/i);
    expect(screen.getAllByText('Dr. Gastón Antonio Palacio').length).toBeGreaterThan(0);
  });

  it('todos los botones de turno van al sistema central sin modificar el enlace', () => {
    const { container } = setup();
    const booking = container.querySelectorAll('a[data-booking]');
    expect(booking.length).toBeGreaterThanOrEqual(5);
    booking.forEach((a) => expect(a).toHaveAttribute('href', BOOKING_URL));
    expect(BOOKING_URL).toBe('https://cpalacio.jizen.com.ar/online/1?mid=2');
    // Ningún otro enlace apunta a otro sistema de turnos
    container.querySelectorAll('a[href*="jizen"]').forEach((a) => expect(a).toHaveAttribute('href', BOOKING_URL));
  });

  it('cada enlace interno apunta a una sección existente', () => {
    const { container } = setup();
    const anchors = [...container.querySelectorAll('a[href^="#"]')];
    expect(anchors.length).toBeGreaterThan(10);
    anchors.forEach((a) => {
      const id = a.getAttribute('href').slice(1);
      expect(document.getElementById(id), `#${id}`).not.toBeNull();
    });
    navLinks.forEach(({ id }) => expect(document.getElementById(id)).not.toBeNull());
    expect(document.getElementById('turnos')).not.toBeNull();
  });

  it('ids de sección únicos (sin duplicados como en el original)', () => {
    const { container } = setup();
    const ids = [...container.querySelectorAll('[id]')].map((el) => el.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('teléfono, WhatsApp y mapa conservan sus enlaces', () => {
    const { container } = setup();
    expect(container.querySelectorAll(`a[href="${contact.phoneHref}"]`).length).toBeGreaterThan(0);
    expect(contact.phoneHref).toBe('tel:+543865425356');
    const wa = container.querySelectorAll(`a[href="${contact.whatsappHref}"]`);
    expect(wa.length).toBeGreaterThan(0);
    wa.forEach((a) => expect(a).toHaveAttribute('rel', 'noopener noreferrer'));
    expect([...container.querySelectorAll("a")].filter((a) => a.getAttribute("href") === contact.mapsHref).length).toBeGreaterThan(0);
  });

  it('el menú hamburguesa abre, cierra al elegir un enlace y con Escape', async () => {
    const { user, container } = setup();
    const toggle = screen.getByRole('button', { name: 'Abrir menú' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);
    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveAttribute('aria-expanded', 'true');
    expect(container.querySelector('.header')).toHaveClass('header--open');

    const nav = screen.getByRole('navigation', { name: 'Navegación principal' });
    await user.click(within(nav).getByRole('link', { name: 'Servicios' }));
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute('aria-expanded', 'false');

    await user.click(screen.getByRole('button', { name: 'Abrir menú' }));
    await user.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toBeInTheDocument();
  });

  it('conserva formación, certificaciones, servicios, estudios y cirugías', () => {
    setup();
    trajectory.forEach((t) => expect(screen.getByRole('heading', { name: t.title })).toBeInTheDocument());
    certifications.forEach((c) => expect(screen.getByRole('heading', { name: c.title })).toBeInTheDocument());
    services.forEach((s) => {
      expect(screen.getByRole('heading', { name: s.title })).toBeInTheDocument();
      s.items.forEach((item) => expect(screen.getAllByText(item).length).toBeGreaterThan(0));
    });
  });

  it('el carrusel muestra todas las opiniones y navega con los controles', async () => {
    const { user } = setup();
    testimonials.forEach((t) => expect(screen.getByText(t.author)).toBeInTheDocument());
    const dots = screen.getAllByRole('button', { name: /Ver opinión/ });
    expect(dots).toHaveLength(testimonials.length);
    expect(dots[0]).toHaveAttribute('aria-current', 'true');
    await user.click(screen.getByRole('button', { name: 'Opinión siguiente' }));
    expect(dots[1]).toHaveAttribute('aria-current', 'true');
    await user.click(screen.getByRole('button', { name: 'Opinión anterior' }));
    await user.click(screen.getByRole('button', { name: 'Opinión anterior' }));
    expect(dots[testimonials.length - 1]).toHaveAttribute('aria-current', 'true');
  });

  it('el carrusel avanza solo cada 4,5 segundos', () => {
    vi.useFakeTimers();
    render(<App />);
    const dots = screen.getAllByRole('button', { name: /Ver opinión/ });
    act(() => { vi.advanceTimersByTime(4500); });
    expect(dots[1]).toHaveAttribute('aria-current', 'true');
    vi.useRealTimers();
  });

  it('la galería abre y cierra el visor de imágenes', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Ampliar imagen: Consultorio médico' }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('img')).toHaveAttribute('alt', 'Consultorio médico');
    await user.click(within(dialog).getByRole('button', { name: 'Imagen siguiente' }));
    expect(within(dialog).getByRole('img')).toHaveAttribute('alt', 'Equipamiento del consultorio');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('todas las imágenes tienen texto alternativo y el año del footer es automático', () => {
    const { container } = setup();
    container.querySelectorAll('img').forEach((img) => expect(img).toHaveAttribute('alt'));
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()}`))).toBeInTheDocument();
  });
});
