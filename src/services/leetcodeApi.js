// LeetCode Stats API Service
// Using leetcode-api-pied (FastAPI proxy on Vercel — reliable, CORS-friendly)
const BASE_URL = 'https://leetcode-api-pied.vercel.app';

// Fetch with timeout helper
const fetchWithTimeout = (url, timeoutMs = 12000) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timeoutId));
};

export const fetchLeetCodeStats = async (username) => {
  if (!username || username.trim() === '') {
    throw new Error('Username is required');
  }

  const cleanUsername = username.trim();

  try {
    const [profileRes, calendarRes] = await Promise.all([
      fetchWithTimeout(`${BASE_URL}/user/${cleanUsername}`),
      fetchWithTimeout(`${BASE_URL}/user/${cleanUsername}/calendar`),
    ]);

    if (profileRes.status === 404 || profileRes.status === 422) {
      throw new Error(`User "${cleanUsername}" not found on LeetCode. Check the username and try again.`);
    }

    if (!profileRes.ok) {
      throw new Error(`API error (status ${profileRes.status}). Please try again.`);
    }

    const profileData = await profileRes.json();

    // Handle API returning an error message
    if (profileData?.error || profileData?.detail) {
      throw new Error(`User "${cleanUsername}" not found on LeetCode. Check the username and try again.`);
    }

    // Extract submission stats
    const acStats = profileData.submitStats?.acSubmissionNum || [];
    const allStat = acStats.find((s) => s.difficulty === 'All') || {};
    const easyStat = acStats.find((s) => s.difficulty === 'Easy') || {};
    const mediumStat = acStats.find((s) => s.difficulty === 'Medium') || {};
    const hardStat = acStats.find((s) => s.difficulty === 'Hard') || {};

    // Total problem counts (from LeetCode's totals)
    const totalStats = profileData.submitStats?.totalSubmissionNum || [];
    const totalAll = totalStats.find((s) => s.difficulty === 'All') || {};

    // Calculate acceptance rate
    const totalSubmissions = totalAll.submissions || 0;
    const totalAccepted = allStat.submissions || 0;
    const acceptanceRate = totalSubmissions > 0
      ? ((totalAccepted / totalSubmissions) * 100).toFixed(1)
      : '0.0';

    const profile = {
      username: profileData.username || cleanUsername,
      name: profileData.profile?.realName || cleanUsername,
      avatar: profileData.profile?.userAvatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${cleanUsername}`,
      ranking: profileData.profile?.ranking || 0,
      reputation: profileData.profile?.reputation || 0,
      contributionPoint: profileData.profile?.solutionCount || 0,
      acceptanceRate,
      country: profileData.profile?.countryName || '',
      company: profileData.profile?.company || profileData.profile?.jobTitle || '',
      school: profileData.profile?.school || '',
      aboutMe: profileData.profile?.aboutMe || '',
      githubUrl: profileData.githubUrl || '',
      linkedinUrl: profileData.linkedinUrl || '',
      skillTags: profileData.profile?.skillTags || [],
    };

    const solved = {
      solvedProblem: allStat.count || 0,
      easySolved: easyStat.count || 0,
      mediumSolved: mediumStat.count || 0,
      hardSolved: hardStat.count || 0,
      // Standard LeetCode totals
      totalEasy: 867,
      totalMedium: 1822,
      totalHard: 808,
    };

    // Parse calendar
    let calendar = null;
    if (calendarRes.ok) {
      const calData = await calendarRes.json();
      calendar = {
        submissionCalendar: calData.submissionCalendar || {},
        streak: calData.streak || 0,
        totalActiveDays: calData.totalActiveDays || 0,
      };
    }

    return { profile, solved, calendar };
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out. The API might be temporarily slow. Please try again.');
    }
    // Re-throw meaningful errors
    throw err;
  }
};

// Parse submission calendar heat map data
export const parseCalendarData = (calendarData) => {
  if (!calendarData) return [];

  try {
    let calendar = calendarData.submissionCalendar;

    if (!calendar) return [];

    if (typeof calendar === 'string') {
      calendar = JSON.parse(calendar);
    }

    const entries = Object.entries(calendar);
    const now = Math.floor(Date.now() / 1000);
    const oneYearAgo = now - 366 * 24 * 60 * 60;

    return entries
      .filter(([timestamp]) => parseInt(timestamp) >= oneYearAgo)
      .map(([timestamp, count]) => ({
        date: new Date(parseInt(timestamp) * 1000).toISOString().split('T')[0],
        count: parseInt(count),
        timestamp: parseInt(timestamp),
      }))
      .sort((a, b) => a.timestamp - b.timestamp);
  } catch (e) {
    return [];
  }
};

// Build chart-ready submission activity (monthly grouped)
export const buildActivityChartData = (calendarEntries) => {
  if (!calendarEntries || calendarEntries.length === 0) return [];

  const monthMap = {};

  calendarEntries.forEach(({ date, count }) => {
    const d = new Date(date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    monthMap[key] = (monthMap[key] || 0) + count;
  });

  const months = Object.keys(monthMap).sort().slice(-8);
  return months.map((key) => {
    const [year, month] = key.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return {
      month: date.toLocaleString('default', { month: 'short', year: '2-digit' }),
      submissions: monthMap[key],
    };
  });
};
