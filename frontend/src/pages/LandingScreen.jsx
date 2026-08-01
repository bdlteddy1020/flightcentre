import MapView from '../components/Map/MapView.jsx';
import ChatButton from '../components/Chatbot/ChatButton.jsx';
import ChatWindow from '../components/Chatbot/ChatWindow.jsx';

const LandingScreen = () => (
  <div className="h-screen w-screen relative">
    <MapView />
    <ChatButton />
    <ChatWindow />
  </div>
);

export default LandingScreen;
