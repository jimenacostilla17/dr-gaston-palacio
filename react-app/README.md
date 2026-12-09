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
index.html                 HTML base: título, descripción, metadatos para redes, favicon
src/
  main.jsx                 Punto de entrada: monta <App /> en la página
  App.jsx                  Orden de las secciones de la página
  datos/sitio.js           Identidad, contacto, horarios, menú y BOOKING_URL (turnos)
  datos/contenido.js       Textos de secciones, formación, certificaciones, servicios, opiniones
  recursos/imagenes/       Fotos optimizadas en WebP
  hooks/                   useEnPantalla (animaciones al hacer scroll),
                           useSeccionActiva (enlace activo del menú), useContador (números animados)
  utilidades/movimiento.js Detecta la opción "reducir movimiento" del sistema
  componentes/estructura/  Encabezado (menú fijo + hamburguesa), PieDePagina
  componentes/secciones/   Portada, SobreMi, Formacion, Servicios, Opiniones, Consultorio, Contacto
  componentes/comunes/     Seccion, TituloSeccion, Aparecer (animación), BotonTurno,
                           VisorImagenes, Miniatura, IconoWhatsApp
  estilos/                 variables.css (colores/tipografía) + un CSS por sección
  pruebas/                 Pruebas automáticas de la página completa
public/                    favicon, apple-touch-icon, imagen para redes, robots.txt
```

## Turnos

Todos los botones usan `BotonTurno`, que apunta a `BOOKING_URL` en `src/datos/sitio.js`:
`https://cpalacio.jizen.com.ar/online/1?mid=2` (muestra a "Palacio, Gastón Antonio"
preseleccionado). Si cambia, se modifica en un solo lugar.

## Publicar en un dominio propio

1. `npm run build`
2. Subir **el contenido** de `dist/` a la raíz pública del hosting (`public_html/`, `www/`, etc.).
   - Netlify / Vercel / Cloudflare Pages: comando `npm run build`, carpeta de salida `dist`, directorio base `react-app`.
3. Es una sola página (sin rutas), no requiere reglas de redirección.
4. Si se publica en una subcarpeta (ej. `dominio.com/gaston/`), cambiar `base` en `vite.config.js`.
5. Con el dominio definitivo: agregar `<link rel="canonical">` y `og:url` en `index.html`.
