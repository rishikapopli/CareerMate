import './PasswordStrength.css';

function getStrength(password) {
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (score <= 1) return { level: 0, label: 'Weak', color: '#ef4444' };
  if (score <= 2) return { level: 1, label: 'Fair', color: '#f59e0b' };
  if (score <= 3) return { level: 2, label: 'Good', color: '#eab308' };
  if (score <= 4) return { level: 3, label: 'Strong', color: '#22c55e' };
  return { level: 4, label: 'Very Strong', color: '#22c55e' };
}

export default function PasswordStrength({ password }) {
  if (!password) return null;
  const { level, label, color } = getStrength(password);

  return (
    <div className="password-strength" role="status" aria-label={`Password strength: ${label}`}>
      <div className="password-strength__bars">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`password-strength__bar ${i <= level ? 'password-strength__bar--active' : ''}`}
            style={{ '--bar-color': color }}
          />
        ))}
      </div>
      <span className="password-strength__label" style={{ color }}>{label}</span>
    </div>
  );
}
