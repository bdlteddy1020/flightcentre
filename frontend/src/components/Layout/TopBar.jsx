import useSession from '../../hooks/useSession.js';
import { useChatContext } from '../../context/ChatContext.jsx';
import Button from '../Shared/Button.jsx';

const TopBar = () => {
  const { openEndFlow } = useSession();
  const { closeChat } = useChatContext();

  const handleEndSession = () => {
    closeChat();
    openEndFlow();
  };

  return (
    <header className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 bg-white border-b border-gray-200 shrink-0">
      <span className="text-red-600 font-extrabold text-xl tracking-tight">FLIGHT CENTRE</span>
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-2 text-sm text-gray-600">
          <span className="h-2.5 w-2.5 rounded-full bg-green-500" aria-hidden="true" />
          Session Active
        </span>
        <Button variant="secondary" className="text-sm" onClick={handleEndSession}>
          End Session
        </Button>
      </div>
    </header>
  );
};

export default TopBar;
