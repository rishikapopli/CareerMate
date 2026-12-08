import './AuthInput.css';

export default function AuthInput({ label, error, ...props }) {
  return (
    <div className={`auth-input ${error ? 'auth-input--error' : ''}`}>
      {label && <label className="auth-input__label">{label}</label>}
      <input className="auth-input__field" {...props} />
      {error && <p className="auth-input__error">{error}</p>}
    </div>
  );
}
