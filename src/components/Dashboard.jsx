import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import ProfileHeader from './ProfileHeader';
import StatsGrid from './StatsGrid';
import SubmissionChart from './SubmissionChart';
import HeatmapCalendar from './HeatmapCalendar';
import LoadingSkeleton from './LoadingSkeleton';
import ErrorState from './ErrorState';

const Dashboard = ({ isLoading, error, data, username, onReset, onSearch, isDark }) => {
  const handleInlineSearch = (e) => {
    e.preventDefault();
    const val = e.target.elements.search.value.trim();
    if (val) onSearch(val);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Top bar with search */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <motion.div
           initial={{ opacity: 0, x: -10 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 transition-colors">
            {isLoading ? 'Fetching stats...' : error ? 'Error' : `@${username}`}
          </h2>
          {!isLoading && !error && data && (
            <p className="text-gray-400 dark:text-gray-400 text-sm mt-0.5 transition-colors">LeetCode Profile Dashboard</p>
          )}
        </motion.div>

        <form onSubmit={handleInlineSearch} className="flex items-center gap-2">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="card flex items-center gap-2 px-3 py-2 rounded-xl transition-all hover:border-[#ffa116]"
          >
            <Search size={14} className="text-gray-400" />
            <input
              name="search"
              type="text"
              defaultValue={username}
              key={username}
              placeholder="Username..."
              className="bg-transparent text-gray-900 dark:text-white text-sm outline-none w-28 sm:w-32 placeholder-gray-400 transition-colors"
            />
            <button
              type="submit"
              className="btn-primary text-xs px-3 py-1.5 rounded-lg text-white font-semibold flex-shrink-0"
            >
              Go
            </button>
          </motion.div>
        </form>
      </div>

      {/* Loading */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LoadingSkeleton />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error */}
      <AnimatePresence mode="wait">
        {!isLoading && error && (
          <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ErrorState error={error} username={username} onRetry={onReset} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Data */}
      <AnimatePresence mode="wait">
        {!isLoading && !error && data && (
          <motion.div
            key="data"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <ProfileHeader profile={data.profile} username={username} />
            <StatsGrid solved={data.solved} profile={data.profile} />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <SubmissionChart data={data.activityChart} />
              <HeatmapCalendar calendarEntries={data.calendarEntries} isDark={isDark} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
