const FALLBACKS = [
  "I don't have an answer for that yet, but a Flight Centre consultant can help with more detail.",
  "I'm not sure about that one — happy to help with Bali, Phuket, or Fiji questions, or a consultant can jump in.",
  "That's outside what I can answer right now. Let me know if you'd like details on Bali, Phuket, or Fiji instead.",
];

const getFallback = () => FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)];

module.exports = { getFallback };
