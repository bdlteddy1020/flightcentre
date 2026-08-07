import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import DestinationCard from './DestinationCard.jsx';
import useSession from '../../hooks/useSession.js';
import { useChatContext } from '../../context/ChatContext.jsx';

// react-leaflet's default marker icon paths break under Vite's asset bundling — point them at
// the package's own bundled images explicitly.
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const MapMarker = ({ destination }) => {
  const { setSelectedDestinationId, trackDestinationView } = useSession();
  const { openChatWithDestination } = useChatContext();

  const handleLearnMore = (id) => {
    setSelectedDestinationId(id);
    openChatWithDestination(id);
    trackDestinationView(id);
  };

  return (
    <Marker position={[destination.lat, destination.lng]} icon={defaultIcon}>
      <Popup>
        <DestinationCard destination={destination} onLearnMore={handleLearnMore} />
      </Popup>
    </Marker>
  );
};

export default MapMarker;
