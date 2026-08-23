import './SearchInput.css';

export default function SearchInput({ placeholder = 'Search', onChange, onClear }) {
  return (
    <div className="search-input">
      <input
        type="text"
        placeholder={placeholder}
        onChange={onChange}
        onKeyDown={(e) => e.key === 'Escape' && onClear?.()}
        className="search-input__field"
        aria-label="Search"
      />
      {onClear && (
        <button
          className="search-input__clear-btn"
          onClick={onClear}
          aria-label="Clear search"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
