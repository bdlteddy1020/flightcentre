import { createContext, useContext, useState, useCallback } from 'react';
import sessionApi from '../api/sessionApi';
import interactionApi from '../api/interactionApi';
import notifyApi from '../api/notifyApi';

const SessionContext = createContext(null);

const STORAGE_KEY = 'fc_sessionId';

export const SessionProvider = ({ children }) => {
  // 'idle' (start-session gate) -> 'active' (landing page) -> 'idle'.
  // The end-of-session handoff (confirm -> contact form -> summary -> thank you) is a UI
  // overlay tracked separately by endFlowStep, layered on top of 'active' — see below.
  const [phase, setPhase] = useState('idle');
  const [sessionId, setSessionId] = useState(null);
  const [selectedDestinationId, setSelectedDestinationId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // null | 'confirm' | 'pii' | 'summary' | 'thankyou'
  const [endFlowStep, setEndFlowStep] = useState(null);
  const [summary, setSummary] = useState(null);
  const [contact, setContact] = useState(null);

  const createNewSession = useCallback(async () => {
    const { sessionId: newId } = await sessionApi.createSession();
    localStorage.setItem(STORAGE_KEY, newId);
    setSessionId(newId);
    setSelectedDestinationId(null);
    return newId;
  }, []);

  const startSession = useCallback(async () => {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (existing) {
      setSessionId(existing);
    } else {
      await createNewSession();
    }
    setPhase('active');
  }, [createNewSession]);

  // Opens the "End this Session?" confirmation — no backend call yet.
  const openEndFlow = useCallback(() => {
    setEndFlowStep('confirm');
  }, []);

  // Cancels the handoff flow at any step; session stays active, nothing changed server-side.
  const cancelEndFlow = useCallback(() => {
    setEndFlowStep(null);
  }, []);

  const goToContactForm = useCallback(() => {
    setEndFlowStep('pii');
  }, []);

  // Actually ends the session server-side (optionally with captured contact PII) and shows
  // the summary. contact is null when the customer skips "speak to consultant".
  const finalizeEnd = useCallback(async (contactData) => {
    if (!sessionId) return;
    let result = null;
    try {
      result = await sessionApi.endSession(sessionId, contactData);
    } catch {
      // session may already be gone server-side (idle sweep) — still show what we can.
    }
    localStorage.removeItem(STORAGE_KEY);
    setSessionId(null);
    setSelectedDestinationId(null);
    setSelectedCategory(null);
    setSummary(result?.summary ?? null);
    setContact(contactData ?? null);
    setEndFlowStep('summary');
  }, [sessionId]);

  const sendSummaryEmail = useCallback(async (subject, text) => {
    await notifyApi.sendSummary({ subject, text });
    setEndFlowStep('thankyou');
  }, []);

  const returnToWelcome = useCallback(() => {
    setEndFlowStep(null);
    setSummary(null);
    setContact(null);
    setPhase('idle');
  }, []);

  // Called by API wrappers when the server 404s on a stale sessionId (e.g. after an idle sweep).
  const recoverStaleSession = useCallback(async () => {
    const newId = await createNewSession();
    return newId;
  }, [createNewSession]);

  const trackCategoryClick = useCallback((category) => {
    setSelectedCategory((prev) => (prev === category ? null : category));
    if (sessionId) {
      interactionApi.record(sessionId, { type: 'category_click', category }).catch(() => {});
    }
  }, [sessionId]);

  const trackDestinationView = useCallback((destinationId) => {
    if (sessionId) {
      interactionApi.record(sessionId, { type: 'destination_view', destinationId }).catch(() => {});
    }
  }, [sessionId]);

  const trackWheelSpin = useCallback((destinationId, category) => {
    if (sessionId) {
      interactionApi.record(sessionId, { type: 'wheel_spin', destinationId, category }).catch(() => {});
    }
  }, [sessionId]);

  return (
    <SessionContext.Provider
      value={{
        phase,
        sessionId,
        selectedDestinationId,
        setSelectedDestinationId,
        selectedCategory,
        startSession,
        recoverStaleSession,
        trackCategoryClick,
        trackDestinationView,
        trackWheelSpin,
        endFlowStep,
        summary,
        contact,
        openEndFlow,
        cancelEndFlow,
        goToContactForm,
        finalizeEnd,
        sendSummaryEmail,
        returnToWelcome,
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
