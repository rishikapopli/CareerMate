// An arched bookcase: eight books on two shelves, among a few things from the study room.

// Spine colour, lettering colour, height, width
const spines = [
  ['#7046cf', '#fff', 236, 62], ['#c98d6c', '#2c1d33', 222, 56], ['#c9b9f0', '#21183f', 248, 66], ['#8d9d7e', '#1d2417', 228, 54],
  ['#f4ede4', '#3a2466', 244, 64], ['#e6c98b', '#3a2466', 224, 56], ['#9478e5', '#fff', 238, 60], ['#b05c8e', '#fff', 226, 58],
];

function Plant() {
  return (
    <svg className="lp-decor" viewBox="0 0 80 120" aria-hidden="true">
      <path d="M40 80C14 74 8 52 12 34C34 40 44 58 40 80Z" fill="#8d9d7e" />
      <path d="M40 80C64 70 74 46 68 22C46 30 36 56 40 80Z" fill="#6f8264" />
      <path d="M40 82C34 52 36 28 46 8C58 32 54 62 40 82Z" fill="#a3b292" />
      <path d="M20 78H60L54 120H26Z" fill="#f6efe8" />
    </svg>
  );
}

function Trophy() {
  return (
    <svg className="lp-decor" viewBox="0 0 64 90" aria-hidden="true">
      <path d="M16 18Q0 18 4 32Q8 42 22 42M48 18Q64 18 60 32Q56 42 42 42" stroke="#c99a4e" strokeWidth="4" fill="none" />
      <path d="M14 10H50Q50 52 32 58Q14 52 14 10Z" fill="#e6c98b" />
      <path d="M28 56H36V72H28Z" fill="#c99a4e" />
      <path d="M18 72H46L49 90H15Z" fill="#7046cf" />
    </svg>
  );
}

function Mug() {
  return (
    <svg className="lp-decor" viewBox="0 0 60 80" aria-hidden="true">
      <path className="lp-steam" d="M20 30q-6-8 0-15t0-13M34 30q-6-8 0-15t0-13" stroke="#c9b9f0" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M8 40H44V68Q44 80 32 80H20Q8 80 8 68Z" fill="#f6efe8" />
      <path d="M44 46q16 0 12 13t-12 11" stroke="#f6efe8" strokeWidth="5" fill="none" />
      <path d="M8 52H44V60H8Z" fill="#9478e5" />
    </svg>
  );
}

export default function Shelf({ books, selected, onSelect }) {
  const book = (f, i) => {
    const [color, ink, height, width] = spines[i];
    return (
      <button
        key={f.title}
        id={`lp-feature-${i}`}
        type="button"
        role="tab"
        aria-selected={i === selected}
        aria-controls="lp-feature-panel"
        onClick={() => onSelect(i)}
        style={{ '--spine': color, '--ink-on': ink, '--tall': `${height}px`, '--wide': `${width}px` }}
      >
        <f.icon size={22} />
        <span>{f.title}</span>
      </button>
    );
  };

  return (
    <div className="lp-shelf" role="tablist" aria-label="Features">
      <span className="lp-lamp" aria-hidden="true" />
      <div className="lp-row" role="presentation">
        {books.slice(0, 4).map(book)}
        <Plant />
      </div>
      <div className="lp-row" role="presentation">
        <Trophy />
        {books.slice(4).map((f, i) => book(f, i + 4))}
        <Mug />
      </div>
    </div>
  );
}
