import {
  interviewRoles,
  interviewDifficulties,
  interviewTypes,
  interviewDurations,
  interviewSetup,
  interviewResults,
} from '../data/interviewData';

export function getInterviewRoles() {
  return interviewRoles;
}

export function getInterviewDifficulties() {
  return interviewDifficulties;
}

export function getInterviewTypes() {
  return interviewTypes;
}

export function getInterviewDurations() {
  return interviewDurations;
}

export function getInterviewSetup() {
  return interviewSetup;
}

export function getInterviewResults() {
  return interviewResults;
}

export default {
  getInterviewRoles,
  getInterviewDifficulties,
  getInterviewTypes,
  getInterviewDurations,
  getInterviewSetup,
  getInterviewResults,
};
