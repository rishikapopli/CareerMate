import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, FolderOpen, Lightbulb } from '@phosphor-icons/react';
import JavaService from '../../services/javaService';
import { Head, Filters, QuestionList } from './practiceParts';
import './JavaPage.css';

const levels = [['all', 'All'], ['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']];
// Questions use a shorter name than the topic list for these two
const shortNames = { oop: 'OOP', collections: 'Collections' };
const keyOf = (topic) => shortNames[topic.id] || topic.name;

export default function JavaPage() {
  const navigate = useNavigate();
  const [questions] = useState(() => JavaService.getJavaQuestions());
  const [progress] = useState(() => JavaService.getJavaProgress());
  const [topicGroups] = useState(() => JavaService.getJavaTopicGroups());
  const [topics] = useState(() => JavaService.getJavaTopics());
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const [topicFilter, setTopicFilter] = useState('all');

  const filteredQuestions = questions.filter((q) => {
    const matchesDifficulty = difficulty === 'all' || q.difficulty.toLowerCase() === difficulty;
    const matchesTopic = topicFilter === 'all' || q.topic === topicFilter;
    const matchesSearch = q.title.toLowerCase().includes(search.toLowerCase());
    return matchesDifficulty && matchesTopic && matchesSearch;
  });

  const open = (q) => navigate(`/dashboard/java/${q.id}`);
  const inProgress = questions.find((q) => q.status === 'In Progress');
  const topic = topics.find((t) => keyOf(t) === topicFilter);
  const group = topic && topicGroups.find((g) => g.topics.includes(topic.id));

  return (
    <div className="practice-page">
      <Head title="Java Interview Preparation" subtitle="Master Java concepts and prepare for technical interviews.">
        <button type="button" className="pr-btn pr-btn--primary" onClick={() => open(inProgress || questions[0])}>
          Continue Practice <ArrowRight size={15} weight="bold" />
        </button>
      </Head>

      <div className="jv">
        <nav className="jv-tree" aria-label="Java topics">
          <button type="button" aria-pressed={topicFilter === 'all'} onClick={() => setTopicFilter('all')}>All topics</button>
          {topicGroups.map((g) => (
            <div key={g.name}>
              <h3><FolderOpen size={16} weight="duotone" /> {g.name}</h3>
              {g.topics.map((id) => {
                const t = topics.find((item) => item.id === id);
                if (!t) return null;
                return (
                  <button key={id} type="button" aria-pressed={topicFilter === keyOf(t)} onClick={() => setTopicFilter(keyOf(t))}>
                    {t.name}
                    <em>{t.progress}%</em>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <section className="jv-pane">
          <header>
            <small>{topic ? `java / ${group?.name.toLowerCase()}` : 'java'}</small>
            <h2>{topic ? topic.name : 'Question Bank'}</h2>
            {topic && (
              <>
                <p>{topic.description}</p>
                <span className={`pr-level pr-level--${topic.difficulty.toLowerCase()}`}>{topic.difficulty}</span>
                <span className="pr-meter"><i style={{ width: `${topic.progress}%` }} /></span>
              </>
            )}
          </header>

          {!topic && (
            <>
              <div className="jv-resume">
                <div>
                  <small>Continue Java Preparation</small>
                  <b>{progress.continueModule.name}</b>
                  <span>{progress.continueModule.completed} / {progress.continueModule.total} questions completed</span>
                </div>
                <button type="button" className="pr-btn pr-btn--primary" onClick={() => inProgress && open(inProgress)}>
                  Continue <ArrowRight size={15} weight="bold" />
                </button>
              </div>
              <div className="jv-hint">
                <Lightbulb size={18} weight="duotone" />
                <p>{progress.recommendation.message}</p>
                <button type="button" onClick={() => setTopicFilter(progress.recommendation.topic)}>
                  Practice {progress.recommendation.topic}
                </button>
              </div>
            </>
          )}

          <Filters search={search} onSearch={setSearch} difficulty={difficulty} onDifficulty={setDifficulty} levels={levels} />
          <QuestionList questions={filteredQuestions} onOpen={open} />
        </section>

        <dl className="jv-status">
          {[
            ['Java Readiness', `${progress.readinessScore}%`],
            ['Questions Solved', `${progress.questionsSolved} / ${progress.totalQuestions}`],
            ['Accuracy', `${progress.accuracy}%`],
            ['Practice Streak', `${progress.practiceStreak} days`],
          ].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
