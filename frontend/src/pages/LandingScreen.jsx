import MapView from '../components/Map/MapView.jsx';
import ChatButton from '../components/Chatbot/ChatButton.jsx';
import ChatWindow from '../components/Chatbot/ChatWindow.jsx';
import TopBar from '../components/Layout/TopBar.jsx';
import CategoryMenuBar from '../components/Layout/CategoryMenuBar.jsx';
import SpinWheel from '../components/Wheel/SpinWheel.jsx';
import TopPicksCarousel from '../components/TopPicks/TopPicksCarousel.jsx';
import EndSessionFlow from '../components/Session/EndSessionFlow.jsx';

const LandingScreen = () => (
  <div className="h-screen w-screen flex flex-col bg-gray-50">
    <TopBar />
    <CategoryMenuBar />
    <div className="relative flex-1 min-h-0">
      <MapView />
      <SpinWheel />
      <TopPicksCarousel />
    </div>
    <ChatButton />
    <ChatWindow />
    <EndSessionFlow />
  </div>
);

export default LandingScreen;
