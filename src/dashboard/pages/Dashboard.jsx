import { useState, useEffect } from 'react';
import { useAuth } from '../../auth/AuthContext';
import { getDashboardData, getGreeting } from '../services/dashboardService';
import ProgressChart from '../components/ProgressChart';
import ReadinessScore from '../components/ReadinessScore';
import MetricCards from '../components/MetricCards';
import AIMockInterviewCard from '../components/AIMockInterviewCard';
import SkillAnalysis from '../components/SkillAnalysis';
import AIRecommendations from '../components/AIRecommendations';
import ContinuePreparation from '../components/ContinuePreparation';
import TodaysGoal from '../components/TodaysGoal';
import ResumeHealth from '../components/ResumeHealth';
import RecentActivity from '../components/RecentActivity';
import LeaderboardMini from '../components/LeaderboardMini';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(getDashboardData());
  }, []);

  if (!data) return null;

  const greeting = getGreeting();

  return (
    <div className="dashboard-page">
      <div className="dash-welcome">
        <h1>
          {greeting}, {user?.name?.split(' ')[0] || 'User'}
        </h1>
        <p>Ready to improve your interview readiness?</p>
      </div>

      <div className="dash-metrics-banner">
        <ProgressChart data={data.weeklyProgress} />
        <div className="dash-metrics-banner__center">
          <ReadinessScore score={data.readinessScore} />
        </div>
        <div className="dash-metrics-banner__right">
          <MetricCards data={data} />
        </div>
      </div>

      <div className="dash-grid">
        <div className="dash-grid__left">
          <AIMockInterviewCard />

          <div className="dash-grid__two-col">
            <SkillAnalysis skills={data.skills} />
            <div className="dash-grid__recs">
              <AIRecommendations recommendations={data.recommendations} />
              <ContinuePreparation items={data.continuePreparation} />
            </div>
          </div>
        </div>

        <div className="dash-grid__right">
          <TodaysGoal goal={data.todaysGoal} />
          <ResumeHealth data={data.resumeHealth} />
          <RecentActivity activities={data.recentActivity} />
          <LeaderboardMini leaderboard={data.leaderboard} />
        </div>
      </div>
    </div>
  );
}
