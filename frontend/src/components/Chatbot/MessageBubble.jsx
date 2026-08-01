import FallbackNotice from './FallbackNotice.jsx';

const MessageBubble = ({ message }) => {
  const isUser = message.role === 'user';

  const body = (
    <>
      <p className="text-sm">{message.mainText}</p>
      {message.followUpText && (
        <p className="text-xs text-gray-500 mt-1">{message.followUpText}</p>
      )}
    </>
  );

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-lg px-3 py-2 ${
          isUser ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-900'
        }`}
      >
        {!isUser && message.isFallback ? <FallbackNotice>{body}</FallbackNotice> : body}
      </div>
    </div>
  );
};

export default MessageBubble;
