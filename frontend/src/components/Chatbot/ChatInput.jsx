import { useState } from 'react';
import useChatStream from '../../hooks/useChatStream.js';
import { useChatContext } from '../../context/ChatContext.jsx';

const ChatInput = () => {
  const [text, setText] = useState('');
  const { sendMessage } = useChatStream();
  const { isSending } = useChatContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || isSending) return;
    sendMessage(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-3 border-t border-gray-200">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isSending}
        placeholder="Ask about a destination..."
        className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm disabled:bg-gray-100"
      />
      <button
        type="submit"
        disabled={isSending || !text.trim()}
        className="bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white rounded-md px-4 py-2 text-sm"
      >
        Send
      </button>
    </form>
  );
};

export default ChatInput;
