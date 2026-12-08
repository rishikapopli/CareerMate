import { quizCategories, quizCards } from '../data/quizData';

export function getQuizCategories() {
  return quizCategories;
}

export function getQuizCards() {
  return quizCards;
}

export default {
  getQuizCategories,
  getQuizCards,
};
