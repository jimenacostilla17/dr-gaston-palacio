import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star, UserRound } from 'lucide-react';
import { metrics, testimonials } from '../../data/content';
import { useCountUp } from '../../hooks/useCountUp';
import { useInView } from '../../hooks/useInView';
import { prefersReducedMotion } from '../../utils/motion';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

const AUTOPLAY_MS = 4500;

function Carousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const total = testimonials.length;

  const go = useCallback((i) => setIndex((i + total) % total), [total]);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, total]);

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <Reveal
      className="carousel"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Opiniones de pacientes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="carousel__viewport"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; setPaused(true); }}
        onTouchEnd={onTouchEnd}
      >
        <div className="carousel__track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {testimonials.map((t, i) => (
            <article
              key={t.author}
              className="testimonial"
              role="group"
              aria-roledescription="opinión"
              aria-label={`${i + 1} de ${total}`}
              aria-hidden={i !== index}
            >
              <Quote className="testimonial__quote" size={44} aria-hidden="true" />
              <div className="testimonial__stars" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }, (_, s) => <Star key={s} size={18} aria-hidden="true" />)}
              </div>
              <p className="testimonial__text">“{t.text}”</p>
              <div className="testimonial__author">
                <span className="icon-badge" aria-hidden="true"><UserRound size={20} /></span>
                <span>
                  <strong>{t.author}</strong>
                  <small>{t.type}</small>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="carousel__controls">
        <button type="button" className="carousel__arrow" onClick={() => go(index - 1)} aria-label="Opinión anterior">
          <ChevronLeft size={20} />
        </button>
        <div className="carousel__dots">
          {testimonials.map((t, i) => (
            <button
              key={t.author}
              type="button"
              className={`carousel__dot ${i === index ? 'is-active' : ''}`}
              onClick={() => go(i)}
              aria-label={`Ver opinión ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>
        <button type="button" className="carousel__arrow" onClick={() => go(index + 1)} aria-label="Opinión siguiente">
          <ChevronRight size={20} />
        </button>
      </div>
    </Reveal>
  );
}

function Metric({ value, suffix, title, text, start, delay }) {
  const current = useCountUp(value, start);
  return (
    <li className="card metric-card" style={{ '--reveal-delay': `${delay}ms` }}>
      <strong className="metric-card__value" aria-label={`${value}${suffix}`}>
        <span aria-hidden="true">{current}{suffix}</span>
      </strong>
      <h3>{title}</h3>
      <p>{text}</p>
    </li>
  );
}

export default function Testimonials() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <Section
      id="testimonios"
      tinted
      eyebrow="Opiniones"
      title="Opiniones de Pacientes"
      text="La confianza de nuestros pacientes es parte fundamental de nuestra atención."
    >
      <Carousel />
      <ul ref={ref} className={`metrics-grid reveal-group ${inView ? 'is-visible' : ''}`}>
        {metrics.map((m, i) => <Metric key={m.title} {...m} start={inView} delay={i * 90} />)}
      </ul>
    </Section>
  );
}
