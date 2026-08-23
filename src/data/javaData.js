export const javaTopics = [
  { id: 'core', name: 'Core Java', description: 'Syntax, data types, and fundamentals', progress: 85, difficulty: 'Beginner', icon: 'coffee' },
  { id: 'oop', name: 'Object-Oriented Programming', description: 'Classes, objects, inheritance, polymorphism', progress: 72, difficulty: 'Intermediate', icon: 'tree-structure' },
  { id: 'collections', name: 'Collections Framework', description: 'List, Set, Map, and Generics', progress: 45, difficulty: 'Intermediate', icon: 'list' },
  { id: 'exceptions', name: 'Exception Handling', description: 'Try-catch, custom exceptions, best practices', progress: 80, difficulty: 'Beginner', icon: 'warning' },
  { id: 'multithreading', name: 'Multithreading', description: 'Threads, synchronization, concurrency', progress: 30, difficulty: 'Advanced', icon: 'arrows-clockwise' },
  { id: 'streams', name: 'Streams & Lambdas', description: 'Functional programming, Stream API, lambdas', progress: 55, difficulty: 'Intermediate', icon: 'lightning' },
  { id: 'io', name: 'File I/O', description: 'File handling, serialization, NIO', progress: 60, difficulty: 'Intermediate', icon: 'file-text' },
  { id: 'design', name: 'Design Patterns', description: 'Singleton, Factory, Observer, Strategy', progress: 20, difficulty: 'Advanced', icon: 'puzzle-piece' },
];

export const javaTopicGroups = [
  {
    name: 'Fundamentals',
    topics: ['core', 'oop', 'exceptions'],
  },
  {
    name: 'Data Structures',
    topics: ['collections', 'streams'],
  },
  {
    name: 'Advanced',
    topics: ['multithreading', 'io', 'design'],
  },
];

export const javaQuestions = [
  { id: 1, title: 'Class and Object Basics', difficulty: 'Easy', topic: 'Core Java', status: 'Completed', startText: '—' },
  { id: 2, title: 'Inheritance and Polymorphism', difficulty: 'Medium', topic: 'OOP', status: 'In Progress', startText: 'Continue' },
  { id: 3, title: 'Interface Implementation', difficulty: 'Medium', topic: 'OOP', status: 'Not Started', startText: 'Start' },
  { id: 4, title: 'Exception Handling Basics', difficulty: 'Easy', topic: 'Exception Handling', status: 'Completed', startText: '—' },
  { id: 5, title: 'Collection Framework - List & Set', difficulty: 'Medium', topic: 'Collections', status: 'Not Started', startText: 'Start' },
  { id: 6, title: 'HashMap Deep Dive', difficulty: 'Hard', topic: 'Collections', status: 'Not Started', startText: 'Start' },
  { id: 7, title: 'Lambda Expressions', difficulty: 'Medium', topic: 'Streams & Lambdas', status: 'In Progress', startText: 'Continue' },
  { id: 8, title: 'Thread Lifecycle', difficulty: 'Medium', topic: 'Multithreading', status: 'Not Started', startText: 'Start' },
  { id: 9, title: 'File Reader & Writer', difficulty: 'Easy', topic: 'File I/O', status: 'Completed', startText: '—' },
  { id: 10, title: 'Singleton Pattern', difficulty: 'Hard', topic: 'Design Patterns', status: 'Not Started', startText: 'Start' },
];

export const javaProgress = {
  readinessScore: 72,
  questionsSolved: 4,
  totalQuestions: 10,
  accuracy: 76,
  practiceStreak: 7,
  weakTopics: ['Collections', 'Multithreading'],
  lastPracticed: '2 hours ago',
  continueModule: {
    name: 'Collections Framework - List & Set',
    completed: 3,
    total: 8,
  },
  recommendation: {
    message: 'Your accuracy in Collections is below your Java average.',
    topic: 'Collections',
  },
};
