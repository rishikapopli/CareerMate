export const hrCategories = [
  { id: 'personal', name: 'Personal', icon: 'user', questions: ['Tell me about yourself', 'Strengths', 'Weaknesses', 'Career Goals'] },
  { id: 'behavioral', name: 'Behavioral', icon: 'users', questions: ['Teamwork', 'Leadership', 'Conflict Resolution', 'Failure'] },
  { id: 'career', name: 'Career', icon: 'briefcase', questions: ['Why This Company?', 'Why Should We Hire You?', 'Where Do You See Yourself?'] },
  { id: 'situational', name: 'Situational', icon: 'lightbulb', questions: ['Problem Solving', 'Decision Making', 'Workplace Scenarios'] },
];

export const hrQuestions = [
  { id: 1, title: 'Tell me about yourself.', category: 'personal', status: 'Completed', startText: '—' },
  { id: 2, title: 'What are your strengths and weaknesses?', category: 'personal', status: 'In Progress', startText: 'Practice Answer' },
  { id: 3, title: 'Describe a teamwork experience.', category: 'behavioral', status: 'Not Started', startText: 'Start' },
  { id: 4, title: 'Tell me about a leadership experience.', category: 'behavioral', status: 'Not Started', startText: 'Start' },
  { id: 5, title: 'How do you handle conflict?', category: 'behavioral', status: 'Not Started', startText: 'Start' },
  { id: 6, title: 'Why do you want to work here?', category: 'career', status: 'Not Started', startText: 'Start' },
  { id: 7, title: 'Describe a time you solved a problem.', category: 'situational', status: 'Not Started', startText: 'Start' },
];

export const hrProgress = {
  readinessScore: 78,
  questionsSolved: 1,
  totalQuestions: 7,
  confidence: 82,
  clarity: 75,
  structure: 79,
  relevance: 81,
  recentSessions: [
    { question: 'Tell me about yourself', status: 'completed', score: 84 },
    { question: 'Strengths & Weaknesses', status: 'completed', score: 76 },
    { question: 'Teamwork Experience', status: 'not_completed', score: null },
  ],
  aiFeedback: 'Your answers are clear, but you can improve the structure by using the STAR method for behavioral questions.',
};

export const hrPracticeModes = [
  { id: 'quick', name: 'Quick Practice', description: '5 questions', duration: '10 minutes', premium: false },
  { id: 'full', name: 'Full HR Interview', description: '20 questions', duration: '30 minutes', premium: false },
  { id: 'ai', name: 'AI HR Interview', description: 'Realistic AI-powered conversation', duration: 'Variable', premium: true },
];

export const hrFeaturedQuestion = {
  title: 'Tell me about a time when you faced a difficult challenge and how you handled it.',
  category: 'Behavioral',
  difficulty: 'Medium',
};
