import { useEffect, useRef, useState } from 'react';
import { useChatContext } from '../../context/ChatContext.jsx';
import useDestinations from '../../hooks/useDestinations.js';
import WelcomeMessage from './WelcomeMessage.jsx';
import SuggestedPrompts from './SuggestedPrompts.jsx';
import MessageList from './MessageList.jsx';
import ChatInput from './ChatInput.jsx';

const ChatWindow = () => {
  const { isOpen, messages, openedForDestinationId, resetChatHistory, closeChat } = useChatContext();
  const { destinations } = useDestinations();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStateRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      if (!dragStateRef.current) return;
      const { startX, startY, originX, originY } = dragStateRef.current;
      setOffset({ x: originX + (e.clientX - startX), y: originY + (e.clientY - startY) });
    };
    const handleUp = () => {
      dragStateRef.current = null;
      setDragging(false);
    };
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  if (!isOpen) return null;

  const destination = destinations.find((d) => d.id === openedForDestinationId) || null;

  const handleDragStart = (e) => {
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
    setDragging(true);
  };

  return (
    <div
      className={`fixed bottom-24 right-6 z-[2000] w-96 h-[32rem] max-w-[calc(100vw-3rem)] max-h-[70vh] bg-white rounded-lg shadow-2xl flex flex-col overflow-hidden ${dragging ? 'select-none' : ''}`}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
    >
      <div
        onMouseDown={handleDragStart}
        className="flex items-center justify-between px-3 py-2 bg-red-600 text-white cursor-move"
        title="Drag to move"
      >
        <span className="font-semibold text-sm flex items-center gap-1.5">
          <span aria-hidden="true">🤖</span>
          Flight Centre Assistant
        </span>
        <div className="flex items-center gap-2">
          <button onClick={resetChatHistory} className="text-xs underline">
            Start over
          </button>
          <button onClick={closeChat} aria-label="Close chat window" className="text-lg leading-none">
            ✕
          </button>
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="flex-1 overflow-y-auto">
          <WelcomeMessage destination={destination} />
          <SuggestedPrompts destination={destination} />
        </div>
      ) : (
        <MessageList messages={messages} />
      )}

      <ChatInput />
    </div>
  );
};

export default ChatWindow;
