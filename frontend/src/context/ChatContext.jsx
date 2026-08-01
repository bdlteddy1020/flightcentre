import { createContext, useContext, useState, useCallback } from 'react';
import chatbotApi from '../api/chatbotApi';
import { useSessionContext } from './SessionContext';

const ChatContext = createContext(null);

export const ChatProvider = ({ children }) => {
  const { sessionId } = useSessionContext();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [openedForDestinationId, setOpenedForDestinationId] = useState(null);

  const openChat = useCallback(() => setIsOpen(true), []);
  const closeChat = useCallback(() => setIsOpen(false), []);

  const openChatWithDestination = useCallback((destinationId) => {
    setOpenedForDestinationId(destinationId);
    setIsOpen(true);
  }, []);

  const addMessage = useCallback((message) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  // Light reset: clears chat history only — map/selection state is untouched.
  const resetChatHistory = useCallback(async () => {
    if (!sessionId) return;
    await chatbotApi.clearHistory(sessionId);
    setMessages([]);
    setOpenedForDestinationId(null);
  }, [sessionId]);

  return (
    <ChatContext.Provider
      value={{
        isOpen,
        messages,
        isSending,
        setIsSending,
        openedForDestinationId,
        openChat,
        closeChat,
        openChatWithDestination,
        addMessage,
        resetChatHistory,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChatContext = () => {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChatContext must be used within a ChatProvider');
  return ctx;
};
