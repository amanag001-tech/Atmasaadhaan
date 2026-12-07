import { Component, ErrorInfo, ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { BlogPost } from './types';

class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  state = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      message: error?.message || 'Unexpected application error.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('AtmaSaadhaan ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-surface-container rounded-2xl p-6 border border-outline-variant/30 shadow-lg flex flex-col gap-3 text-center">
            <h1 className="font-serif text-2xl font-semibold text-on-surface">
              Something interrupted this page
            </h1>
            <p className="text-sm text-on-surface-variant">
              Please refresh the page to reconnect cleanly with AtmaSaadhaan.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors self-center"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

if (typeof window !== 'undefined') {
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
    // Google invokes this callback for key, billing, API activation, and
    // HTTP-referrer authorization failures. Treat it as an authentication
    // failure so the map component unmounts the failed JS map and switches
    // to its keyless embedded-map fallback instead of leaving Google's
    // development-only watermark/error dialog on the page.
    window.dispatchEvent(new CustomEvent('gmp-domain-auth-error'));
  };
}

function readSsrBlogs(): BlogPost[] | undefined {
  if (typeof document === 'undefined') return undefined;
  const el = document.getElementById('atmasaadhaan-ssr-blogs');
  if (!el?.textContent) return undefined;
  try {
    const parsed = JSON.parse(el.textContent);
    return Array.isArray(parsed) && parsed.length > 0
      ? (parsed as BlogPost[])
      : undefined;
  } catch {
    return undefined;
  }
}

const ssrBlogs = readSsrBlogs();
const rootEl = document.getElementById('root')!;
const appTree = (
  <AppErrorBoundary>
    <App initialBlogs={ssrBlogs} />
  </AppErrorBoundary>
);

const existingHtml = rootEl.innerHTML.trim();
if (existingHtml && existingHtml !== '<!--app-html-->') {
  hydrateRoot(rootEl, appTree);
} else {
  createRoot(rootEl).render(appTree);
}


