export default function ConnectionLines() {
  return (
    <svg className="connection-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--accent-primary)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="18%" y1="25%" x2="42%" y2="48%" stroke="url(#lineGrad)" strokeWidth="0.15" className="connection-lines__line connection-lines__line--1" />
      <line x1="82%" y1="25%" x2="58%" y2="48%" stroke="url(#lineGrad)" strokeWidth="0.15" className="connection-lines__line connection-lines__line--2" />
      <line x1="15%" y1="50%" x2="40%" y2="52%" stroke="url(#lineGrad)" strokeWidth="0.15" className="connection-lines__line connection-lines__line--3" />
      <line x1="85%" y1="50%" x2="60%" y2="52%" stroke="url(#lineGrad)" strokeWidth="0.15" className="connection-lines__line connection-lines__line--4" />
      <line x1="20%" y1="72%" x2="43%" y2="58%" stroke="url(#lineGrad)" strokeWidth="0.15" className="connection-lines__line connection-lines__line--5" />
      <line x1="80%" y1="72%" x2="57%" y2="58%" stroke="url(#lineGrad)" strokeWidth="0.15" className="connection-lines__line connection-lines__line--6" />
    </svg>
  );
}
