import TituloSeccion from './TituloSeccion';

/**
 * Estructura común de cada sección de la página: contenedor + título + contenido.
 * - `id`: se usa para la navegación del menú (por ejemplo #servicios).
 * - `tinted`: si es true, la sección tiene fondo celeste.
 * El título recibe el id `${id}-title` para que los lectores de pantalla lo asocien.
 */
export default function Seccion({ id, tinted = false, eyebrow, title, text, children }) {
  const idTitulo = `${id}-title`;
  return (
    <section className={tinted ? 'section section--tinted' : 'section'} id={id} aria-labelledby={idTitulo}>
      <div className="container">
        <TituloSeccion id={idTitulo} eyebrow={eyebrow} title={title} text={text} />
        {children}
      </div>
    </section>
  );
}
