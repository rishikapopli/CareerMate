import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSubscription } from '../../hooks/useSubscription';
import UpgradeModal from '../../components/subscription/UpgradeModal';
import HrService from '../../services/hrService';
import { ArrowRight, Briefcase, ChatCircle, Clock, Lightbulb, Lightning, Microphone, Sparkle, User, Users } from '@phosphor-icons/react';
import { Head, Figures, QuestionList } from './practiceParts';
import './HrPage.css';

export default function HrPage() {
  const { isPro } = useSubscription();
  const navigate = useNavigate();
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [categories] = useState(() => HrService.getHrCategories());
  const [questions] = useState(() => HrService.getHrQuestions());
  const [progress] = useState(() => HrService.getHrProgress());
  const [practiceModes] = useState(() => HrService.getHrPracticeModes());
  const [featured] = useState(() => HrService.getHrFeaturedQuestion());

  const categoryIcons = { personal: User, behavioral: Users, career: Briefcase, situational: Lightbulb };
  const modeIcons = { quick: Microphone, full: ChatCircle };
  const open = (id) => navigate(`/dashboard/hr/${id}`);

  return (
    <div className="practice-page">
      <Head title="HR Interview Preparation" subtitle="Practice behavioral questions and ace your HR interviews.">
        <button
          type="button"
          className="pr-btn pr-btn--primary"
          onClick={() => open((questions.find((q) => q.status === 'In Progress') || questions[0]).id)}
        >
          Start Practice <ArrowRight size={15} weight="bold" />
        </button>
      </Head>

      <section className="hr-spotlight">
        <small>Featured Question</small>
        <blockquote>{featured.title}</blockquote>
        <p>{featured.category}, {featured.difficulty.toLowerCase()}</p>
        <button type="button" className="pr-btn pr-btn--primary" onClick={() => open(questions[4]?.id)}>
          Practice This <ArrowRight size={14} weight="bold" />
        </button>
      </section>

      <section>
        <div className="pr-title"><h2>Communication Readiness</h2></div>
        <Figures
          items={[
            ['HR Readiness', `${progress.readinessScore}%`],
            ['Confidence', `${progress.confidence}%`],
            ['Clarity', `${progress.clarity}%`],
            ['Structure', `${progress.structure}%`],
            ['Relevance', `${progress.relevance}%`],
          ]}
        />
      </section>

      <section>
        <div className="pr-title"><h2>Question Categories</h2></div>
        <div className="hr-categories">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.id];
            return (
              <div key={cat.id}>
                <h3><Icon size={20} /> {cat.name}</h3>
                <ul>{cat.questions.map((q) => <li key={q}>{q}</li>)}</ul>
                <button type="button" onClick={() => open(questions.find((q) => q.category === cat.id)?.id)}>
                  Practice {cat.name} <ArrowRight size={13} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="pr-title"><h2>Practice Modes</h2></div>
        <ul className="hr-modes">
          {practiceModes.map((mode) => {
            const Icon = modeIcons[mode.id] || Sparkle;
            const locked = mode.premium && !isPro;
            return (
              <li key={mode.id}>
                <Icon size={24} />
                <div>
                  <h3>{mode.name} {locked && <span>Premium</span>}</h3>
                  <p>{mode.description}</p>
                </div>
                <small><Clock size={14} /> {mode.duration}</small>
                {locked ? (
                  <button type="button" className="pr-btn pr-btn--primary" onClick={() => setShowUpgrade(true)}>
                    <Lightning size={14} /> Upgrade to Pro
                  </button>
                ) : (
                  <button type="button" className="pr-btn">Start <ArrowRight size={14} /></button>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <div className="pr-title"><h2>All Questions</h2></div>
        <QuestionList questions={questions} onOpen={(q) => open(q.id)} />
      </section>

      <div className="hr-after">
        <section className="hr-feedback">
          <h2><Sparkle size={20} /> AI Feedback</h2>
          <p>{progress.aiFeedback}</p>
        </section>

        <section>
          <div className="pr-title"><h2>Recent Sessions</h2></div>
          <ul className="hr-sessions">
            {progress.recentSessions.map((session, i) => (
              <li key={i}>
                <span>
                  {session.question}
                  <small>{session.status === 'completed' ? 'Completed' : 'Not completed'}</small>
                </span>
                {session.score && <b>{session.score}%</b>}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <UpgradeModal isOpen={showUpgrade} onClose={() => setShowUpgrade(false)} />
    </div>
  );
}
