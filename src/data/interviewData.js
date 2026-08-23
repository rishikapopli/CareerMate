export const interviewRoles = [
  'Frontend Developer', 'Java Developer', 'Software Engineer',
  'Data Structures', 'General Technical', 'HR',
];

export const interviewDifficulties = [
  { key: 'beginner', label: 'Beginner', color: 'var(--accent-success)' },
  { key: 'intermediate', label: 'Intermediate', color: 'var(--accent-warning)' },
  { key: 'advanced', label: 'Advanced', color: '#ef4444' },
];

export const interviewTypes = [
  { key: 'technical', label: 'Technical' },
  { key: 'hr', label: 'HR' },
  { key: 'mixed', label: 'Mixed' },
];

export const interviewDurations = [
  { key: '10', label: '10 min' },
  { key: '20', label: '20 min' },
  { key: '30', label: '30 min' },
];

export const interviewSetup = {
  role: 'Frontend Developer',
  difficulty: 'Intermediate',
  type: 'Technical',
  duration: '20 min',
};

export const interviewResults = {
  overallScore: 78,
  technicalKnowledge: 82,
  communication: 74,
  confidence: 70,
  answerQuality: 76,
  areasToImprove: ['System Design', 'Edge Cases', 'Time Management'],
};