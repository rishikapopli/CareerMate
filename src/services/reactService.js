import { reactLearningPath, reactTopicGroups, reactQuestions, reactProgress, reactChallenge } from '../data/reactData';

export function getReactLearningPath() {
  return reactLearningPath;
}

export function getReactTopicGroups() {
  return reactTopicGroups;
}

export function getReactQuestions() {
  return reactQuestions;
}

export function getReactProgress() {
  return reactProgress;
}

export function getReactChallenge() {
  return reactChallenge;
}

export function getReactTopics() {
  const groups = reactTopicGroups;
  return groups.flatMap(g => g.topics.map(t => t.name));
}

export default {
  getReactLearningPath,
  getReactTopicGroups,
  getReactQuestions,
  getReactProgress,
  getReactChallenge,
  getReactTopics,
};
