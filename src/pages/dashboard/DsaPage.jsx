import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import MetricCard from '../../components/dashboard/MetricCard';
import EmptyState from '../../components/dashboard/EmptyState';
import FilterTabs from '../../components/dashboard/FilterTabs';
import QuestionCard from '../../components/dashboard/QuestionCard';
import SearchInput from '../../components/dashboard/SearchInput';
import PageHeader from '../../components/dashboard/PageHeader';
import { getDsaProblems, getDsaProgress } from '../../services/dsaService';
import './DsaPage.css';

export default function DsaPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [problems, setProblems] = useState(() => getDsaProblems());
  const [progress, setProgress] = useState(() => getDsaProgress());
  const [filter, setFilter] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [search, setSearch] = useState('');

  const filteredProblems = problems.filter((p) => {
    const matchesDifficulty = difficulty === 'all' || p.difficulty === difficulty;
    const matchesTopic = filter === 'all' || p.topic === filter;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchesDifficulty && matchesTopic && matchesSearch;
  });

  return (
    <div className="dsa-page">
      <PageHeader
        title="DSA Practice"
        subtitle="Strengthen your problem-solving skills and prepare for technical interviews."
      />

      <div className="dsa-page__filters">
        <FilterTabs
          tabs={['Easy', 'Medium', 'Hard']}
          activeTab={difficulty}
          onTabClick={setDifficulty}
        />
        <FilterTabs
          tabs={['Arrays', 'Strings', 'Linked Lists', 'Trees', 'Graphs', 'Dynamic Programming']}
          activeTab={filter}
          onTabClick={setFilter}
        />
        <SearchInput
          placeholder="Search problems..."
          onChange={(e) => setSearch(e.target.value)}
          onClear={() => setSearch('')}
        />
      </div>

      <div className="dsa-page__content">
        <div className="dsa-page__problems">
          {filteredProblems.length === 0 ? (
            <EmptyState
              title="No problems found"
              description="Try adjusting your filters or search term."
              buttonText="Clear All"
              onButtonClick={() => { setDifficulty('all'); setFilter('all'); setSearch(''); }}
            />
          ) : (
            <div className="dsa-page__problem-list">
              {filteredProblems.map((problem) => (
                <QuestionCard
                  key={problem.id}
                  problem={problem}
                  onStart={() => navigate(`/dashboard/dsa/${problem.id}`)}
                  isCompleted={problem.status === 'Completed'}
                />
              ))}
            </div>
          )}
        </div>

        <div className="dsa-page__sidebar">
          <div className="dsa-page__progress">
            <h3>Your Progress</h3>
            <MetricCard title="Problems Solved" value={progress.problemsSolved} />
            <MetricCard title="Accuracy" value={`${progress.accuracy}%`} />
            <MetricCard title="Current Streak" value={`${progress.currentStreak} days`} />
            <MetricCard title="Completion" value={`${progress.completion}%`} />
          </div>

          <div className="dsa-page__continue">
            <h3>Continue Practice</h3>
            <p>Last problem: {problems.find(p => p.status === 'In Progress')?.title || 'No in-progress problems'}</p>
            <button className="btn btn--primary" onClick={() => {
              const next = problems.find(p => p.status === 'In Progress') || problems[0];
              if (next) navigate(`/dashboard/dsa/${next.id}`);
            }}>Continue</button>
          </div>
        </div>
      </div>
    </div>
  );
}
