import { useEnPantalla } from '../../hooks/useEnPantalla';

/**
 * Envuelve contenido para que aparezca con un fundido suave al hacer scroll.
 * - `as`: etiqueta HTML a usar (por defecto un div; por ejemplo "li" o "article").
 * - `delay`: retraso de la animación en milisegundos.
 * - El resto de las props (id, role, eventos...) se pasan tal cual a la etiqueta.
 */
export default function Aparecer({ as: Etiqueta = 'div', className = '', delay = 0, children, ...props }) {
  const [ref, estaVisible] = useEnPantalla();

  // La clase "is-visible" activa la animación definida en el CSS.
  const clases = `reveal ${estaVisible ? 'is-visible' : ''} ${className}`.trim();
  const estilo = delay ? { '--reveal-delay': `${delay}ms` } : undefined;

  return (
    <Etiqueta ref={ref} className={clases} style={estilo} {...props}>
      {children}
    </Etiqueta>
  );
}
