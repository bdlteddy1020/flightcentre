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

const MapView = () => {
  const { destinations, loading, error } = useDestinations();

  if (error) {
    return (
      <div className="h-full w-full flex items-center justify-center text-red-600">
        Failed to load destinations.
      </div>
    );
  }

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
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {!loading && destinations.map((destination) => (
        <MapMarker key={destination.id} destination={destination} />
      ))}
      {!loading && <RecenterOnSelection destinations={destinations} />}
    </MapContainer>
  );
};

export default MapView;
