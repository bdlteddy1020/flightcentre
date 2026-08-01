import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble.jsx';

const MessageList = ({ messages }) => {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-3 space-y-2">
      {messages.map((message, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <MessageBubble key={index} message={message} />
      ))}
      <div ref={endRef} />
    </div>
  );
};

export default MessageList;
