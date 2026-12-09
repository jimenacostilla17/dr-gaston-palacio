// Componente principal: define el orden de las partes de la página.
import Encabezado from './componentes/estructura/Encabezado';
import PieDePagina from './componentes/estructura/PieDePagina';
import Portada from './componentes/secciones/Portada';
import SobreMi from './componentes/secciones/SobreMi';
import Formacion from './componentes/secciones/Formacion';
import Servicios from './componentes/secciones/Servicios';
import Opiniones from './componentes/secciones/Opiniones';
import Consultorio from './componentes/secciones/Consultorio';
import Contacto from './componentes/secciones/Contacto';

export default function App() {
  return (
    <>
      {/* Enlace de accesibilidad: permite saltar el menú usando el teclado */}
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Encabezado />
      <main id="contenido">
        {/* Cada sección tiene un id; el menú navega hacia ellos con enlaces "#id" */}
        <div id="inicio">
          <Portada />
        </div>
        <SobreMi />
        <Formacion />
        <Servicios />
        <Opiniones />
        <Consultorio />
        <Contacto />
      </main>
      <PieDePagina />
    </>
  );
}
