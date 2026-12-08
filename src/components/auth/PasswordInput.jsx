import { useState } from 'react';
import { Eye, EyeSlash } from '@phosphor-icons/react';
import './PasswordInput.css';

export default function PasswordInput({ label, error, ...props }) {
  const [show, setShow] = useState(false);

  return (
    <div className={`password-input ${error ? 'password-input--error' : ''}`}>
      {label && <label className="password-input__label">{label}</label>}
      <div className="password-input__wrap">
        <input
          className="password-input__field"
          type={show ? 'text' : 'password'}
          {...props}
        />
        <button
          type="button"
          className="password-input__toggle"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? 'Hide password' : 'Show password'}
          tabIndex={-1}
        >
          {show ? <EyeSlash size={18} weight="duotone" /> : <Eye size={18} weight="duotone" />}
        </button>
      </div>
      {error && <p className="password-input__error">{error}</p>}
    </div>
  );
}
