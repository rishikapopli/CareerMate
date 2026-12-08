import { leaderboardEntries, leaderboardFilters } from '../data/leaderboardData';

export function getLeaderboardEntries() {
  return leaderboardEntries;
}

export function getLeaderboardFilters() {
  return leaderboardFilters;
}

export default {
  getLeaderboardEntries,
  getLeaderboardFilters,
};
