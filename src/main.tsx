import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'sonner';
import { App } from './App';
import './styles/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Toaster
      position="bottom-center"
      toastOptions={{
        style: {
          fontFamily: 'var(--font-sans)',
          background: '#05195F',
          color: '#FFFFFF',
          border: '1px solid rgba(255,255,255,0.12)',
        },
      }}
    />
  </StrictMode>,
);
