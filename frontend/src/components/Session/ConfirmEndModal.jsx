import useSession from '../../hooks/useSession.js';
import Button from '../Shared/Button.jsx';

const ConfirmEndModal = () => {
  const { cancelEndFlow, goToContactForm, finalizeEnd } = useSession();

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 relative">
      <button
        type="button"
        onClick={cancelEndFlow}
        aria-label="Close"
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl leading-none"
      >
        ✕
      </button>

      <h1 className="text-2xl font-extrabold text-gray-900">End this Session?</h1>
      <p className="mt-3 text-gray-500 leading-relaxed">
        Your available trip details will be saved.
        <br />
        Contact details will be required.
      </p>

      <div className="mt-8 flex gap-3">
        <Button className="flex-1" onClick={goToContactForm}>
          Speak to consultant
        </Button>
        <Button variant="secondary" className="flex-1" onClick={() => finalizeEnd(null)}>
          End Session
        </Button>
      </div>
    </div>
  );
};

export default ConfirmEndModal;
