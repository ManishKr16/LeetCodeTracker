import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, ArrowRight, Clock, X } from 'lucide-react';

const STORAGE_KEY = 'lc-recent-searches';

const getRecent = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
};

const saveRecent = (username) => {
  try {
    const prev = getRecent().filter((u) => u !== username);
    const updated = [username, ...prev].slice(0, 5);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {}
};

const SearchSection = ({ onSearch, isLoading }) => {
  const [inputValue, setInputValue] = useState('');
  const [recentSearches, setRecentSearches] = useState([]);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    setRecentSearches(getRecent());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = inputValue.trim();
    if (val && !isLoading) {
      saveRecent(val);
      setRecentSearches(getRecent());
      onSearch(val);
    }
  };

  const handleRecentClick = (username) => {
    setInputValue(username);
    saveRecent(username);
    onSearch(username);
  };

  const removeRecent = (e, username) => {
    e.stopPropagation();
    const updated = getRecent().filter((u) => u !== username);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setRecentSearches(updated);
  };

  const handleDemoClick = () => {
    setInputValue('manishkr16');
    saveRecent('manishkr16');
    onSearch('manishkr16');
  };

  const showDropdown = isFocused && recentSearches.length > 0 && !isLoading;

  return (
    <section className="flex flex-col items-center justify-center min-h-[60vh] sm:min-h-[70vh] py-12 px-4">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-3 text-gray-900 dark:text-gray-100 tracking-tight transition-colors">
          Analyze Your{' '}
          <span className="text-gradient">LeetCode</span>{' '}
          Journey
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg max-w-lg mx-auto leading-relaxed transition-colors">
          Search any username to see stats, progress, and submission history.
        </p>
      </motion.div>

      {/* Search form */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 20 }}
        className="w-full max-w-md relative tilt-card"
        whileHover={{ scale: 1.02 }}
      >
        <form onSubmit={handleSubmit}>
          <div
            className={`card flex items-center gap-2 p-1.5 transition-all duration-300 ${
              isFocused ? 'border-[#ffa116] shadow-[0_0_0_3px_rgba(255,161,22,0.1)] dark:shadow-[0_0_0_3px_rgba(255,161,22,0.2)]' : ''
            }`}
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-orange-50 dark:bg-orange-500/10 flex-shrink-0 transition-colors">
              <User size={18} className="text-[#ffa116]" />
            </div>
            <input
              id="username-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 150)}
              placeholder="Enter LeetCode username..."
              className="flex-1 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none text-sm font-medium py-2 transition-colors"
              disabled={isLoading}
              autoComplete="off"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="btn-primary flex items-center gap-2 px-4 py-2.5 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed text-sm flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-[#ffa116] focus:ring-offset-2 dark:focus:ring-offset-[#0d1117] transition-all"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Search size={16} className="text-white" />
              )}
              <span className="hidden sm:block font-semibold text-white">
                {isLoading ? 'Fetching...' : 'Search'}
              </span>
            </button>
          </div>
        </form>

        {/* Recent searches dropdown */}
        <AnimatePresence>
          {showDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -4, rotateX: -10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -4, rotateX: -10 }}
              transition={{ duration: 0.15 }}
              style={{ transformOrigin: 'top center' }}
              className="absolute top-full left-0 right-0 mt-2 card overflow-hidden z-50 shadow-xl"
            >
              <div className="px-4 py-2.5 border-b border-gray-100 dark:border-[#30363d] flex items-center gap-2 bg-gray-50/50 dark:bg-[#161b22]/50">
                <Clock size={12} className="text-gray-400" />
                <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Recent</span>
              </div>
              {recentSearches.map((username, index) => (
                <motion.button
                  key={username}
                  whileHover={{ backgroundColor: 'var(--hover-bg, rgba(0,0,0,0.03))', x: 4 }}
                  onClick={() => handleRecentClick(username)}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-left group transition-colors dark:[--hover-bg:rgba(255,255,255,0.03)]"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-md bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center transition-colors">
                      <User size={12} className="text-[#ffa116]" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 text-sm font-medium transition-colors">@{username}</span>
                  </div>
                  <button
                    onClick={(e) => removeRecent(e, username)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 dark:text-gray-500"
                  >
                    <X size={12} />
                  </button>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Demo button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-2 mt-5"
        >
          <span className="text-gray-400 text-sm">Try with</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDemoClick}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-500/10 text-[#ffa116] text-sm font-semibold hover:bg-orange-100 dark:hover:bg-orange-500/20 transition-colors group"
          >
            <span>@manishkr16</span>
            <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default SearchSection;
