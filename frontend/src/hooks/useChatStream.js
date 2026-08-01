import { useCallback } from 'react';
import chatbotApi from '../api/chatbotApi';
import useSession from './useSession';
import { useChatContext } from '../context/ChatContext';

// Named/shaped for a future real token stream (Sprint: OpenAI integration). For this pass the
// rule engine answers synchronously, so it's a single request/response, not a chunked stream.
const useChatStream = () => {
  const { sessionId, setSelectedDestinationId, recoverStaleSession } = useSession();
  const { addMessage, setIsSending } = useChatContext();

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim()) return;
      addMessage({ role: 'user', mainText: text });
      setIsSending(true);

      const attempt = async (idToUse) => chatbotApi.sendMessage(idToUse, text);

      try {
        let reply;
        try {
          reply = await attempt(sessionId);
        } catch (err) {
          if (err.status === 404) {
            const freshId = await recoverStaleSession();
            reply = await attempt(freshId);
          } else {
            throw err;
          }
        }

        addMessage({
          role: 'assistant',
          mainText: reply.mainText,
          followUpText: reply.followUpText,
          isFallback: reply.isFallback,
        });

        if (reply.matchedDestinationId) {
          setSelectedDestinationId(reply.matchedDestinationId);
        }
      } catch (err) {
        addMessage({
          role: 'assistant',
          mainText: "Sorry, something went wrong on our end — please try again in a moment.",
          followUpText: '',
          isFallback: true,
        });
      } finally {
        setIsSending(false);
      }
    },
    [sessionId, addMessage, setIsSending, setSelectedDestinationId, recoverStaleSession]
  );

  return { sendMessage };
};

export default useChatStream;
