import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { GuideProgressProvider } from './hooks/useGuideProgress';
import { getLocalStorageKey, LOCAL_STORAGE_KEY, parsePersistedState } from './lib/storage';
import './index.css';

function applySavedThemeBeforePaint(): void {
  try {
    const keys: string[] = [];
    const uidPrefix = `${LOCAL_STORAGE_KEY}:uid:`;
    const authHint = window.localStorage.getItem('ff13-2Guide.authHint') === '1';
    if (authHint) {
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith(uidPrefix)) keys.push(key);
      }
    }
    keys.push(getLocalStorageKey(null), LOCAL_STORAGE_KEY);
    if (!authHint) {
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith(uidPrefix)) keys.push(key);
      }
    }
    for (const key of keys) {
      const raw = window.localStorage.getItem(key);
      if (!raw) continue;
      const parsed = parsePersistedState(JSON.parse(raw));
      document.documentElement.classList.toggle('dark', parsed.preferences.theme !== 'light');
      return;
    }
  } catch {
    // Keep default dark theme from index.html if storage is unavailable or malformed
  }
}

applySavedThemeBeforePaint();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GuideProgressProvider>
      <App />
    </GuideProgressProvider>
  </StrictMode>,
);
