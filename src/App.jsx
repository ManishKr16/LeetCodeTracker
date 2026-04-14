import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import SearchSection from './components/SearchSection';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import { useLeetCode } from './hooks/useLeetCode';

function App() {
  const { isLoading, error, data, username, hasSearched, search, reset } = useLeetCode();
  
  // Theme state: default to dark, or user's preference
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('lc-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('lc-theme', isDark ? 'dark' : 'light');
    
    // Set background color of body to match theme for smooth scrolling overscroll
    document.body.style.backgroundColor = isDark ? '#010409' : '#f0f2f5';
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <div className={`min-h-screen py-4 sm:py-8 px-2 sm:px-4 md:px-8 transition-colors duration-300 ${isDark ? 'bg-[#010409]' : 'bg-[#f0f2f5]'}`}>
      <div className={`max-w-6xl mx-auto rounded-[2rem] overflow-hidden shadow-2xl transition-colors duration-300 ${isDark ? 'bg-[#0d1117] border-[#30363d] text-gray-100' : 'bg-white border-gray-200 text-gray-900'} border`}>
        <Navbar onReset={reset} hasSearched={hasSearched} isDark={isDark} toggleTheme={toggleTheme} />

        <div className="min-h-[75vh]">
          <AnimatePresence mode="wait">
        {!hasSearched ? (
          <motion.div
            key="search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, rotateX: 10 }}
            transition={{ duration: 0.3 }}
            style={{ perspective: 1000 }}
          >
            <SearchSection onSearch={search} isLoading={isLoading} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 30, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -20, rotateX: 10 }}
            transition={{ duration: 0.4, type: 'spring', bounce: 0.3 }}
            style={{ perspective: 1000 }}
          >
            <Dashboard
              isLoading={isLoading}
              error={error}
              data={data}
              username={username}
              onReset={reset}
              onSearch={search}
              isDark={isDark}
            />
          </motion.div>
        )}
      </AnimatePresence>
        </div>

        <Footer />
      </div>
    </div>
  );
}

export default App;
