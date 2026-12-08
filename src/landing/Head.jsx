import Reveal from './Reveal';

export default function Head({ label, title, highlight, children, center }) {
  return (
    <Reveal className={`lp-head${center ? ' lp-head--center' : ''}`}>
      <span className="lp-kicker">{label}</span>
      <h2>{title} <em>{highlight}</em></h2>
      {children && <p>{children}</p>}
    </Reveal>
  );
}
