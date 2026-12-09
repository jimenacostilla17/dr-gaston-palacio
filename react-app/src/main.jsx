// Punto de entrada: monta el componente App dentro del <div id="root"> de index.html.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './estilos/index.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
