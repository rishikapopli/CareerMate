import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Clock, Lock, Play } from '@phosphor-icons/react';
import ReactService from '../../services/reactService';
import { Head, Filters, QuestionList } from './practiceParts';
import './ReactPage.css';

const levels = [['all', 'All'], ['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']];
// Short symbols for the topic table
const symbols = {
  components: 'Co', props: 'Pr', state: 'St', events: 'Ev',
  usestate: 'uS', useeffect: 'uE', usecontext: 'uC', usereducer: 'uR', usememo: 'uM', usecallback: 'uB',
  'context-api': 'Cx', router: 'Ro', performance: 'Pf', 'code-splitting': 'Cs',
};

export default function ReactPage() {
  const navigate = useNavigate();
  const [learningPath] = useState(() => ReactService.getReactLearningPath());
  const [topicGroups] = useState(() => ReactService.getReactTopicGroups());
  const [questions] = useState(() => ReactService.getReactQuestions());
  const [progress] = useState(() => ReactService.getReactProgress());
  const [challenge] = useState(() => ReactService.getReactChallenge());
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const list = useRef(null);

  const filteredQuestions = questions.filter((q) => {
    const matchesDifficulty = difficulty === 'all' || q.difficulty.toLowerCase() === difficulty;
    const matchesSearch = q.title.toLowerCase().includes(search.toLowerCase());
    return matchesDifficulty && matchesSearch;
  });

  const open = (q) => navigate(`/dashboard/react/${q.id}`);

  return (
    <div className="practice-page react-page">
      <Head title="React Interview Preparation" subtitle="Build stronger React fundamentals and prepare for frontend interviews.">
        <button
          type="button"
          className="pr-btn pr-btn--primary"
          onClick={() => open(questions.find((q) => q.status === 'In Progress') || questions[0])}
        >
          Continue Practice <ArrowRight size={15} weight="bold" />
        </button>
      </Head>

      <section className="react-table">
        <div className="react-core">
          <small>React Readiness</small>
          <strong>Re</strong>
          <b>{progress.readinessScore}%</b>
          <dl>
            {[
              ['Questions Solved', `${progress.questionsSolved} / ${progress.totalQuestions}`],
              ['Accuracy', `${progress.accuracy}%`],
              ['Practice Streak', `${progress.currentStreak} days`],
            ].map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
        <div className="react-elements">
          <h2>Your React elements</h2>
          <p>Each tile fills up as you master the topic.</p>
          {topicGroups.map((group) => (
            <div key={group.name}>
              <h3>{group.name}</h3>
              <ul>
                {group.topics.map((topic) => (
                  <li key={topic.id} style={{ '--done': `${topic.progress}%` }} className={topic.progress ? '' : 'is-empty'}>
                    <small>{topic.progress}%</small>
                    <strong aria-hidden="true">{symbols[topic.id] || topic.name.slice(0, 2)}</strong>
                    <span>{topic.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="react-duo">
        <section>
          <div className="pr-title"><h2>Learning Path</h2></div>
          <ol className="react-road">
            {learningPath.map((step) => (
              <li key={step.id} className={`is-${step.status}`}>
                <span>
                  {step.status === 'completed' ? <Check size={14} weight="bold" />
                    : step.status === 'current' ? <Play size={13} weight="fill" />
                      : <Lock size={13} />}
                </span>
                <b>{step.name}</b>
                {step.status === 'current' && <small>In Progress</small>}
              </li>
            ))}
          </ol>
        </section>

        <div className="react-side">
          <section className="react-weak">
            <div className="pr-title"><h2>Improve These Skills</h2></div>
            {progress.weakAreas.map((area) => (
              <div key={area.name}>
                <span>{area.name}</span>
                <b>{area.score}%</b>
                <span className="pr-meter"><i style={{ width: `${area.score}%` }} /></span>
              </div>
            ))}
            <button
              type="button"
              className="pr-btn"
              onClick={() => { setDifficulty('hard'); list.current.scrollIntoView({ behavior: 'smooth' }); }}
            >
              Practice Weak Areas <ArrowRight size={14} />
            </button>
          </section>

          <section className="react-challenge">
            <small>Frontend Challenge</small>
            <h2>{challenge.title}</h2>
            <p>{challenge.description}</p>
            <p className="react-challenge__meta">
              <span>{challenge.difficulty}</span>
              <span><Clock size={14} /> {challenge.estimatedTime}</span>
            </p>
            <button type="button" className="pr-btn pr-btn--primary">Start Challenge</button>
          </section>
        </div>
      </div>

      <section ref={list} className="pr-anchor">
        <div className="pr-title"><h2>Interview Questions</h2></div>
        <Filters search={search} onSearch={setSearch} difficulty={difficulty} onDifficulty={setDifficulty} levels={levels} />
        <QuestionList questions={filteredQuestions} onOpen={open} />
      </section>
    </div>
  );
}
