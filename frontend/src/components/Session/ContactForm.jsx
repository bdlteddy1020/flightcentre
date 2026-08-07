import { useState } from 'react';
import useSession from '../../hooks/useSession.js';
import Button from '../Shared/Button.jsx';

const inputClasses =
  'w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500';

const ContactForm = () => {
  const { cancelEndFlow, finalizeEnd } = useSession();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isExistingMember, setIsExistingMember] = useState(false);
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const nameValid = name.trim().length > 0;
  const phoneValid = phone.trim().length > 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!nameValid || !phoneValid) return;

    setSubmitting(true);
    try {
      await finalizeEnd({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        message: message.trim(),
        isExistingMember,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 relative"
    >
      <button
        type="button"
        onClick={cancelEndFlow}
        aria-label="Close"
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl leading-none"
      >
        ✕
      </button>

      <div className="space-y-4 mt-2">
        <div>
          <label className="block text-sm text-gray-700 mb-1">Name*</label>
          <input
            className={inputClasses}
            placeholder="Value"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {touched && !nameValid && (
            <p className="text-xs text-red-600 mt-1">Name is required.</p>
          )}
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Phone*</label>
          <input
            className={inputClasses}
            placeholder="Value"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          {touched && !phoneValid && (
            <p className="text-xs text-red-600 mt-1">Phone is required.</p>
          )}
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Email</label>
          <input
            className={inputClasses}
            placeholder="Value"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Message</label>
          <textarea
            className={`${inputClasses} resize-none`}
            placeholder="Value"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={isExistingMember}
            onChange={(e) => setIsExistingMember(e.target.checked)}
            className="h-4 w-4 rounded accent-red-600"
          />
          I am existing Flight centre member
        </label>

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Sending...' : 'Send to Consultant'}
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
