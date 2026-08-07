import useSession from '../../hooks/useSession.js';
import ConfirmEndModal from './ConfirmEndModal.jsx';
import ContactForm from './ContactForm.jsx';
import SessionSummaryPanel from './SessionSummaryPanel.jsx';
import ThankYouScreen from './ThankYouScreen.jsx';

const STEP_COMPONENTS = {
  confirm: ConfirmEndModal,
  pii: ContactForm,
  summary: SessionSummaryPanel,
  thankyou: ThankYouScreen,
};

const EndSessionFlow = () => {
  const { endFlowStep } = useSession();
  if (!endFlowStep) return null;

  const StepComponent = STEP_COMPONENTS[endFlowStep];
  if (!StepComponent) return null;

  return (
    <div className="fixed inset-0 z-[2700] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <StepComponent />
    </div>
  );
};

export default EndSessionFlow;
