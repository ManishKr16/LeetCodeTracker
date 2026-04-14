import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, UserX, WifiOff } from 'lucide-react';

const ErrorState = ({ error, onRetry, username }) => {
  const isNotFound =
    error?.toLowerCase().includes('not found') ||
    error?.toLowerCase().includes('invalid') ||
    error?.toLowerCase().includes('does not exist');

  const isNetworkError =
    error?.toLowerCase().includes('connect') ||
    error?.toLowerCase().includes('network') ||
    error?.toLowerCase().includes('timeout') ||
    error?.toLowerCase().includes('api');

  const Icon = isNotFound ? UserX : isNetworkError ? WifiOff : AlertTriangle;
  const title = isNotFound
    ? 'User Not Found'
    : isNetworkError
    ? 'Connection Error'
    : 'Something went wrong';

  const subtitle = isNotFound
    ? `"${username}" doesn't exist on LeetCode. Double-check the username and try again.`
    : isNetworkError
    ? 'Unable to connect to the LeetCode API. Please try again in a moment.'
    : error;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-16 px-4"
    >
      <div className="card p-8 max-w-sm w-full text-center">
        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center mx-auto mb-4 transition-colors">
          <Icon size={28} className="text-red-400" />
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2 transition-colors">{title}</h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6 transition-colors">{subtitle}</p>

        {/* Suggestions */}
        {isNotFound && (
          <div className="card p-3 mb-5 text-left tilt-card group">
            <p className="text-gray-400 dark:text-gray-500 text-[10px] font-semibold mb-1.5 uppercase tracking-wide transition-colors">Tips</p>
            <ul className="text-gray-500 dark:text-gray-400 text-xs space-y-1 transition-colors">
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#ffa116]" />
                Check for typos in the username
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#ffa116]" />
                LeetCode usernames are case-sensitive
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#ffa116]" />
                Try: <span className="text-[#ffa116] font-medium">manishkr16</span>
              </li>
            </ul>
          </div>
        )}

        <button
          onClick={onRetry}
          className="btn-primary flex items-center gap-2 mx-auto px-5 py-2.5 rounded-lg font-semibold text-sm"
        >
          <RefreshCw size={14} />
          Try Again
        </button>
      </div>
    </motion.div>
  );
};

export default ErrorState;
