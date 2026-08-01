import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { SessionProvider } from './context/SessionContext.jsx';
import { ChatProvider } from './context/ChatContext.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SessionProvider>
      <ChatProvider>
        <App />
      </ChatProvider>
    </SessionProvider>
  </StrictMode>
);
