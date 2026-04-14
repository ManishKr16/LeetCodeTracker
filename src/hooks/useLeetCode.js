import { useState, useCallback } from 'react';
import { fetchLeetCodeStats, parseCalendarData, buildActivityChartData } from '../services/leetcodeApi';

const INITIAL_STATE = {
  isLoading: false,
  error: null,
  data: null,
  username: '',
  hasSearched: false,
};

export const useLeetCode = () => {
  const [state, setState] = useState(INITIAL_STATE);

  const search = useCallback(async (username) => {
    if (!username || username.trim() === '') return;

    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
      hasSearched: true,
      username: username.trim(),
    }));

    try {
      const { profile, solved, calendar } = await fetchLeetCodeStats(username.trim());

      const calendarEntries = parseCalendarData(calendar);
      const activityChart = buildActivityChartData(calendarEntries);

      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: null,
        data: {
          profile,
          solved,
          calendarEntries,
          activityChart,
        },
      }));
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: error.message,
        data: null,
      }));
    }
  }, []);

  const reset = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  return {
    ...state,
    search,
    reset,
  };
};
