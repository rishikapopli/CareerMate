import { dsaProblems, dsaProgress } from '../data/dsaData';

export function getDsaProblems() {
  // TODO: Replace with API call when backend is ready
  return dsaProblems;
}

export function getDsaProgress() {
  // TODO: Replace with API call when backend is ready
  return dsaProgress;
}

export function solveDsaProblem(problemId) {
  // TODO: Connect to backend
  return { success: true };
}

export default {
  getDsaProblems,
  getDsaProgress,
  solveDsaProblem,
};
