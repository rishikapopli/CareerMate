import {
  progressStats,
  skillBreakdown,
  weakAreas,
  strongAreas,
  timelineData,
} from '../data/progressData';

export function getProgressStats() {
  return progressStats;
}

export function getSkillBreakdown() {
  return skillBreakdown;
}

export function getWeakAreas() {
  return weakAreas;
}

export function getStrongAreas() {
  return strongAreas;
}

export function getTimelineData() {
  return timelineData;
}

export default {
  getProgressStats,
  getSkillBreakdown,
  getWeakAreas,
  getStrongAreas,
  getTimelineData,
};
