import './AuthButton.css';

export default function AuthButton({ children, loading, ...props }) {
  return (
    <button className="auth-button" disabled={loading} {...props}>
      {loading ? (
        <span className="auth-button__spinner" aria-label="Loading" />
      ) : (
        children
      )}
    </button>
  );
}
