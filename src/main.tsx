import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Tier 1 Google Maps Platform quota & domain-auth listener
let lastMapsDomainErrorAt = 0;

const origConsoleError = console.error;
console.error = (...args: unknown[]) => {
  origConsoleError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (
    msg.includes('RefererNotAllowedMapError') ||
    msg.includes('ApiNotActivatedMapError') ||
    msg.includes('InvalidKeyMapError')
  ) {
    lastMapsDomainErrorAt = Date.now();
    window.dispatchEvent(new CustomEvent('gmp-domain-auth-error'));
  } else if (
    msg.includes('OverQuotaMapError') ||
    msg.includes('QuotaExceededError')
  ) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  if (Date.now() - lastMapsDomainErrorAt < 2500) {
    window.dispatchEvent(new CustomEvent('gmp-domain-auth-error'));
    return;
  }
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

createRoot(document.getElementById('root')!).render(<App />);

