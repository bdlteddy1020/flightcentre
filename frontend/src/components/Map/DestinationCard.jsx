import Button from '../Shared/Button.jsx';

const DestinationCard = ({ destination, onLearnMore }) => (
  <div className="w-56">
    <img
      src={destination.image}
      alt={destination.name}
      className="w-full h-28 object-cover rounded-t-md"
    />
    <div className="p-2">
      <h3 className="font-bold text-gray-900">{destination.name}</h3>
      <p className="text-xs text-gray-500 mb-1">{destination.city}, {destination.country}</p>
      <p className="text-sm text-gray-700 mb-2">{destination.summary}</p>
      <ul className="text-xs text-gray-600 list-disc list-inside mb-2">
        {destination.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      <p className="text-xs text-gray-500 mb-1">{destination.priceIndicative}</p>
      <p className="text-xs text-gray-500 mb-3">Best time: {destination.bestSeason}</p>
      <Button className="w-full text-sm" onClick={() => onLearnMore(destination.id)}>
        Learn more
      </Button>
    </div>
  </div>
);

export default DestinationCard;
