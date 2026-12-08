import { useAuth } from '../../auth/AuthContext';
import { useSubscription } from '../../hooks/useSubscription';
import { Lightning } from '@phosphor-icons/react';
import UpgradeModal from './UpgradeModal';
import { useState } from 'react';
import './ProFeatureGate.css';

export default function ProFeatureGate({ feature, children }) {
  const { user } = useAuth();
  const { isPro } = useSubscription();
  const [showUpgrade, setShowUpgrade] = useState(false);

  if (isPro) {
    return children;
  }

  return (
    <>
      <div className="pro-gate">
        <div className="pro-gate__overlay">
          <div className="pro-gate__content">
            <div className="pro-gate__icon">
              <Lightning size={24} weight="fill" />
            </div>
            <span className="pro-gate__badge">Pro Feature</span>
            <h3 className="pro-gate__title">{feature}</h3>
            <p className="pro-gate__desc">Upgrade to CareerMate Pro to unlock this feature and more.</p>
            <button className="btn btn--primary" onClick={() => setShowUpgrade(true)}>
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
      <UpgradeModal isOpen={showUpgrade} onClose={() => setShowUpgrade(false)} />
    </>
  );
}
