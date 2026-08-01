const WelcomeMessage = ({ destination }) => (
  <div className="p-3">
    <p className="text-sm text-gray-800">
      {destination
        ? `Hi! I see you're looking at ${destination.name} — want to know pricing, the best time to visit, or a quick overview?`
        : "Hi, I'm the Flight Centre travel assistant. Ask me about Bali, Phuket, or Fiji — pricing, best time to visit, or anything else."}
    </p>
  </div>
);

export default WelcomeMessage;
