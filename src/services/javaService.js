import { javaTopics, javaTopicGroups, javaQuestions, javaProgress } from '../data/javaData';

export function getJavaTopics() {
  return javaTopics;
}

export function getJavaTopicGroups() {
  return javaTopicGroups;
}

export function getJavaQuestions() {
  return javaQuestions;
}

export function getJavaProgress() {
  return javaProgress;
}

export default {
  getJavaTopics,
  getJavaTopicGroups,
  getJavaQuestions,
  getJavaProgress,
};
