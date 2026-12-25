import React from 'react';
import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import {SAVE_STORAGE_KEY} from './game/types';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends React.Component<{children: React.ReactNode}, ErrorBoundaryState> {
  state: ErrorBoundaryState = {hasError: false, message: ''};

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {hasError: true, message: error?.message || 'Unexpected error'};
  }

  componentDidCatch(error: Error): void {
    console.error('Fjordfall runtime error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#16232e] text-[#f2ede4]">
          <h1 className="font-display text-3xl font-bold text-amber-300 mb-2">Fjordfall</h1>
          <p className="text-sm text-stone-300 max-w-sm mb-4">
            The game hit a problem while loading. Reload or clear saved data to recover cleanly.
          </p>
          <p className="text-xs text-red-300/90 max-w-sm mb-6 break-words">{this.state.message}</p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-amber-400 text-stone-950 font-bold text-sm cursor-pointer"
            >
              Reload Game
            </button>
            <button
              type="button"
              onClick={() => {
                try {
                  localStorage.removeItem(SAVE_STORAGE_KEY);
                } catch {
                  // ignore storage errors
                }
                window.location.reload();
              }}
              className="px-4 py-2 rounded-lg border border-white/25 bg-white/10 text-stone-100 font-semibold text-sm cursor-pointer"
            >
              Reset Save
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

try {
  if (import.meta.env.PROD) {
    registerSW({immediate: true});
  } else if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      for (const reg of regs) {
        void reg.unregister();
      }
    }).catch(() => {});
  }
} catch {
  // ignore service worker registration failures on restricted webviews
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>,
);
