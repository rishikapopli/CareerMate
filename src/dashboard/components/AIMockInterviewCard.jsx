import { useState } from 'react';
import { Brain, Play, Gear } from '@phosphor-icons/react';
import './AIMockInterviewCard.css';

const topics = [
  'Mixed (Generalist)',
  'Data Structures & Algorithms',
  'Java Ecosystem',
  'React & Frontend',
  'HR & Behavioral',
  'System Design',
];

const difficulties = ['Easy', 'Medium', 'Hard'];

export default function AIMockInterviewCard() {
  const [topic, setTopic] = useState(topics[0]);
  const [difficulty, setDifficulty] = useState('Medium');

  return (
    <div className="mock-card">
      <div className="mock-card__header">
        <div>
          <h3>Start AI Mock Interview</h3>
          <p>Customize your practice session to target specific areas or simulate a real interview loop.</p>
        </div>
        <div className="mock-card__icon">
          <Brain size={28} weight="duotone" />
        </div>
      </div>

      <div className="mock-card__options">
        <div className="mock-card__field">
          <label>Topic Focus</label>
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            {topics.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="mock-card__field">
          <label>Difficulty Level</label>
          <div className="mock-card__difficulties">
            {difficulties.map((d) => (
              <button
                key={d}
                className={`mock-card__diff ${difficulty === d ? 'active' : ''}`}
                onClick={() => setDifficulty(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mock-card__actions">
        <button className="mock-card__configure">
          <Gear size={16} />
          Configure Settings
        </button>
        <button className="mock-card__start">
          <Play size={16} weight="fill" />
          Start AI Interview
        </button>
      </div>
    </div>
  );
}
