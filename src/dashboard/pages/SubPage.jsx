import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardHeader from '../components/DashboardHeader';
import ComingSoon from './ComingSoon';
import './Dashboard.css';

const pageData = {
  dsa: { title: 'DSA Practice', description: 'Practice Data Structures & Algorithms with AI-powered guidance and adaptive difficulty.' },
  java: { title: 'Java Practice', description: 'Master Java concepts, collections, and ecosystem through interactive practice sessions.' },
  react: { title: 'React Practice', description: 'Sharpen your React skills with hooks, state management, and component patterns.' },
  hr: { title: 'HR Interview', description: 'Practice behavioral questions, STAR method responses, and communication skills.' },
  interview: { title: 'AI Mock Interview', description: 'Simulate real interview conditions with AI-powered questions and instant feedback.' },
  quizzes: { title: 'Quizzes', description: 'Test your knowledge with quick quizzes across all technical and behavioral topics.' },
  resume: { title: 'Resume Analyzer', description: 'Get AI-powered feedback on your resume with ATS scoring and keyword analysis.' },
  progress: { title: 'Progress Analytics', description: 'Track your preparation journey with detailed analytics and performance insights.' },
  leaderboard: { title: 'Leaderboard', description: 'See how you rank against other learners and stay motivated.' },
  settings: { title: 'Settings', description: 'Manage your account, preferences, and notification settings.' },
};

export default function SubPage() {
  const { section } = useParams();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const info = pageData[section] || { title: 'Coming Soon', description: 'This feature is under development.' };

  return (
    <div className="dash-layout">
      <DashboardSidebar collapsed={false} onToggle={() => setSidebarOpen((o) => !o)} />
      {sidebarOpen && (
        <div className="dash-layout__overlay" onClick={() => setSidebarOpen(false)} />
      )}
      <div className="dash-layout__main">
        <DashboardHeader
          onMenuToggle={() => setSidebarOpen((o) => !o)}
          menuOpen={sidebarOpen}
        />
        <main className="dash-layout__content">
          <ComingSoon title={info.title} description={info.description} />
        </main>
      </div>
    </div>
  );
}
