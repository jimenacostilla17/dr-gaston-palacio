import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star, UserRound } from 'lucide-react';
import { metrics, testimonials } from '../../datos/contenido';
import { useContador } from '../../hooks/useContador';
import { useEnPantalla } from '../../hooks/useEnPantalla';
import { prefiereMenosMovimiento } from '../../utilidades/movimiento';
import Aparecer from '../comunes/Aparecer';
import Seccion from '../comunes/Seccion';

// Cada cuántos milisegundos el carrusel pasa solo a la siguiente opinión.
const TIEMPO_AUTOMATICO = 4500;

/**
 * Carrusel de opiniones de pacientes.
 * - Avanza solo cada 4,5 s (se pausa con el mouse encima o con el foco).
 * - Se puede navegar con flechas, puntos o deslizando en el celular.
 */
function Carrusel() {
  const [actual, setActual] = useState(0); // posición de la opinión visible
  const [pausado, setPausado] = useState(false);
  const inicioToque = useRef(null); // posición X donde empezó el deslizamiento
  const total = testimonials.length;

  // Muestra la opinión en la posición indicada. El % permite dar la vuelta (de la última a la primera).
  function irA(posicion) {
    setActual((posicion + total) % total);
  }

  // Avance automático: un temporizador que se reinicia al pausar o reanudar.
  useEffect(() => {
    if (pausado || prefiereMenosMovimiento()) return;
    const temporizador = setInterval(() => {
      setActual((anterior) => (anterior + 1) % total);
    }, TIEMPO_AUTOMATICO);
    return () => clearInterval(temporizador);
  }, [pausado, total]);

  function alEmpezarToque(e) {
    inicioToque.current = e.touches[0].clientX;
    setPausado(true);
  }

  // Si el dedo se movió más de 40px, pasa a la siguiente o a la anterior.
  function alTerminarToque(e) {
    if (inicioToque.current === null) return;
    const distancia = e.changedTouches[0].clientX - inicioToque.current;
    if (Math.abs(distancia) > 40) irA(distancia < 0 ? actual + 1 : actual - 1);
    inicioToque.current = null;
  }

  return (
    <Aparecer
      className="carousel"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Opiniones de pacientes"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      <div className="carousel__viewport" onTouchStart={alEmpezarToque} onTouchEnd={alTerminarToque}>
        {/* La pista se desplaza un 100% por cada opinión */}
        <div className="carousel__track" style={{ transform: `translateX(-${actual * 100}%)` }}>
          {testimonials.map((opinion, i) => (
            <article
              key={opinion.author}
              className="testimonial"
              role="group"
              aria-roledescription="opinión"
              aria-label={`${i + 1} de ${total}`}
              aria-hidden={i !== actual}
            >
              <Quote className="testimonial__quote" size={44} aria-hidden="true" />
              <div className="testimonial__stars" aria-label="5 de 5 estrellas">
                {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={18} aria-hidden="true" />)}
              </div>
              <p className="testimonial__text">“{opinion.text}”</p>
              <div className="testimonial__author">
                <span className="icon-badge" aria-hidden="true"><UserRound size={20} /></span>
                <span>
                  <strong>{opinion.author}</strong>
                  <small>{opinion.type}</small>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="carousel__controls">
        <button type="button" className="carousel__arrow" onClick={() => irA(actual - 1)} aria-label="Opinión anterior">
          <ChevronLeft size={20} />
        </button>
        <div className="carousel__dots">
          {testimonials.map((opinion, i) => (
            <button
              key={opinion.author}
              type="button"
              className={`carousel__dot ${i === actual ? 'is-active' : ''}`}
              onClick={() => irA(i)}
              aria-label={`Ver opinión ${i + 1}`}
              aria-current={i === actual}
            />
          ))}
        </div>
        <button type="button" className="carousel__arrow" onClick={() => irA(actual + 1)} aria-label="Opinión siguiente">
          <ChevronRight size={20} />
        </button>
      </div>
    </Aparecer>
  );
}

/** Tarjeta con un número que se anima de 0 al valor final (ej. "+10"). */
function Metrica({ value, suffix, title, text, iniciar, delay }) {
  const numero = useContador(value, iniciar);
  return (
    <li className="card metric-card" style={{ '--reveal-delay': `${delay}ms` }}>
      {/* El lector de pantalla lee el valor final; el número animado es solo visual */}
      <strong className="metric-card__value" aria-label={`${value}${suffix}`}>
        <span aria-hidden="true">{numero}{suffix}</span>
      </strong>
      <h3>{title}</h3>
      <p>{text}</p>
    </li>
  );
}

/** Sección "Opiniones": carrusel de testimonios y métricas animadas. */
export default function Opiniones() {
  // Los contadores empiezan cuando la lista de métricas aparece en pantalla.
  const [ref, estaVisible] = useEnPantalla({ threshold: 0.3 });

  return (
    <Seccion
      id="testimonios"
      tinted
      eyebrow="Opiniones"
      title="Opiniones de Pacientes"
      text="La confianza de nuestros pacientes es parte fundamental de nuestra atención."
    >
      <Carrusel />
      <ul ref={ref} className={`metrics-grid reveal-group ${estaVisible ? 'is-visible' : ''}`}>
        {metrics.map((metrica, i) => (
          <Metrica key={metrica.title} {...metrica} iniciar={estaVisible} delay={i * 90} />
        ))}
      </ul>
    </Seccion>
  );
}
