import { hrCategories, hrQuestions, hrProgress, hrPracticeModes, hrFeaturedQuestion } from '../data/hrData';

export function getHrCategories() {
  return hrCategories;
}

export function getHrQuestions() {
  return hrQuestions;
}

export function getHrProgress() {
  return hrProgress;
}

export function getHrPracticeModes() {
  return hrPracticeModes;
}

export function getHrFeaturedQuestion() {
  return hrFeaturedQuestion;
}

export default {
  getHrCategories,
  getHrQuestions,
  getHrProgress,
  getHrPracticeModes,
  getHrFeaturedQuestion,
};
