import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import sessionApi from '../api/sessionApi';

const SessionContext = createContext(null);

const STORAGE_KEY = 'fc_sessionId';

export const SessionProvider = ({ children }) => {
  const [sessionId, setSessionId] = useState(null);
  const [selectedDestinationId, setSelectedDestinationId] = useState(null);
  const [isReady, setIsReady] = useState(false);

  const createNewSession = useCallback(async () => {
    const { sessionId: newId } = await sessionApi.createSession();
    localStorage.setItem(STORAGE_KEY, newId);
    setSessionId(newId);
    setSelectedDestinationId(null);
    return newId;
  }, []);

  useEffect(() => {
    const init = async () => {
      const existing = localStorage.getItem(STORAGE_KEY);
      if (existing) {
        setSessionId(existing);
      } else {
        await createNewSession();
      }
      setIsReady(true);
    };
    init();
  }, [createNewSession]);

  const endSession = useCallback(async () => {
    if (sessionId) {
      try {
        await sessionApi.endSession(sessionId);
      } catch {
        // session may already be gone server-side (idle sweep) — fine, we're creating a new one anyway.
      }
    }
    await createNewSession();
  }, [sessionId, createNewSession]);

  // Called by API wrappers when the server 404s on a stale sessionId (e.g. after an idle sweep).
  const recoverStaleSession = useCallback(async () => {
    const newId = await createNewSession();
    return newId;
  }, [createNewSession]);

  return (
    <SessionContext.Provider
      value={{
        sessionId,
        isReady,
        selectedDestinationId,
        setSelectedDestinationId,
        endSession,
        recoverStaleSession,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
};

export const useSessionContext = () => {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSessionContext must be used within a SessionProvider');
  return ctx;
};
