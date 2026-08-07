import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import MapMarker from './MapMarker.jsx';
import useDestinations from '../../hooks/useDestinations.js';
import useSession from '../../hooks/useSession.js';

const PACIFIC_CENTER = [-10, 160];
const DEFAULT_ZOOM = 3;
const RECENTER_ZOOM = 6;

// Lives inside <MapContainer> so it can call useMap(); recentres the map whenever the
// chatbot (or a marker's "Learn more") changes which destination is selected.
const RecenterOnSelection = ({ destinations }) => {
  const map = useMap();
  const { selectedDestinationId } = useSession();
  const lastCenteredRef = useRef(null);

  useEffect(() => {
    if (!selectedDestinationId || selectedDestinationId === lastCenteredRef.current) return;
    const destination = destinations.find((d) => d.id === selectedDestinationId);
    if (!destination) return;
    map.closePopup(); // an open popup on a different marker fights flyTo's own auto-pan
    map.flyTo([destination.lat, destination.lng], RECENTER_ZOOM, { duration: 1.2 });
    lastCenteredRef.current = selectedDestinationId;
  }, [selectedDestinationId, destinations, map]);

  return null;
};

// Lives inside <MapContainer>; whenever the category menu selection changes, frames the map
// around every matching destination (or the single destination, or the full world if cleared).
const FitToCategory = ({ selectedCategory, visibleDestinations }) => {
  const map = useMap();
  const lastCategoryRef = useRef(null);

  useEffect(() => {
    if (selectedCategory === lastCategoryRef.current) return;
    lastCategoryRef.current = selectedCategory;

    if (!selectedCategory) {
      map.flyTo(PACIFIC_CENTER, DEFAULT_ZOOM, { duration: 1.2 });
      return;
    }
    if (visibleDestinations.length === 0) return;

    map.closePopup();

    if (visibleDestinations.length === 1) {
      const [destination] = visibleDestinations;
      map.flyTo([destination.lat, destination.lng], RECENTER_ZOOM, { duration: 1.2 });
      return;
    }

    const bounds = visibleDestinations.map((d) => [d.lat, d.lng]);
    map.flyToBounds(bounds, { padding: [60, 60], maxZoom: RECENTER_ZOOM, duration: 1.2 });
  }, [selectedCategory, visibleDestinations, map]);

  return null;
};

const MapView = () => {
  const { destinations, loading, error } = useDestinations();
  const { selectedCategory } = useSession();

  if (error) {
    return (
      <div className="h-full w-full flex items-center justify-center text-red-600">
        Failed to load destinations.
      </div>
    );
  }

  const visibleDestinations = selectedCategory
    ? destinations.filter(
        (d) => d.category === selectedCategory || d.tags?.includes(selectedCategory),
      )
    : destinations;

  return (
    <MapContainer
      center={PACIFIC_CENTER}
      zoom={DEFAULT_ZOOM}
      className="h-full w-full"
      scrollWheelZoom
      touchZoom
      dragging
      doubleClickZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        subdomains="abcd"
      />
      {!loading && visibleDestinations.map((destination) => (
        <MapMarker key={destination.id} destination={destination} />
      ))}
      {!loading && <RecenterOnSelection destinations={destinations} />}
      {!loading && (
        <FitToCategory selectedCategory={selectedCategory} visibleDestinations={visibleDestinations} />
      )}
    </MapContainer>
  );
};

export default MapView;
