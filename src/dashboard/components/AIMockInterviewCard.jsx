import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Microphone, Play, Gear } from '@phosphor-icons/react';
import './AIMockInterviewCard.css';

// Each topic, and the role and type it means on the interview page
const topics = {
  'Mixed (Generalist)': { role: 'General Technical', type: 'Mixed' },
  'Data Structures & Algorithms': { role: 'Data Structures', type: 'Technical' },
  'Java Ecosystem': { role: 'Java Developer', type: 'Technical' },
  'React & Frontend': { role: 'Frontend Developer', type: 'Technical' },
  'HR & Behavioral': { role: 'HR', type: 'HR' },
  'System Design': { role: 'Software Engineer', type: 'Technical' },
};

const difficulties = { Easy: 'Beginner', Medium: 'Intermediate', Hard: 'Advanced' };

// Heights of the bars in the voice waveform
const wave = [10, 18, 28, 16, 36, 24, 44, 30, 20, 38, 26, 14, 32, 20, 12];

export default function AIMockInterviewCard() {
  const navigate = useNavigate();
  const [topic, setTopic] = useState('Mixed (Generalist)');
  const [difficulty, setDifficulty] = useState('Medium');

  const open = (start) => navigate('/dashboard/interview', {
    state: { start, setup: { ...topics[topic], difficulty: difficulties[difficulty] } },
  });

  return (
    <section className="mock-card">
      <div className="mock-card__intro">
        <p className="mock-card__tag">AI Mock Interview</p>
        <h2>Ready for a mock interview?</h2>
        <p>Build confidence with realistic interview sessions and personalized feedback.</p>
        <div className="mock-card__voice" aria-hidden="true">
          <span><Microphone size={20} weight="fill" /></span>
          {wave.map((height, i) => <i key={i} style={{ height, animationDelay: `${i * 0.09}s` }} />)}
        </div>
      </div>

      <div className="mock-card__setup">
        <label className="mock-card__field">
          <span>Topic Focus</span>
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            {Object.keys(topics).map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>

        <fieldset className="mock-card__field">
          <legend>Difficulty Level</legend>
          <div className="mock-card__difficulties">
            {Object.keys(difficulties).map((d) => (
              <button
                type="button"
                key={d}
                aria-pressed={difficulty === d}
                onClick={() => setDifficulty(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mock-card__actions">
          <button type="button" className="dash-btn dash-btn--quiet" onClick={() => open(false)}>
            <Gear size={16} /> Configure Settings
          </button>
          <button type="button" className="dash-btn dash-btn--primary" onClick={() => open(true)}>
            <Play size={15} weight="fill" /> Start Interview
          </button>
        </div>
      </div>
    </section>
  );
}
