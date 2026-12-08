import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import PasswordInput from '../components/auth/PasswordInput';
import AuthButton from '../components/auth/AuthButton';
import SocialAuthButton from '../components/auth/SocialAuthButton';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Please enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);

    await new Promise((r) => setTimeout(r, 800));

    const result = login(form.email, form.password);
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setServerError(result.error);
    }
  };

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: '' }));
  };

  return (
    <AuthLayout
      name={form.email.split('@')[0]}
      steps={[/\S+@\S+\.\S+/.test(form.email), Boolean(form.password)]}
    >
      <div className="login">
        <div className="login__header">
          <h1 className="login__title">Welcome back</h1>
          <p className="login__subtitle">Sign in to continue your preparation</p>
        </div>

        <div className="login__social">
          <SocialAuthButton>Continue with Google</SocialAuthButton>
        </div>

        <div className="login__divider">
          <span>or sign in with email</span>
        </div>

        {serverError && (
          <div className="login__error" role="alert">
            {serverError}
          </div>
        )}

        <form className="login__form" onSubmit={handleSubmit} noValidate>
          <AuthInput
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange('email')}
            error={errors.email}
            autoComplete="email"
          />

          <PasswordInput
            label="Password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange('password')}
            error={errors.password}
            autoComplete="current-password"
          />

          <div className="login__options">
            <label className="login__remember">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <a href="#" className="login__forgot">Forgot password?</a>
          </div>

          <AuthButton type="submit" loading={loading}>
            Sign In
          </AuthButton>
        </form>

        <p className="login__alt">
          Don't have an account?{' '}
          <Link to="/signup" className="login__link">Create one</Link>
        </p>
      </div>
    </AuthLayout>
  );
}
