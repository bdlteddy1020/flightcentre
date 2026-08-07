import Button from '../Shared/Button.jsx';

const SpinResultModal = ({ destination, onSpinAgain, onGoToDestination, onClose }) => {
  if (!destination) return null;

  return (
    <div className="fixed inset-0 z-[2600] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="relative w-full max-w-sm">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-11 right-0 h-9 w-9 rounded-full bg-white/90 hover:bg-white text-gray-700 flex items-center justify-center shadow-lg text-lg"
        >
          ✕
        </button>

        <div className="relative rounded-[2rem] bg-gradient-to-b from-sky-400 via-indigo-500 to-purple-600 p-3 pt-8 shadow-2xl">
          <span className="absolute top-4 left-6 text-xl drop-shadow" aria-hidden="true">⭐</span>
          <span className="absolute top-10 right-8 text-base drop-shadow" aria-hidden="true">⭐</span>
          <span className="absolute top-20 left-7 text-2xl -rotate-12 drop-shadow" aria-hidden="true">✈️</span>
          <span className="absolute top-20 right-6 text-2xl drop-shadow" aria-hidden="true">🎈</span>

          <div className="absolute -top-6 left-1/2 -translate-x-1/2 h-12 w-12 rounded-full bg-red-500 border-4 border-white shadow-lg flex items-center justify-center text-2xl z-10">
            📍
          </div>

          <div className="mt-4 mb-4 flex justify-center">
            <span className="bg-gradient-to-r from-blue-700 to-indigo-600 text-white font-extrabold text-lg tracking-wide px-6 py-1.5 rounded-full border-2 border-yellow-300 shadow-md">
              LUCKY DRAW
            </span>
          </div>

          <div className="relative bg-white rounded-2xl px-6 py-10 flex items-center justify-center min-h-[9rem] overflow-hidden">
            <span className="absolute bottom-2 left-2 text-3xl" aria-hidden="true">🏝️</span>
            <span className="absolute bottom-2 right-2 text-3xl" aria-hidden="true">🏔️</span>
            <h2 className="text-3xl font-extrabold text-orange-500 text-center px-6 break-words">
              {destination.name}
            </h2>
          </div>

          <div className="flex justify-center mt-1 mb-1">
            <span className="text-2xl drop-shadow" aria-hidden="true">🎁</span>
          </div>
        </div>

        <p className="text-center text-white text-sm mt-3 drop-shadow">
          {destination.name} was picked by the magic spin wheel!
        </p>

        <div className="mt-4 flex gap-3 justify-center">
          <Button onClick={onSpinAgain} className="px-6">Spin Again</Button>
          <Button variant="secondary" onClick={onGoToDestination} className="px-6">
            Go to Destination
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SpinResultModal;
