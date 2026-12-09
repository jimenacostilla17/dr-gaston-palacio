import Aparecer from './Aparecer';

/** Encabezado de una sección: etiqueta pequeña (eyebrow), título, texto y línea decorativa. */
export default function TituloSeccion({ eyebrow, title, text, id }) {
  return (
    <Aparecer className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
      <span className="section-heading__line" aria-hidden="true" />
    </Aparecer>
  );
}
