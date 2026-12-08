import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { getDsaProblems, getDsaProgress } from '../../services/dsaService';
import { Head, Filters } from './practiceParts';
import './DsaPage.css';

const levels = [['all', 'All'], ['Easy', 'Easy'], ['Medium', 'Medium'], ['Hard', 'Hard']];
const row = (count, from, step, y) => Array.from({ length: count }, (_, i) => [from + i * step, y]);

// Each topic is drawn as the structure it teaches: node centres and the lines between them
const structures = {
  Arrays: { nodes: row(6, 35, 26, 36), w: 26, h: 26, labels: ['0', '1', '2', '3', '4', '5'], below: true },
  Strings: { nodes: row(6, 35, 26, 36), w: 21, h: 26, r: 8, labels: ['s', 't', 'r', 'i', 'n', 'g'] },
  'Linked Lists': { nodes: row(4, 34, 44, 36), w: 24, h: 20, r: 5, edges: [[0, 1], [1, 2], [2, 3]], arrows: true },
  Trees: { nodes: [[100, 12], [60, 36], [140, 36], [38, 62], [82, 62], [118, 62], [162, 62]], w: 16, h: 16, r: 8, edges: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]] },
  Graphs: { nodes: [[36, 38], [78, 14], [90, 60], [132, 32], [166, 58], [168, 14]], w: 16, h: 16, r: 8, edges: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 5]] },
  'Dynamic Programming': { nodes: [14, 36, 58].flatMap((y) => row(6, 45, 22, y)), w: 19, h: 19, r: 4 },
};

function Structure({ shape, share }) {
  const { nodes, w, h, r = 3, edges = [], arrows, labels, below } = shape;
  const filled = Math.round(share * nodes.length);
  return (
    <svg viewBox="0 0 200 76" aria-hidden="true">
      {edges.map(([a, b]) => {
        const [x1, y1] = nodes[a];
        const [x2, y2] = nodes[b];
        return (
          <g key={`${a}-${b}`} className="dsa-edge">
            <line x1={x1} y1={y1} x2={x2} y2={y2} />
            {arrows && <path d={`M${x2 - w / 2 - 6} ${y2 - 4}l5 4-5 4`} />}
          </g>
        );
      })}
      {nodes.map(([x, y], i) => (
        <g key={i} className={i < filled ? 'dsa-node is-done' : 'dsa-node'}>
          <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={r} />
          {labels && <text x={x} y={below ? y + h / 2 + 12 : y + 4}>{labels[i]}</text>}
        </g>
      ))}
    </svg>
  );
}

export default function DsaPage() {
  const navigate = useNavigate();
  const [problems] = useState(() => getDsaProblems());
  const [progress] = useState(() => getDsaProgress());
  const [filter, setFilter] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [search, setSearch] = useState('');

  const matching = problems.filter(
    (p) => (filter === 'all' || p.topic === filter) && p.title.toLowerCase().includes(search.toLowerCase()),
  );
  const columns = levels.slice(1).map(([name]) => name).filter((name) => difficulty === 'all' || difficulty === name);
  const nothing = !matching.some((p) => columns.includes(p.difficulty));
  const current = problems.find((p) => p.status === 'In Progress');
  const open = (p) => navigate(`/dashboard/dsa/${p.id}`);

  return (
    <div className="practice-page">
      <Head title="DSA Practice" subtitle="Strengthen your problem-solving skills and prepare for technical interviews.">
        <button type="button" className="pr-btn pr-btn--primary" onClick={() => open(current || problems[0])}>
          Continue <ArrowRight size={15} weight="bold" />
        </button>
      </Head>

      <div className="dsa-summary">
        <p>
          You have solved <b>{progress.problemsSolved}</b> problems with <b>{progress.accuracy}%</b> accuracy
          and a <b>{progress.currentStreak} day</b> streak. <b>{progress.completion}%</b> of the set is complete.
        </p>
        <span className="pr-meter"><i style={{ width: `${progress.completion}%` }} /></span>
        <small>Last problem: {current?.title || 'No in-progress problems'}</small>
      </div>

      <section>
        <div className="pr-title">
          <h2>Pick a structure</h2>
          {filter !== 'all' && <button type="button" onClick={() => setFilter('all')}>Show all topics</button>}
        </div>
        <div className="dsa-map">
          {Object.entries(structures).map(([topic, shape]) => {
            const list = problems.filter((p) => p.topic === topic);
            const solved = list.filter((p) => p.status === 'Completed').length;
            return (
              <button key={topic} type="button" aria-pressed={filter === topic} onClick={() => setFilter(filter === topic ? 'all' : topic)}>
                <Structure shape={shape} share={list.length ? solved / list.length : 0} />
                <b>{topic}</b>
                <small>{list.length ? `${solved} of ${list.length} solved` : 'No problems yet'}</small>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <div className="pr-title"><h2>Climb the problems</h2></div>
        <Filters search={search} onSearch={setSearch} difficulty={difficulty} onDifficulty={setDifficulty} levels={levels} />
        {nothing ? (
          <div className="pr-empty">
            <p>No problems found. Try adjusting your filters or search term.</p>
            <button type="button" className="pr-btn" onClick={() => { setDifficulty('all'); setFilter('all'); setSearch(''); }}>Clear All</button>
          </div>
        ) : (
          <div className={`dsa-stairs${columns.length === 1 ? ' dsa-stairs--one' : ''}`}>
            {columns.map((name) => (
              <div key={name} className={`dsa-step dsa-step--${name.toLowerCase()}`}>
                <h3>{name}</h3>
                {matching.filter((p) => p.difficulty === name).map((p) => (
                  <button key={p.id} type="button" className={p.status === 'Completed' ? 'is-done' : ''} onClick={() => open(p)}>
                    <b>{p.title}</b>
                    <small>{p.topic}{p.bestTime !== '—' && `, best ${p.bestTime}`}</small>
                    <span>{p.status}</span>
                    <em>{p.startText !== '—' ? p.startText : 'Review'} <ArrowRight size={12} /></em>
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
