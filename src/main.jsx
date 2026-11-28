import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './screens.css';
import './station.css';

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // O site continua disponível se o navegador não permitir instalação.
    });
  });
}
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
