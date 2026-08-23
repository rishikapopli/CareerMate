<<<<<<< HEAD
﻿import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressService from '../../services/progressService';
import ScoreRing from '../../components/dashboard/ScoreRing';
import { TrendUp, Clock, Target, Flame, CheckCircle, ArrowRight, WarningCircle } from '@phosphor-icons/react';
import './ProgressPage.css';

export default function ProgressPage() {
  const navigate = useNavigate();
  const stats = ProgressService.getProgressStats();
  const skillBreakdown = ProgressService.getSkillBreakdown();
  const weakAreas = ProgressService.getWeakAreas();
  const strongAreas = ProgressService.getStrongAreas();
  const timeline = ProgressService.getTimelineData();
  const [timeRange, setTimeRange] = useState('7d');

  const readinessScore = Math.round((stats.accuracy + (stats.quizScore || 0)) / 2);

  return (
    <div className="progress-page">
      <div className="progress-page__header">
        <div className="progress-page__header-left">
          <div className="progress-page__header-icon">
            <TrendUp size={24} weight="duotone" />
          </div>
          <div>
            <h1 className="progress-page__title">Progress Analytics</h1>
            <p className="progress-page__subtitle">Understand your preparation and identify where to improve.</p>
          </div>
        </div>
        <div className="progress-page__time-filter">
          {['7d', '30d', '90d'].map((r) => (
            <button key={r} className={`progress-page__pill ${timeRange === r ? 'active' : ''}`} onClick={() => setTimeRange(r)}>
              {r === '7d' ? '7 Days' : r === '30d' ? '30 Days' : '90 Days'}
            </button>
          ))}
        </div>
      </div>

      <div className="progress-page__readiness">
        <div className="progress-page__readiness-ring">
          <ScoreRing score={readinessScore} size={140} />
        </div>
        <div className="progress-page__readiness-info">
          <h3>Interview Readiness</h3>
          <p>Based on your overall performance</p>
          <div className="progress-page__readiness-metrics">
            <div className="progress-page__rm">
              <span className="progress-page__rm-label">Technical</span>
              <span className="progress-page__rm-value">{stats.accuracy}%</span>
            </div>
            <div className="progress-page__rm">
              <span className="progress-page__rm-label">Communication</span>
              <span className="progress-page__rm-value">78%</span>
            </div>
            <div className="progress-page__rm">
              <span className="progress-page__rm-label">Consistency</span>
              <span className="progress-page__rm-value">{stats.practiceTime}h</span>
            </div>
          </div>
        </div>
      </div>

      <div className="progress-page__stats">
        {[
          { icon: <Target size={18} weight="duotone" />, value: stats.questionsAttempted, label: 'Questions Attempted' },
          { icon: <CheckCircle size={18} weight="duotone" />, value: stats.questionsSolved, label: 'Questions Solved' },
          { icon: <TrendUp size={18} weight="duotone" />, value: stats.accuracy + '%', label: 'Accuracy' },
          { icon: <Clock size={18} weight="duotone" />, value: stats.practiceTime + 'h', label: 'Practice Time' },
          { icon: <Flame size={18} weight="duotone" />, value: stats.mockInterviews, label: 'Mock Interviews' },
          { icon: <TrendUp size={18} weight="duotone" />, value: stats.quizScore + '%', label: 'Quiz Score' },
        ].map((s, i) => (
          <div key={i} className="progress-page__stat-card">
            {s.icon}
            <div>
              <span className="progress-page__stat-value">{s.value}</span>
              <span className="progress-page__stat-label">{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="progress-page__two-col">
        <div className="progress-page__chart-card">
          <h3>Performance Over Time</h3>
          <div className="progress-page__chart">
            {timeline.map((day) => (
              <div key={day.day} className="progress-page__bar-row">
                <span className="progress-page__bar-label">{day.day}</span>
                <div className="progress-page__bar-track">
                  <div className="progress-page__bar-fill" style={{ width: `${day.accuracy}%` }} />
                </div>
                <span className="progress-page__bar-value">{day.accuracy}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="progress-page__chart-card">
          <h3>Skill Breakdown</h3>
          <div className="progress-page__chart">
            {skillBreakdown.map((skill) => (
              <div key={skill.skill} className="progress-page__bar-row">
                <span className="progress-page__bar-label">{skill.skill}</span>
                <div className="progress-page__bar-track">
                  <div className="progress-page__bar-fill" style={{ width: `${skill.score}%` }} />
                </div>
                <span className="progress-page__bar-value">{skill.score}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="progress-page__two-col">
        <div className="progress-page__areas-card">
          <h3>Weak Areas</h3>
          <div className="progress-page__areas-list">
            {weakAreas.map((a) => (
              <div key={a.area} className="progress-page__area-item">
                <WarningCircle size={16} weight="duotone" className="progress-page__area-icon--warn" />
                <span className="progress-page__area-name">{a.area}</span>
                <span className="progress-page__area-score">{a.score}%</span>
              </div>
            ))}
          </div>
          <button className="btn btn--secondary" onClick={() => navigate('/dashboard/dsa')}>Practice Weak Areas <ArrowRight size={14} /></button>
        </div>

        <div className="progress-page__areas-card">
          <h3>Strong Areas</h3>
          <div className="progress-page__areas-list">
            {strongAreas.map((a) => (
              <div key={a.area} className="progress-page__area-item">
                <CheckCircle size={16} weight="fill" className="progress-page__area-icon--good" />
                <span className="progress-page__area-name">{a.area}</span>
                <span className="progress-page__area-score">{a.score}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
=======
﻿import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressService from '../../services/progressService';
import ScoreRing from '../../components/dashboard/ScoreRing';
import { TrendUp, Clock, Target, Flame, CheckCircle, ArrowRight, WarningCircle } from '@phosphor-icons/react';
import './ProgressPage.css';

export default function ProgressPage() {
  const navigate = useNavigate();
  const stats = ProgressService.getProgressStats();
  const skillBreakdown = ProgressService.getSkillBreakdown();
  const weakAreas = ProgressService.getWeakAreas();
  const strongAreas = ProgressService.getStrongAreas();
  const timeline = ProgressService.getTimelineData();
  const [timeRange, setTimeRange] = useState('7d');

  const readinessScore = Math.round((stats.accuracy + (stats.quizScore || 0)) / 2);

  return (
    <div className="progress-page">
      <div className="progress-page__header">
        <div className="progress-page__header-left">
          <div className="progress-page__header-icon">
            <TrendUp size={24} weight="duotone" />
          </div>
          <div>
            <h1 className="progress-page__title">Progress Analytics</h1>
            <p className="progress-page__subtitle">Understand your preparation and identify where to improve.</p>
          </div>
        </div>
        <div className="progress-page__time-filter">
          {['7d', '30d', '90d'].map((r) => (
            <button key={r} className={`progress-page__pill ${timeRange === r ? 'active' : ''}`} onClick={() => setTimeRange(r)}>
              {r === '7d' ? '7 Days' : r === '30d' ? '30 Days' : '90 Days'}
            </button>
          ))}
        </div>
      </div>

      <div className="progress-page__readiness">
        <div className="progress-page__readiness-ring">
          <ScoreRing score={readinessScore} size={140} />
        </div>
        <div className="progress-page__readiness-info">
          <h3>Interview Readiness</h3>
          <p>Based on your overall performance</p>
          <div className="progress-page__readiness-metrics">
            <div className="progress-page__rm">
              <span className="progress-page__rm-label">Technical</span>
              <span className="progress-page__rm-value">{stats.accuracy}%</span>
            </div>
            <div className="progress-page__rm">
              <span className="progress-page__rm-label">Communication</span>
              <span className="progress-page__rm-value">78%</span>
            </div>
            <div className="progress-page__rm">
              <span className="progress-page__rm-label">Consistency</span>
              <span className="progress-page__rm-value">{stats.practiceTime}h</span>
            </div>
          </div>
        </div>
      </div>

      <div className="progress-page__stats">
        {[
          { icon: <Target size={18} weight="duotone" />, value: stats.questionsAttempted, label: 'Questions Attempted' },
          { icon: <CheckCircle size={18} weight="duotone" />, value: stats.questionsSolved, label: 'Questions Solved' },
          { icon: <TrendUp size={18} weight="duotone" />, value: stats.accuracy + '%', label: 'Accuracy' },
          { icon: <Clock size={18} weight="duotone" />, value: stats.practiceTime + 'h', label: 'Practice Time' },
          { icon: <Flame size={18} weight="duotone" />, value: stats.mockInterviews, label: 'Mock Interviews' },
          { icon: <TrendUp size={18} weight="duotone" />, value: stats.quizScore + '%', label: 'Quiz Score' },
        ].map((s, i) => (
          <div key={i} className="progress-page__stat-card">
            {s.icon}
            <div>
              <span className="progress-page__stat-value">{s.value}</span>
              <span className="progress-page__stat-label">{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="progress-page__two-col">
        <div className="progress-page__chart-card">
          <h3>Performance Over Time</h3>
          <div className="progress-page__chart">
            {timeline.map((day) => (
              <div key={day.day} className="progress-page__bar-row">
                <span className="progress-page__bar-label">{day.day}</span>
                <div className="progress-page__bar-track">
                  <div className="progress-page__bar-fill" style={{ width: `${day.accuracy}%` }} />
                </div>
                <span className="progress-page__bar-value">{day.accuracy}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="progress-page__chart-card">
          <h3>Skill Breakdown</h3>
          <div className="progress-page__chart">
            {skillBreakdown.map((skill) => (
              <div key={skill.skill} className="progress-page__bar-row">
                <span className="progress-page__bar-label">{skill.skill}</span>
                <div className="progress-page__bar-track">
                  <div className="progress-page__bar-fill" style={{ width: `${skill.score}%` }} />
                </div>
                <span className="progress-page__bar-value">{skill.score}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="progress-page__two-col">
        <div className="progress-page__areas-card">
          <h3>Weak Areas</h3>
          <div className="progress-page__areas-list">
            {weakAreas.map((a) => (
              <div key={a.area} className="progress-page__area-item">
                <WarningCircle size={16} weight="duotone" className="progress-page__area-icon--warn" />
                <span className="progress-page__area-name">{a.area}</span>
                <span className="progress-page__area-score">{a.score}%</span>
              </div>
            ))}
          </div>
          <button className="btn btn--secondary" onClick={() => navigate('/dashboard/dsa')}>Practice Weak Areas <ArrowRight size={14} /></button>
        </div>

        <div className="progress-page__areas-card">
          <h3>Strong Areas</h3>
          <div className="progress-page__areas-list">
            {strongAreas.map((a) => (
              <div key={a.area} className="progress-page__area-item">
                <CheckCircle size={16} weight="fill" className="progress-page__area-icon--good" />
                <span className="progress-page__area-name">{a.area}</span>
                <span className="progress-page__area-score">{a.score}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
<<<<<<< HEAD
>>>>>>> 32b0dc58103200adb28f5fcdf765ba64c0c97a46
}
=======
}
>>>>>>> a3ebac4 (LeaderBoard_1)
