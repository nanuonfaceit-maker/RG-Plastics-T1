import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { DesignCatalogue } from './dental/DesignCatalogue.tsx';
import './index.css';

// Server integration details remain private. This optional public endpoint only
// tells the browser where to POST a consented appointment request.
window.__MIKAEL_LEAD_CAPTURE_ENDPOINT__ = import.meta.env.VITE_LEAD_CAPTURE_ENDPOINT;

// Register Service Worker for offline PWA
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((reg) => {
        console.log('Tally PWA Service Worker registered:', reg.scope);
      })
      .catch((err) => {
        console.error('Service Worker registration failed:', err);
      });
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      {window.location.pathname === '/design-catalogue' ? <DesignCatalogue /> : <App />}
    </ErrorBoundary>
  </StrictMode>
);
