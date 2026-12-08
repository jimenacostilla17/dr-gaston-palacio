import SectionHeading from './SectionHeading';

/** Sección de la página con su encabezado. El título recibe el id `${id}-title`. */
export default function Section({ id, tinted = false, eyebrow, title, text, children }) {
  const titleId = `${id}-title`;
  return (
    <section className={tinted ? 'section section--tinted' : 'section'} id={id} aria-labelledby={titleId}>
      <div className="container">
        <SectionHeading id={titleId} eyebrow={eyebrow} title={title} text={text} />
        {children}
      </div>
    </section>
  );
}
