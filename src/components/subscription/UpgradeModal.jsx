import { useState } from 'react';
import { useAuth } from '../../auth/AuthContext';
import { useSubscription } from '../../hooks/useSubscription';
import { X, CheckCircle, Lightning, Spinner, WarningCircle } from '@phosphor-icons/react';
import './UpgradeModal.css';

export default function UpgradeModal({ isOpen, onClose }) {
  const { user } = useAuth();
  const { isPro, loading, error, upgrade } = useSubscription();
  const [selectedPlan, setSelectedPlan] = useState('pro_monthly');
  const [checkoutState, setCheckoutState] = useState('idle');

  if (!isOpen) return null;

  const handleUpgrade = async () => {
    if (!user) {
      setCheckoutState('login_required');
      return;
    }
    setCheckoutState('processing');
    const result = await upgrade(selectedPlan);
    if (result.success) {
      setCheckoutState('success');
    } else {
      setCheckoutState('failed');
    }
  };

  const handleClose = () => {
    setCheckoutState('idle');
    setError(null);
    onClose();
  };

  const plans = [
    { id: 'pro_monthly', name: 'Pro Monthly', price: '₹299', period: '/month', savings: null },
    { id: 'pro_yearly', name: 'Pro Yearly', price: '₹1,999', period: '/year', savings: 'Save 44%' },
  ];

  const features = [
    'Unlimited AI Mock Interviews',
    'Advanced Resume Analysis',
    'Detailed Progress Analytics',
    'Premium Interview Questions',
    'Advanced AI Feedback',
    'Priority Support',
  ];

  return (
    <div className="upgrade-modal__overlay" onClick={handleClose}>
      <div className="upgrade-modal" onClick={(e) => e.stopPropagation()}>
        <button className="upgrade-modal__close" onClick={handleClose}><X size={20} /></button>

        {/* Success State */}
        {checkoutState === 'success' && (
          <div className="upgrade-modal__success">
            <div className="upgrade-modal__success-icon">
              <CheckCircle size={48} weight="fill" />
            </div>
            <h2>Welcome to CareerMate Pro!</h2>
            <p>Your account has been upgraded successfully.</p>
            <button className="btn btn--primary" onClick={handleClose}>Continue to CareerMate</button>
          </div>
        )}

        {/* Failed State */}
        {checkoutState === 'failed' && (
          <div className="upgrade-modal__success">
            <div className="upgrade-modal__success-icon error">
              <WarningCircle size={48} weight="duotone" />
            </div>
            <h2>Payment Unsuccessful</h2>
            <p>Your payment could not be completed. No changes were made to your plan.</p>
            <div className="upgrade-modal__success-actions">
              <button className="btn btn--secondary" onClick={handleClose}>Cancel</button>
              <button className="btn btn--primary" onClick={handleUpgrade}>Try Again</button>
            </div>
          </div>
        )}

        {/* Login Required */}
        {checkoutState === 'login_required' && (
          <div className="upgrade-modal__success">
            <div className="upgrade-modal__success-icon">
              <Lightning size={48} weight="duotone" />
            </div>
            <h2>Sign In Required</h2>
            <p>Please sign in to upgrade to CareerMate Pro.</p>
            <div className="upgrade-modal__success-actions">
              <button className="btn btn--secondary" onClick={handleClose}>Cancel</button>
              <button className="btn btn--primary" onClick={() => { handleClose(); window.location.href = '/login'; }}>Login</button>
            </div>
          </div>
        )}

        {/* Already Pro */}
        {isPro && checkoutState === 'idle' && (
          <div className="upgrade-modal__success">
            <div className="upgrade-modal__success-icon">
              <CheckCircle size={48} weight="fill" />
            </div>
            <h2>You are already Pro!</h2>
            <p>You have an active CareerMate Pro subscription.</p>
            <button className="btn btn--primary" onClick={handleClose}>Close</button>
          </div>
        )}

        {/* Main Upgrade UI */}
        {!isPro && checkoutState === 'idle' && (
          <>
            <div className="upgrade-modal__header">
              <div className="upgrade-modal__icon">
                <Lightning size={28} weight="fill" />
              </div>
              <h2>CareerMate Pro</h2>
              <p>Unlock the full CareerMate experience.</p>
            </div>

            <div className="upgrade-modal__features">
              {features.map((f, i) => (
                <div key={i} className="upgrade-modal__feature">
                  <CheckCircle size={16} weight="fill" />
                  <span>{f}</span>
                </div>
              ))}
            </div>

            <div className="upgrade-modal__plans">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`upgrade-modal__plan ${selectedPlan === plan.id ? 'active' : ''}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  <div className="upgrade-modal__plan-top">
                    <span className="upgrade-modal__plan-name">{plan.name}</span>
                    {plan.savings && <span className="upgrade-modal__plan-badge">{plan.savings}</span>}
                  </div>
                  <div className="upgrade-modal__plan-price">
                    <span className="upgrade-modal__plan-amount">{plan.price}</span>
                    <span className="upgrade-modal__plan-period">{plan.period}</span>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn btn--primary upgrade-modal__cta" onClick={handleUpgrade} disabled={loading}>
              {loading ? <><Spinner size={16} className="spin" /> Processing...</> : 'Upgrade to Pro'}
            </button>

            {error && <p className="upgrade-modal__error">{error}</p>}

            <p className="upgrade-modal__note">Demo mode: No real payment will be charged.</p>
          </>
        )}
      </div>
    </div>
  );
}
