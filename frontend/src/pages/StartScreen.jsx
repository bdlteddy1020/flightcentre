import { useState } from 'react';
import useSession from '../hooks/useSession.js';
import Button from '../components/Shared/Button.jsx';

const StartScreen = () => {
  const { startSession } = useSession();
  const [starting, setStarting] = useState(false);

  const handleStart = async () => {
    setStarting(true);
    try {
      await startSession();
    } finally {
      setStarting(false);
    }
  };

  return (
    <div className="absolute inset-0 z-[2500] flex items-center justify-center bg-black/25 backdrop-blur-[2px]">
      <div className="text-center px-6">
        <h1 className="text-white font-extrabold text-4xl sm:text-5xl tracking-tight drop-shadow-lg">
          FLIGHT CENTRE
        </h1>
        <p className="mt-3 text-white/90 text-lg drop-shadow">
          Explore the world, get inspired, and chat with our travel assistant.
        </p>
        <Button
          className="mt-8 text-lg px-8 py-3 shadow-xl"
          onClick={handleStart}
          disabled={starting}
        >
          {starting ? 'Starting session...' : 'Start Session'}
        </Button>
      </div>
    </div>
  );
};

export default StartScreen;
