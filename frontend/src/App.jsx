import useSession from './hooks/useSession.js';
import StartScreen from './pages/StartScreen.jsx';
import LandingScreen from './pages/LandingScreen.jsx';
import MapView from './components/Map/MapView.jsx';

function App() {
  const { phase } = useSession();

  if (phase === 'active') return <LandingScreen />;

  // Idle: show the map underneath as a live backdrop, with the start-session
  // prompt as a translucent overlay on top of it.
  return (
    <div className="h-screen w-screen relative">
      <MapView />
      <StartScreen />
    </div>
  );
}

export default App;
