import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Training from './components/sections/Training';
import Services from './components/sections/Services';
import Testimonials from './components/sections/Testimonials';
import Office from './components/sections/Office';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <div id="inicio">
          <Hero />
        </div>
        <About />
        <Training />
        <Services />
        <Testimonials />
        <Office />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
