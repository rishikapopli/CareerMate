import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import PasswordInput from '../components/auth/PasswordInput';
import PasswordStrength from '../components/auth/PasswordStrength';
import AuthButton from '../components/auth/AuthButton';
import SocialAuthButton from '../components/auth/SocialAuthButton';
import './Signup.css';

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Please enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (!form.confirm) errs.confirm = 'Please confirm your password';
    else if (form.password !== form.confirm) errs.confirm = 'Passwords do not match';
    if (!agreed) errs.agree = 'You must agree to the terms';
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

    const result = signup(form.name.trim(), form.email, form.password);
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
      name={form.name}
      steps={[
        Boolean(form.name.trim()),
        /\S+@\S+\.\S+/.test(form.email),
        form.password.length >= 6,
        Boolean(form.confirm) && form.confirm === form.password,
        agreed,
      ]}
    >
      <div className="signup">
        <div className="signup__header">
          <h1 className="signup__title">Create your account</h1>
          <p className="signup__subtitle">Start your AI-powered interview preparation</p>
        </div>

        <div className="signup__social">
          <SocialAuthButton>Continue with Google</SocialAuthButton>
        </div>

        <div className="signup__divider">
          <span>or sign up with email</span>
        </div>

        {serverError && (
          <div className="signup__error" role="alert">
            {serverError}
          </div>
        )}

        <form className="signup__form" onSubmit={handleSubmit} noValidate>
          <AuthInput
            label="Full Name"
            type="text"
            placeholder="John Doe"
            value={form.name}
            onChange={handleChange('name')}
            error={errors.name}
            autoComplete="name"
          />

          <AuthInput
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange('email')}
            error={errors.email}
            autoComplete="email"
          />

          <div className="signup__password-field">
            <PasswordInput
              label="Password"
              placeholder="Create a strong password"
              value={form.password}
              onChange={handleChange('password')}
              error={errors.password}
              autoComplete="new-password"
            />
            <PasswordStrength password={form.password} />
          </div>

          <PasswordInput
            label="Confirm Password"
            placeholder="Confirm your password"
            value={form.confirm}
            onChange={handleChange('confirm')}
            error={errors.confirm}
            autoComplete="new-password"
          />

          <label className={`signup__agree ${errors.agree ? 'signup__agree--error' : ''}`}>
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (errors.agree) setErrors((er) => ({ ...er, agree: '' }));
              }}
            />
            <span>
              I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
            </span>
          </label>

          {errors.agree && <p className="signup__agree-error">{errors.agree}</p>}

          <AuthButton type="submit" loading={loading}>
            Create Account
          </AuthButton>
        </form>

        <p className="signup__alt">
          Already have an account?{' '}
          <Link to="/login" className="signup__link">Sign in</Link>
        </p>
      </div>
    </AuthLayout>
  );
}
