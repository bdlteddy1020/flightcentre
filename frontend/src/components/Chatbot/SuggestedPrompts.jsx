import useChatStream from '../../hooks/useChatStream.js';

const GENERIC_PROMPTS = ['What destinations do you have?', 'How much is Bali?', 'Best time to visit Fiji?'];

const destinationPrompts = (destination) => [
  `How much is ${destination.name}?`,
  `Best time to visit ${destination.name}?`,
  `Tell me about ${destination.name}`,
];

const SuggestedPrompts = ({ destination }) => {
  const { sendMessage } = useChatStream();
  const prompts = destination ? destinationPrompts(destination) : GENERIC_PROMPTS;

  return (
    <div className="px-3 pb-3 flex flex-wrap gap-2">
      {prompts.map((prompt) => (
        <button
          key={prompt}
          onClick={() => sendMessage(prompt)}
          className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full px-3 py-1"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
};

export default SuggestedPrompts;
