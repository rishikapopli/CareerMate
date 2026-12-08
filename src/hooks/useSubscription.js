import { useState, useEffect, useCallback } from 'react';
import { getSubscriptionStatus, createCheckoutSession, verifyPayment, cancelSubscription } from '../services/subscriptionService';

export function useSubscription() {
  const [subscription, setSubscription] = useState(() => getSubscriptionStatus());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setSubscription(getSubscriptionStatus());
  }, []);

  const refresh = useCallback(() => {
    setSubscription(getSubscriptionStatus());
  }, []);

  const upgrade = useCallback(async (planId) => {
    setLoading(true);
    setError(null);
    try {
      const checkout = await createCheckoutSession(planId);
      if (!checkout.success) {
        setError(checkout.error);
        setLoading(false);
        return { success: false, error: checkout.error };
      }
      const result = await verifyPayment(checkout.sessionId, planId);
      if (!result.success) {
        setError(result.error);
        setLoading(false);
        return { success: false, error: result.error };
      }
      setSubscription(result.subscription);
      setLoading(false);
      return { success: true, subscription: result.subscription };
    } catch (err) {
      setError('An unexpected error occurred.');
      setLoading(false);
      return { success: false, error: 'An unexpected error occurred.' };
    }
  }, []);

  const cancel = useCallback(() => {
    const result = cancelSubscription();
    if (result.success) {
      setSubscription(result.subscription);
    }
    return result;
  }, []);

  return {
    ...subscription,
    isPro: subscription.isPro,
    loading,
    error,
    upgrade,
    cancel,
    refresh,
  };
}
