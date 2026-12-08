import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, text, id }) {
  return (
    <Reveal className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
      <span className="section-heading__line" aria-hidden="true" />
    </Reveal>
  );
}
