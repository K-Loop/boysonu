import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

const SESSION_KEY = 'creativeboysonu_admin_session';
const DEV_HASH_KEY = 'creativeboysonu_admin_dev_hash';

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function AuthProvider({ children }) {
  const envPasscode = import.meta.env.VITE_ADMIN_PASSCODE || '';
  const isEnvConfigured = Boolean(envPasscode);

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return window.sessionStorage.getItem(SESSION_KEY) === 'authenticated';
  });

  const [hasDevPasscode, setHasDevPasscode] = useState(() => {
    return Boolean(window.localStorage.getItem(DEV_HASH_KEY));
  });

  const setupDevPasscode = useCallback(async (passcode) => {
    if (!passcode || passcode.length < 4) {
      throw new Error('Passcode must be at least 4 characters.');
    }
    const hashed = await sha256(passcode);
    window.localStorage.setItem(DEV_HASH_KEY, hashed);
    window.sessionStorage.setItem(SESSION_KEY, 'authenticated');
    setHasDevPasscode(true);
    setIsAuthenticated(true);
  }, []);

  const login = useCallback(
    async (passcode) => {
      if (isEnvConfigured) {
        if (passcode === envPasscode) {
          window.sessionStorage.setItem(SESSION_KEY, 'authenticated');
          setIsAuthenticated(true);
          return true;
        }
        return false;
      }

      const storedHash = window.localStorage.getItem(DEV_HASH_KEY);
      if (!storedHash) return false;
      const attemptHash = await sha256(passcode);
      if (attemptHash === storedHash) {
        window.sessionStorage.setItem(SESSION_KEY, 'authenticated');
        setIsAuthenticated(true);
        return true;
      }
      return false;
    },
    [envPasscode, isEnvConfigured]
  );

  const logout = useCallback(() => {
    window.sessionStorage.removeItem(SESSION_KEY);
    setIsAuthenticated(false);
  }, []);

  const resetDevPasscode = useCallback(() => {
    window.localStorage.removeItem(DEV_HASH_KEY);
    window.sessionStorage.removeItem(SESSION_KEY);
    setHasDevPasscode(false);
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isEnvConfigured,
        hasDevPasscode,
        setupDevPasscode,
        login,
        logout,
        resetDevPasscode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
