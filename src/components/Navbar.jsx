import { motion } from 'framer-motion';
import { Code2, ArrowLeft, Sun, Moon } from 'lucide-react';

const Navbar = ({ onReset, hasSearched, isDark, toggleTheme }) => {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 bg-white/80 dark:bg-[#0d1117]/80 backdrop-blur-lg border-b border-gray-100 dark:border-[#30363d]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={hasSearched ? onReset : undefined}
            className="flex items-center gap-2.5 group hover:scale-[1.02] transition-transform"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ffa116] to-[#ff8c00] flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-shadow">
              <Code2 size={16} className="text-white" />
            </div>
            <span className="text-gray-900 dark:text-white font-bold text-base tracking-tight transition-colors">
              LeetCode <span className="text-[#ffa116]">Tracker</span>
            </span>
          </button>
          
          {/* Back to search */}
          {hasSearched && (
            <motion.button
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05, x: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={onReset}
              className="hidden sm:flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors ml-4 pl-4 border-l border-gray-200 dark:border-gray-800"
            >
              <ArrowLeft size={14} />
              <span>New Search</span>
            </motion.button>
          )}
        </div>

        {/* Right side icons */}
        <div className="flex items-center gap-3">
          {hasSearched && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={onReset}
              className="sm:hidden flex items-center justify-center w-9 h-9 rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 shadow-sm"
            >
              <ArrowLeft size={16} />
            </motion.button>
          )}

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: isDark ? -15 : 15 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="w-10 h-10 rounded-xl flex items-center justify-center bg-gray-50 dark:bg-[#161b22] text-gray-600 dark:text-gray-300 border border-transparent dark:border-[#30363d] shadow-sm hover:shadow-md transition-all"
            aria-label="Toggle theme"
          >
            <motion.div
              initial={false}
              animate={{ rotate: isDark ? 360 : 0, scale: isDark ? 0.8 : 1 }}
              transition={{ duration: 0.5, type: 'spring' }}
              style={{ position: 'absolute' }}
              className={isDark ? 'opacity-0' : 'opacity-100'}
            >
              <Sun size={20} className="text-[#ffa116]" />
            </motion.div>
            <motion.div
              initial={false}
              animate={{ rotate: isDark ? 0 : -360, scale: isDark ? 1 : 0.8 }}
              transition={{ duration: 0.5, type: 'spring' }}
              style={{ position: 'absolute' }}
              className={isDark ? 'opacity-100' : 'opacity-0'}
            >
              <Moon size={20} className="text-blue-400" />
            </motion.div>
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
