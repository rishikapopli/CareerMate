import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../auth/AuthContext';
import { getDashboardData, getGreeting } from '../services/dashboardService';
import WelcomeHeader from '../components/WelcomeHeader';
import ProgressChart from '../components/ProgressChart';
import MetricCards from '../components/MetricCards';
import AIMockInterviewCard from '../components/AIMockInterviewCard';
import SkillAnalysis from '../components/SkillAnalysis';
import AIRecommendations from '../components/AIRecommendations';
import ContinuePreparation from '../components/ContinuePreparation';
import TodaysGoal from '../components/TodaysGoal';
import ResumeHealth from '../components/ResumeHealth';
import RecentActivity from '../components/RecentActivity';
import Achievements from '../components/Achievements';
import LeaderboardMini from '../components/LeaderboardMini';
import './Dashboard.css';

// A section that eases in as it is scrolled to
function Block({ children, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const { hash, key } = useLocation();
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(getDashboardData());
  }, []);

  // "My Practice" in the sidebar points at a section of this page
  useEffect(() => {
    if (!data) return;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [data, hash, key]);

  if (!data) return null;

  return (
    <div className="dashboard-page">
      <Block className="overview">
        <WelcomeHeader
          greeting={getGreeting()}
          name={user?.name?.split(' ')[0] || 'User'}
          score={data.readinessScore}
          next={data.continuePreparation[0]}
        />
        <MetricCards data={data} />
      </Block>

      <Block><AIMockInterviewCard /></Block>

      <Block><ProgressChart data={data.weeklyProgress} accuracy={data.accuracy} /></Block>

      <Block className="dash-row dash-row--mission">
        <TodaysGoal goal={data.todaysGoal} streak={data.currentStreak} />
        <SkillAnalysis skills={data.skills} />
      </Block>

      <Block className="dash-row dash-row--practice" id="practice">
        <ContinuePreparation items={data.continuePreparation} />
        <AIRecommendations recommendations={data.recommendations} />
      </Block>

      <Block className="dash-row dash-row--activity">
        <RecentActivity activities={data.recentActivity} />
        <Achievements
          xp={data.xp}
          streak={data.currentStreak}
          leaderboard={data.leaderboard}
          activities={data.recentActivity}
        />
      </Block>

      <Block className="dash-row dash-row--career">
        <ResumeHealth data={data.resumeHealth} />
        <LeaderboardMini leaderboard={data.leaderboard} />
      </Block>
    </div>
  );
}
