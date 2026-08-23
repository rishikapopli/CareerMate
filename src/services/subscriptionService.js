const SUBSCRIPTION_KEY = 'careermate_subscription';
const DEMO_MODE = import.meta.env.VITE_ENABLE_DEMO_SUBSCRIPTION === 'true' || true;

const PLANS = {
  free: { id: 'free', name: 'Free', price: 0, period: null, features: [] },
  pro_monthly: { id: 'pro_monthly', name: 'CareerMate Pro', price: 299, period: 'month', features: [
    'Unlimited AI Mock Interviews',
    'Advanced Resume Analysis',
    'Detailed Progress Analytics',
    'Premium Interview Questions',
    'Advanced AI Feedback',
    'Priority Support',
  ]},
  pro_yearly: { id: 'pro_yearly', name: 'CareerMate Pro', price: 1999, period: 'year', features: [
    'Unlimited AI Mock Interviews',
    'Advanced Resume Analysis',
    'Detailed Progress Analytics',
    'Premium Interview Questions',
    'Advanced AI Feedback',
    'Priority Support',
    'Save 44% vs Monthly',
  ]},
};

function getSubscription() {
  try {
    const raw = localStorage.getItem(SUBSCRIPTION_KEY);
    return raw ? JSON.parse(raw) : { plan: 'free', status: 'inactive', subscribedAt: null, expiresAt: null };
  } catch {
    return { plan: 'free', status: 'inactive', subscribedAt: null, expiresAt: null };
  }
}

function saveSubscription(sub) {
  localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(sub));
}

export function getSubscriptionStatus() {
  const sub = getSubscription();
  if (sub.plan === 'free') return { ...sub, isPro: false };
  if (sub.expiresAt && new Date(sub.expiresAt) < new Date()) {
    const expired = { plan: 'free', status: 'expired', subscribedAt: sub.subscribedAt, expiresAt: sub.expiresAt };
    saveSubscription(expired);
    return { ...expired, isPro: false };
  }
  return { ...sub, isPro: sub.plan !== 'free' && sub.status === 'active' };
}

export function getPlans() {
  return Object.values(PLANS);
}

export function getPlan(planId) {
  return PLANS[planId] || PLANS.free;
}

export async function createCheckoutSession(planId) {
  if (!PLANS[planId]) {
    return { success: false, error: 'Invalid plan selected.' };
  }
  if (planId === 'free') {
    return { success: false, error: 'You are already on the free plan.' };
  }
  if (DEMO_MODE) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, checkoutUrl: null, sessionId: 'demo_' + Date.now() });
      }, 800);
    });
  }
  return { success: false, error: 'Payment integration not configured. Please set up a payment provider.' };
}

export async function verifyPayment(sessionId, planId) {
  if (!PLANS[planId]) {
    return { success: false, error: 'Invalid plan.' };
  }
  if (DEMO_MODE && sessionId?.startsWith('demo_')) {
    const now = new Date();
    const expires = new Date(now);
    if (planId === 'pro_yearly') {
      expires.setFullYear(expires.getFullYear() + 1);
    } else {
      expires.setMonth(expires.getMonth() + 1);
    }
    const sub = {
      plan: planId,
      status: 'active',
      subscribedAt: now.toISOString(),
      expiresAt: expires.toISOString(),
    };
    saveSubscription(sub);
    return { success: true, subscription: { ...sub, isPro: true } };
  }
  return { success: false, error: 'Payment verification failed.' };
}

export function cancelSubscription() {
  const sub = getSubscription();
  if (sub.plan === 'free') {
    return { success: false, error: 'No active subscription to cancel.' };
  }
  const cancelled = { ...sub, status: 'cancelled' };
  saveSubscription(cancelled);
  return { success: true, subscription: { ...cancelled, isPro: false } };
}

export function isProFeature(feature) {
  const proFeatures = {
    'ai-mock-interview': true,
    'advanced-resume': true,
    'hr-ai-interview': true,
  };
  return !!proFeatures[feature];
}

export default {
  getSubscriptionStatus,
  getPlans,
  getPlan,
  createCheckoutSession,
  verifyPayment,
  cancelSubscription,
  isProFeature,
};
