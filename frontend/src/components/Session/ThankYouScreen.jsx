import useSession from '../../hooks/useSession.js';
import Button from '../Shared/Button.jsx';

const ThankYouScreen = () => {
  const { returnToWelcome } = useSession();

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 text-center">
      <div className="mx-auto h-16 w-16 rounded-full bg-green-500 flex items-center justify-center text-3xl text-white">
        ✓
      </div>
      <h1 className="mt-4 text-2xl font-extrabold text-gray-900">Thanks for visiting Flight Centre</h1>
      <p className="mt-3 text-gray-500">
        Your session has ended and available details have been saved.
      </p>
      <p className="mt-1 text-gray-500">
        A consultant can follow up if contact details were provided.
      </p>
      <Button className="mt-6 w-full" onClick={returnToWelcome}>
        Return to Welcome
      </Button>
    </div>
  );
};

export default ThankYouScreen;
