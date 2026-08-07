import { useState } from 'react';
import { CATEGORIES } from '../../constants/categories.js';
import useSession from '../../hooks/useSession.js';
import useDestinations from '../../hooks/useDestinations.js';
import { useChatContext } from '../../context/ChatContext.jsx';
import SpinResultModal from './SpinResultModal.jsx';

const WEDGE_DEG = 360 / CATEGORIES.length;

const wheelBackground = `conic-gradient(${CATEGORIES.map(
  (c, i) => `${c.color} ${i * WEDGE_DEG}deg ${(i + 1) * WEDGE_DEG}deg`,
).join(', ')})`;

const SpinWheel = () => {
  const { destinations } = useDestinations();
  const { setSelectedDestinationId, trackWheelSpin } = useSession();
  const { openChatWithDestination } = useChatContext();
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [pendingCategory, setPendingCategory] = useState(null);
  const [landedDestination, setLandedDestination] = useState(null);

  const spin = () => {
    if (spinning || destinations.length === 0) return;
    setLandedDestination(null);
    setSpinning(true);

    const targetIndex = Math.floor(Math.random() * CATEGORIES.length);
    const targetCategory = CATEGORIES[targetIndex].key;
    setPendingCategory(targetCategory);

    const landingOffset = targetIndex * WEDGE_DEG + WEDGE_DEG / 2;
    const extraSpins = 5 * 360;
    setRotation((prev) => prev - (prev % 360) + extraSpins + (360 - landingOffset));
  };

  const handleTransitionEnd = () => {
    if (!spinning || !pendingCategory) return;

    const matches = destinations.filter(
      (d) => d.category === pendingCategory || d.tags?.includes(pendingCategory),
    );
    const pool = matches.length > 0 ? matches : destinations;
    const destination = pool[Math.floor(Math.random() * pool.length)];

    if (destination) {
      trackWheelSpin(destination.id, pendingCategory);
      setLandedDestination(destination);
    }

    setSpinning(false);
    setPendingCategory(null);
  };

  const handleGoToDestination = () => {
    if (!landedDestination) return;
    setSelectedDestinationId(landedDestination.id);
    openChatWithDestination(landedDestination.id);
    setLandedDestination(null);
  };

  return (
    <div className="absolute bottom-8 right-32 z-[1500] flex flex-col items-center gap-2">
      <div className="relative h-36 w-36">
        <div
          className="absolute -top-1 left-1/2 -translate-x-1/2 z-10 h-0 w-0 border-l-8 border-r-8 border-t-[14px] border-l-transparent border-r-transparent border-t-gray-800"
          aria-hidden="true"
        />
        <div
          onTransitionEnd={handleTransitionEnd}
          className="h-full w-full rounded-full border-4 border-white shadow-xl relative"
          style={{
            background: wheelBackground,
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 4s cubic-bezier(0.17, 0.67, 0.32, 1.28)' : 'none',
          }}
        >
          {CATEGORIES.map((category, i) => {
            const angle = i * WEDGE_DEG + WEDGE_DEG / 2;
            return (
              <span
                key={category.key}
                className="absolute top-1/2 left-1/2 text-sm"
                style={{
                  transform: `rotate(${angle}deg) translate(48px) rotate(${-angle}deg) translate(-50%, -50%)`,
                }}
                aria-hidden="true"
              >
                {category.emoji}
              </span>
            );
          })}
        </div>
        <div className="absolute inset-0 m-auto h-9 w-9 rounded-full bg-white shadow flex items-center justify-center text-lg pointer-events-none">
          🧭
        </div>
      </div>
      <button
        type="button"
        onClick={spin}
        disabled={spinning}
        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg text-center leading-tight"
      >
        {spinning ? (
          'Spinning...'
        ) : (
          <>
            <span className="block">Spin the Wheel</span>
            <span className="block">Your next adventure!</span>
          </>
        )}
      </button>

      <SpinResultModal
        destination={landedDestination}
        onSpinAgain={spin}
        onGoToDestination={handleGoToDestination}
        onClose={() => setLandedDestination(null)}
      />
    </div>
  );
};

export default SpinWheel;
