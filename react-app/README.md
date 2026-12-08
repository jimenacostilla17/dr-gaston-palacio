# Dr. Gastón Antonio Palacio — Sitio personal (React + Vite)

Único proyecto del sitio. La versión antigua en HTML/CSS/JS fue retirada; su contenido,
fotos y enlaces están incorporados acá (quedan en el historial de git si hiciera falta consultarlos).

## Comandos

```bash
npm install        # primera vez
npm run dev        # desarrollo en http://localhost:5173
npm test           # pruebas automáticas (Vitest + Testing Library)
npm run build      # genera la versión final en dist/
npm run preview    # sirve dist/ en http://localhost:4173 para revisarla
```

## Estructura

```
index.html            HTML base: título, descripción, metadatos para redes, favicon
src/
  main.jsx            Punto de entrada
  App.jsx             Orden de las secciones de la página
  data/site.js        Identidad, contacto, horarios, menú y BOOKING_URL (turnos)
  data/content.js     Textos de secciones, formación, certificaciones, servicios, opiniones
  assets/img/         Fotos optimizadas en WebP
  hooks/              useInView (animaciones), useScrollSpy (menú activo), useCountUp (contadores)
  utils/motion.js     Detecta "reducir movimiento" del sistema
  components/layout/  Header (menú fijo + hamburguesa), Footer
  components/sections Hero, About, Training, Services, Testimonials, Office, Contact
  components/ui/      Section (sección + encabezado), SectionHeading, Reveal, BookingButton,
                      Lightbox, Thumb (miniatura ampliable), WhatsAppIcon
  styles/             tokens.css (colores/tipografía) + un CSS por sección
  test/               Pruebas de la página completa
public/               favicon, apple-touch-icon, imagen para redes, robots.txt
```

## Turnos

Todos los botones usan `BookingButton`, que apunta a `BOOKING_URL` en `src/data/site.js`:
`https://cpalacio.jizen.com.ar/online/1?mid=2` (muestra a "Palacio, Gastón Antonio"
preseleccionado). Si cambia, se modifica en un solo lugar.

## Publicar en un dominio propio

1. `npm run build`
2. Subir **el contenido** de `dist/` a la raíz pública del hosting (`public_html/`, `www/`, etc.).
   - Netlify / Vercel / Cloudflare Pages: comando `npm run build`, carpeta de salida `dist`, directorio base `react-app`.
3. Es una sola página (sin rutas), no requiere reglas de redirección.
4. Si se publica en una subcarpeta (ej. `dominio.com/gaston/`), cambiar `base` en `vite.config.js`.
5. Con el dominio definitivo: agregar `<link rel="canonical">` y `og:url` en `index.html`.
