import { useRef, useState } from 'react';
import useDestinations from '../../hooks/useDestinations.js';
import useSession from '../../hooks/useSession.js';
import { useChatContext } from '../../context/ChatContext.jsx';

const TopPicksCarousel = () => {
  const { destinations } = useDestinations();
  const { setSelectedDestinationId, trackDestinationView } = useSession();
  const { openChatWithDestination } = useChatContext();
  const scrollRef = useRef(null);
  const [showAll, setShowAll] = useState(false);

  const topPicks = destinations.filter((d) => d.topPick);
  if (topPicks.length === 0) return null;

  const handleSelect = (id) => {
    setSelectedDestinationId(id);
    openChatWithDestination(id);
    trackDestinationView(id);
  };

  const scrollBy = (amount) => {
    scrollRef.current?.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <div className="absolute bottom-6 left-6 z-[1500] w-72 bg-white rounded-lg shadow-xl p-3">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm font-bold text-gray-900">Top Picks of the Month</h2>
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="text-xs text-blue-600 hover:underline"
        >
          View all
        </button>
      </div>

      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1"
        >
          {topPicks.map((destination) => (
            <button
              key={destination.id}
              type="button"
              onClick={() => handleSelect(destination.id)}
              className="snap-start shrink-0 w-24 text-left"
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="w-24 h-16 object-cover rounded-md"
              />
              <p className="mt-1 text-xs font-medium text-gray-800 truncate">
                {destination.name}
              </p>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => scrollBy(-120)}
          aria-label="Scroll left"
          className="absolute -left-2 top-1/3 -translate-y-1/2 h-6 w-6 rounded-full bg-white shadow flex items-center justify-center text-xs"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => scrollBy(120)}
          aria-label="Scroll right"
          className="absolute -right-2 top-1/3 -translate-y-1/2 h-6 w-6 rounded-full bg-white shadow flex items-center justify-center text-xs"
        >
          ›
        </button>
      </div>

      {showAll && (
        <div
          className="fixed inset-0 z-[3000] bg-black/50 flex items-center justify-center p-6"
          onClick={() => setShowAll(false)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-gray-900">All Destinations</h2>
              <button
                type="button"
                onClick={() => setShowAll(false)}
                aria-label="Close"
                className="text-gray-500 hover:text-gray-800"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {destinations.map((destination) => (
                <button
                  key={destination.id}
                  type="button"
                  onClick={() => {
                    handleSelect(destination.id);
                    setShowAll(false);
                  }}
                  className="text-left"
                >
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-20 object-cover rounded-md"
                  />
                  <p className="mt-1 text-xs font-medium text-gray-800 truncate">
                    {destination.name}
                  </p>
                  <p className="text-[11px] text-gray-500 truncate">{destination.country}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopPicksCarousel;
