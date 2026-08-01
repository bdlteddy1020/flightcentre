import { useSessionContext } from '../context/SessionContext';

// Thin re-export so components can `import { useSession }` without knowing it's context-backed.
const useSession = () => useSessionContext();

export default useSession;
