import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { SecretQuestionPage } from './components/SecretQuestionPage';
import { HeartTransitionOverlay } from './components/HeartTransitionOverlay';
import { SurprisePage } from './components/SurprisePage';
import { CelebrationCanvas } from './components/CelebrationCanvas';

type ScreenStage = 'gate' | 'transition' | 'surprise';

export default function App() {
  const [stage, setStage] = useState<ScreenStage>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'surprise';
      }
    }
    return 'gate';
  });

  const [burstTrigger, setBurstTrigger] = useState<number>(() =>
    stage === 'surprise' ? 1 : 0,
  );

  useEffect(() => {
    if (stage !== 'transition') return;
    const timer = window.setTimeout(() => {
      setStage('surprise');
      setBurstTrigger((prev) => prev + 1);
    }, 1850);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const handleUnlock = () => {
    setStage('transition');
    setBurstTrigger((prev) => prev + 1);
  };

  const handleTriggerBurst = () => {
    setBurstTrigger((prev) => prev + 1);
  };

  return (
    <div
      className="relative min-h-screen w-full"
      data-stage={stage}
      style={{
        background:
          'linear-gradient(135deg, #FFF1F7 0%, #FCE3F2 38%, #F3E8FF 72%, #E8DEFF 100%)',
      }}
    >
      <AnimatePresence>
        {stage === 'gate' && (
          <SecretQuestionPage key="gate" onUnlock={handleUnlock} />
        )}
        {stage === 'transition' && (
          <HeartTransitionOverlay key="transition" />
        )}
        {stage === 'surprise' && (
          <SurprisePage key="surprise" onTriggerBurst={handleTriggerBurst} />
        )}
      </AnimatePresence>

      <CelebrationCanvas
        active={stage === 'transition' || stage === 'surprise'}
        burstTrigger={burstTrigger}
      />
    </div>
  );
}
