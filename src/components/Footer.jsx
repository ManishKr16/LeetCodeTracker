import { Code2, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-gray-100 dark:border-[#30363d] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#ffa116] to-[#ff8c00] flex items-center justify-center">
              <Code2 size={12} className="text-white" />
            </div>
            <span className="text-gray-600 dark:text-gray-400 font-semibold text-sm transition-colors">LeetCode Tracker</span>
          </div>

          <div className="flex items-center gap-1.5 text-gray-400 dark:text-gray-500 text-xs transition-colors">
            <span>Built with</span>
            <Heart size={12} className="text-red-400 fill-red-400" />
            <span>by</span>
            <span className="text-gray-600 dark:text-gray-400 font-medium">Manish Kumar</span>
          </div>

          <p className="text-gray-400 dark:text-gray-500 text-[11px] transition-colors">
            Data from leetcode-api · Not affiliated with LeetCode
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
