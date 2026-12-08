import { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, signupUser, logoutUser, getCurrentUser } from './authService';
import { getSubscriptionStatus } from '../services/subscriptionService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem('careermate-theme') || 'dark');
  const [subscription, setSubscription] = useState(() => getSubscriptionStatus());

  useEffect(() => {
    const saved = getCurrentUser();
    if (saved) setUser(saved);
    setLoading(false);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('careermate-theme', theme);
  }, [theme]);

  useEffect(() => {
    setSubscription(getSubscriptionStatus());
  }, [user]);

  const login = (email, password) => {
    const result = loginUser(email, password);
    if (result.success) {
      setUser(result.user);
      setSubscription(getSubscriptionStatus());
    }
    return result;
  };

  const signup = (name, email, password) => {
    const result = signupUser(name, email, password);
    if (result.success) {
      setUser(result.user);
      setSubscription(getSubscriptionStatus());
    }
    return result;
  };

  const logout = () => {
    logoutUser();
    setUser(null);
    setSubscription(getSubscriptionStatus());
  };

  const refreshSubscription = () => {
    setSubscription(getSubscriptionStatus());
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      signup,
      logout,
      isAuthenticated: !!user,
      theme,
      setTheme,
      subscription,
      isPro: subscription.isPro,
      refreshSubscription,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
