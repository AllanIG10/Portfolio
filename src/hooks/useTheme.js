import { useCallback, useEffect, useState } from 'react';

const SCHEME_KEY = 'color-scheme';
const ACCENT_KEY = 'portfolio-accent';
const CURSOR_KEY = 'portfolio-magic-cursor';

function readStoredScheme() {
  try {
    const val = localStorage.getItem(SCHEME_KEY);
    return val === 'light' || val === 'dark' ? val : 'system';
  } catch {
    return 'system';
  }
}

function readStoredAccent() {
  try {
    return localStorage.getItem(ACCENT_KEY) || 'crimson';
  } catch {
    return 'crimson';
  }
}

function readStoredCursor() {
  try {
    return localStorage.getItem(CURSOR_KEY) !== 'false';
  } catch {
    return true;
  }
}

function syncMetaColorScheme(scheme) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', scheme === 'system' ? 'light dark' : scheme);
  }
}

export function useTheme() {
  const [scheme, setSchemeState] = useState(readStoredScheme);
  const [accent, setAccentState] = useState(readStoredAccent);
  const [magicCursor, setMagicCursorState] = useState(readStoredCursor);
  const [systemPrefersDark, setSystemPrefersDark] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );

  useEffect(() => {
    syncMetaColorScheme(scheme);
  }, [scheme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => setSystemPrefersDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === SCHEME_KEY) setSchemeState(readStoredScheme());
      if (e.key === ACCENT_KEY) setAccentState(readStoredAccent());
      if (e.key === CURSOR_KEY) setMagicCursorState(readStoredCursor());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setScheme = useCallback((nextScheme) => {
    setSchemeState(nextScheme);
    syncMetaColorScheme(nextScheme);
    try {
      if (nextScheme === 'system') {
        localStorage.removeItem(SCHEME_KEY);
      } else {
        localStorage.setItem(SCHEME_KEY, nextScheme);
      }
    } catch {
      // Ignore storage errors when site data is restricted
    }
  }, []);

  const setAccent = useCallback((nextAccent) => {
    setAccentState(nextAccent);
    try {
      localStorage.setItem(ACCENT_KEY, nextAccent);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setMagicCursor = useCallback((enabled) => {
    setMagicCursorState(enabled);
    try {
      localStorage.setItem(CURSOR_KEY, String(enabled));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const effectiveScheme =
    scheme === 'system' ? (systemPrefersDark ? 'dark' : 'light') : scheme;

  return {
    scheme,
    effectiveScheme,
    systemPrefersDark,
    setScheme,
    accent,
    setAccent,
    magicCursor,
    setMagicCursor,
  };
}
