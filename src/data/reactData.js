export const reactLearningPath = [
  { id: 'fundamentals', name: 'React Fundamentals', status: 'completed' },
  { id: 'components', name: 'Components & Props', status: 'completed' },
  { id: 'state', name: 'State & Events', status: 'completed' },
  { id: 'hooks', name: 'Hooks Deep Dive', status: 'current' },
  { id: 'context', name: 'Context API', status: 'locked' },
  { id: 'router', name: 'React Router', status: 'locked' },
  { id: 'performance', name: 'Performance', status: 'locked' },
  { id: 'advanced', name: 'Advanced Patterns', status: 'locked' },
];

export const reactTopicGroups = [
  {
    name: 'Fundamentals',
    topics: [
      { id: 'components', name: 'Components', progress: 90 },
      { id: 'props', name: 'Props', progress: 85 },
      { id: 'state', name: 'State', progress: 80 },
      { id: 'events', name: 'Events', progress: 75 },
    ],
  },
  {
    name: 'Hooks',
    topics: [
      { id: 'usestate', name: 'useState', progress: 90 },
      { id: 'useeffect', name: 'useEffect', progress: 80 },
      { id: 'usecontext', name: 'useContext', progress: 60 },
      { id: 'usereducer', name: 'useReducer', progress: 45 },
      { id: 'usememo', name: 'useMemo', progress: 35 },
      { id: 'usecallback', name: 'useCallback', progress: 30 },
    ],
  },
  {
    name: 'Advanced',
    topics: [
      { id: 'context-api', name: 'Context API', progress: 55 },
      { id: 'router', name: 'React Router', progress: 0 },
      { id: 'performance', name: 'Performance', progress: 0 },
      { id: 'code-splitting', name: 'Code Splitting', progress: 0 },
    ],
  },
];

export const reactQuestions = [
  { id: 1, title: 'Component Props', difficulty: 'Easy', topic: 'Props', status: 'Completed', startText: '—' },
  { id: 2, title: 'useState Hook', difficulty: 'Easy', topic: 'Hooks', status: 'Completed', startText: '—' },
  { id: 3, title: 'Custom Hook Pattern', difficulty: 'Medium', topic: 'Hooks', status: 'Not Started', startText: 'Start' },
  { id: 4, title: 'Context API Provider', difficulty: 'Medium', topic: 'Context API', status: 'In Progress', startText: 'Continue' },
  { id: 5, title: 'useMemo Optimization', difficulty: 'Hard', topic: 'Performance', status: 'Not Started', startText: 'Start' },
  { id: 6, title: 'useReducer vs useState', difficulty: 'Medium', topic: 'Hooks', status: 'Not Started', startText: 'Start' },
  { id: 7, title: 'Conditional Rendering', difficulty: 'Easy', topic: 'Components', status: 'Completed', startText: '—' },
  { id: 8, title: 'List Rendering with Keys', difficulty: 'Easy', topic: 'Components', status: 'Completed', startText: '—' },
];

export const reactProgress = {
  readinessScore: 84,
  questionsSolved: 4,
  totalQuestions: 8,
  accuracy: 88,
  practiceStreak: 5,
  weakTopics: ['useMemo', 'useCallback'],
  lastPracticed: '1 hour ago',
  practiceTime: '3.5h',
  currentStreak: 5,
  weakAreas: [
    { name: 'useReducer', score: 45 },
    { name: 'useMemo', score: 35 },
    { name: 'useCallback', score: 30 },
  ],
};

export const reactChallenge = {
  title: 'Build a Reusable React Hook',
  description: 'Create a custom hook that manages form state with validation.',
  difficulty: 'Intermediate',
  estimatedTime: '30 min',
};
