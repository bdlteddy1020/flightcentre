import { useState } from 'react';
import useSession from '../../hooks/useSession.js';
import Button from '../Shared/Button.jsx';
import { CONSULTANT_EMAIL } from '../../constants/contact.js';
import { formatSummaryAsText, formatDurationClock } from '../../utils/formatSummary.js';

const INTENT_STYLES = {
  'High intent': 'bg-green-100 text-green-700',
  'Medium intent': 'bg-amber-100 text-amber-700',
  'Low intent': 'bg-gray-100 text-gray-600',
};

const RECOMMENDED_ACTION = {
  'High intent': 'Follow up within 24 hours with tailored package options and indicative prices.',
  'Medium intent': 'Follow up within 2-3 days with general destination info and pricing ranges.',
  'Low intent': 'No urgent action needed — customer was browsing casually. A low-priority follow-up is optional.',
};

const buildChatBullets = (chatHighlights) => {
  if (chatHighlights.length === 0) return ['No chatbot conversation this session.'];

  const bullets = [];
  const matchedNames = [...new Set(
    chatHighlights
      .filter((h) => !h.isFallback)
      .map((h) => h.question)
      .slice(0, 5),
  )];
  if (matchedNames.length > 0) {
    bullets.push(`Customer asked: ${matchedNames.join('; ')}`);
  }
  const fallbackCount = chatHighlights.filter((h) => h.isFallback).length;
  if (fallbackCount > 0) {
    bullets.push(`${fallbackCount} question(s) went unanswered and may need follow-up.`);
  }
  return bullets;
};

const buildMapBullets = (summary) => {
  const bullets = [];
  if (summary.destinationsViewed.length > 0) {
    bullets.push(`Destination cards opened: ${summary.destinationsViewed.map((d) => d.name).join(', ')}`);
  }
  if (summary.wheelSpins.length > 0) {
    bullets.push(`Wheel picked: ${summary.wheelSpins.map((s) => `${s.name} (${s.category})`).join(', ')}`);
  }
  if (summary.topCategories.length > 0) {
    bullets.push(`Categories browsed: ${summary.topCategories.map((c) => c.category).join(', ')}`);
  }
  return bullets.length > 0 ? bullets : ['No map interactions this session.'];
};

const SessionSummaryPanel = () => {
  const { summary, contact, sendSummaryEmail } = useSession();
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(null);
  const [copied, setCopied] = useState(false);

  if (!summary) {
    return (
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8 text-center">
        <p className="text-gray-600">This session has already ended.</p>
      </div>
    );
  }

  const emailText = formatSummaryAsText(summary);
  const emailSubject = `Flight Centre — Session Summary (${contact?.name || summary.sessionId})`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(emailText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([emailText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'flight-centre-session-summary.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSend = async () => {
    setSending(true);
    setSendError(null);
    try {
      await sendSummaryEmail(emailSubject, emailText);
    } catch (err) {
      setSendError(err.message || 'Failed to send email.');
    } finally {
      setSending(false);
    }
  };

  const mailtoHref = `mailto:${CONSULTANT_EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailText)}`;

  return (
    <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-2xl shadow-2xl p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-gray-900">Session Summary</h1>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${INTENT_STYLES[summary.intentLevel] || INTENT_STYLES['Low intent']}`}>
          {summary.intentLevel}
        </span>
      </div>
      <div className="flex gap-3 mt-1">
        <button type="button" onClick={handleCopy} className="text-xs text-blue-600 hover:underline">
          {copied ? 'Copied!' : 'Copy text'}
        </button>
        <button type="button" onClick={handleDownload} className="text-xs text-blue-600 hover:underline">
          Download .txt
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-500">Customer</p>
          <p className="font-bold text-gray-900 truncate">{contact?.name || 'Guest'}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-500">Session duration</p>
          <p className="font-bold text-gray-900">{formatDurationClock(summary.durationMs)}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-500">Contact status</p>
          <p className="font-bold text-gray-900">{contact ? 'PII captured' : 'No contact info'}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-500">End reason</p>
          <p className="font-bold text-gray-900">Ended by customer</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mt-5">
        <div className="border border-gray-200 rounded-lg p-4">
          <h2 className="font-bold text-gray-900 mb-2">Interests</h2>
          {summary.topCategories.length === 0 ? (
            <p className="text-sm text-gray-500">No category signal captured this session.</p>
          ) : (
            <ul className="text-sm text-gray-600 space-y-1">
              {summary.topCategories.map((c) => (
                <li key={c.category}>{c.category} ({c.count})</li>
              ))}
            </ul>
          )}
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <h2 className="font-bold text-gray-900 mb-2">AI Conversation Summary</h2>
          <ul className="text-sm text-gray-600 space-y-1">
            {buildChatBullets(summary.chatHighlights).map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <h2 className="font-bold text-gray-900 mb-2">Map Interactions</h2>
          <ul className="text-sm text-gray-600 space-y-1">
            {buildMapBullets(summary).map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="bg-red-50 border border-red-100 rounded-lg p-4">
          <h2 className="font-bold text-red-700 mb-2">Recommended Consultant Action</h2>
          <p className="text-sm text-gray-700">
            {RECOMMENDED_ACTION[summary.intentLevel] || RECOMMENDED_ACTION['Low intent']}
          </p>
          <a
            href={mailtoHref}
            className="inline-block mt-3 text-sm font-semibold text-red-600 hover:underline"
          >
            Open email draft
          </a>
        </div>
      </div>

      {sendError && (
        <p className="text-sm text-red-600 mt-4 text-center">{sendError}</p>
      )}

      <Button className="w-full mt-4 text-lg py-3" onClick={handleSend} disabled={sending}>
        {sending ? 'Sending...' : 'Send'}
      </Button>
    </div>
  );
};

export default SessionSummaryPanel;
