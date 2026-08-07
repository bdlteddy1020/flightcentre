import { useChatContext } from '../../context/ChatContext.jsx';

const ChatButton = () => {
  const { isOpen, openChat, closeChat } = useChatContext();

  return (
    <button
      onClick={isOpen ? closeChat : openChat}
      className="fixed bottom-6 right-6 z-[2000] h-14 w-14 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg flex items-center justify-center text-2xl"
      aria-label={isOpen ? 'Close chat' : 'Open chat'}
    >
      {isOpen ? '✕' : '🤖'}
    </button>
  );
};

export default ChatButton;
