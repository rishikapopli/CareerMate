const STORAGE_KEY = 'careermate_dashboard';

const defaultData = {
  readinessScore: 78,
  questionsAttempted: 452,
  accuracy: 84,
  practiceTime: 12,
  currentStreak: 5,
  xp: 4250,
  weeklyProgress: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    questions: [18, 24, 12, 30, 22, 8, 15],
    accuracy: [75, 82, 70, 88, 85, 60, 78],
    time: [45, 60, 30, 75, 55, 20, 40],
  },
  skills: [
    { name: 'DSA', score: 82 },
    { name: 'Java', score: 88 },
    { name: 'React', score: 64 },
    { name: 'HR Interview', score: 71 },
    { name: 'Communication', score: 68 },
    { name: 'Problem Solving', score: 84 },
  ],
  recommendations: [
    {
      id: 1,
      type: 'warning',
      title: 'React accuracy dropped',
      message: 'Your React accuracy is below average. Focus on React Hooks & Context API.',
      trend: 'down',
      trendValue: '12%',
    },
    {
      id: 2,
      type: 'tip',
      title: 'Practice Binary Trees',
      message: 'Based on your recent DSA performance, binary trees need more practice.',
      trend: null,
      trendValue: null,
    },
  ],
  continuePreparation: [
    {
      id: 1,
      module: 'DSA: Sliding Window Technique',
      progress: 65,
      moduleNumber: 4,
      totalModules: 12,
      lastPracticed: null,
    },
    {
      id: 2,
      module: 'Java Collections & HashMap',
      progress: 45,
      moduleNumber: null,
      totalModules: null,
      lastPracticed: '2 hours ago',
    },
  ],
  todaysGoal: {
    label: 'Solve DSA Questions',
    current: 12,
    target: 20,
    xpReward: 250,
    resetsIn: '8h',
  },
  resumeHealth: {
    analyzed: true,
    atsScore: 82,
    items: [
      { type: 'success', text: 'Good active voice usage' },
      { type: 'warning', text: "Missing 'Redux' keyword" },
      { type: 'tip', text: 'Quantify 2 more achievements' },
    ],
  },
  recentActivity: [
    { id: 1, icon: 'check', title: 'Completed DSA practice', detail: 'Sliding Window - 15/20', time: '1h ago', colorClass: 'success' },
    { id: 2, icon: 'brain', title: 'AI Mock Interview', detail: 'Score: 84/100', time: '3h ago', colorClass: 'primary' },
    { id: 3, icon: 'quiz', title: 'Finished React quiz', detail: '8/10 correct', time: '5h ago', colorClass: 'accent' },
    { id: 4, icon: 'trophy', title: 'Achieved 5-day streak', detail: '+100 XP', time: '1d ago', colorClass: 'warning' },
  ],
  leaderboard: [
    { rank: 1, name: 'Alex Chen', xp: 21500, streak: 14 },
    { rank: 2, name: 'Sarah Jenkins', xp: 18240, streak: 10 },
    { rank: 3, name: 'David Kumar', xp: 16890, streak: 8 },
    { rank: 4, name: 'You', xp: 4250, streak: 5, isCurrentUser: true },
    { rank: 5, name: 'Jane Doe', xp: 4120, streak: 3 },
  ],
};

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      return { ...defaultData, ...saved };
    }
  } catch {}
  return { ...defaultData };
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function getDashboardData() {
  return loadData();
}

export function updateReadiness(score) {
  const data = loadData();
  data.readinessScore = Math.min(100, Math.max(0, score));
  saveData(data);
  return data;
}

export function incrementQuestions(count = 1) {
  const data = loadData();
  data.questionsAttempted += count;
  saveData(data);
  return data;
}

export function addActivity(activity) {
  const data = loadData();
  data.recentActivity.unshift({
    id: Date.now(),
    time: 'Just now',
    ...activity,
  });
  if (data.recentActivity.length > 10) {
    data.recentActivity = data.recentActivity.slice(0, 10);
  }
  saveData(data);
  return data;
}

export function updateGoalProgress(amount) {
  const data = loadData();
  data.todaysGoal.current = Math.min(data.todaysGoal.target, data.todaysGoal.current + amount);
  saveData(data);
  return data;
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}
