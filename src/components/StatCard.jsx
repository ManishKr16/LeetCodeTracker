import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

// Animated counter hook
const useCounter = (target, duration = 1200, delay = 0) => {
  const [count, setCount] = useState(0);
  const frameRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (target === 0 || target === null || target === undefined) return;

    const startAnimation = () => {
      startTimeRef.current = performance.now();

      const animate = (timestamp) => {
        const elapsed = timestamp - startTimeRef.current;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * target));

        if (progress < 1) {
          frameRef.current = requestAnimationFrame(animate);
        } else {
          setCount(target);
        }
      };

      frameRef.current = requestAnimationFrame(animate);
    };

    const timer = setTimeout(startAnimation, delay);

    return () => {
      clearTimeout(timer);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [target, duration, delay]);

  return count;
};

const StatCard = ({ icon: Icon, label, value, subLabel, color, delay = 0 }) => {
  const numericValue = typeof value === 'number' ? value : parseInt(value) || 0;
  const animatedCount = useCounter(numericValue, 1200, delay * 1000);

  const displayValue =
    typeof value === 'string' && isNaN(parseInt(value))
      ? value
      : numericValue > 0
      ? animatedCount.toLocaleString()
      : value?.toLocaleString() || '0';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ scale: 1.05, rotateX: 5, rotateY: 2, y: -4 }}
      className="card p-5 tilt-card cursor-default group"
    >
      {/* Icon */}
      {Icon && (
        <motion.div
          whileHover={{ rotate: 15, scale: 1.1 }}
          className="w-9 h-9 rounded-lg flex items-center justify-center mb-3 transition-colors group-hover:shadow-md"
          style={{ background: `${color}15` }}
        >
          <Icon size={18} style={{ color }} />
        </motion.div>
      )}

      {/* Value */}
      <div 
        className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-0.5 transition-colors"
      >
        {displayValue}
      </div>
      <div className="text-gray-600 dark:text-gray-400 font-medium text-xs transition-colors">{label}</div>
      {subLabel && <div className="text-gray-400 dark:text-gray-500 text-[11px] mt-0.5 transition-colors">{subLabel}</div>}
    </motion.div>
  );
};

export default StatCard;
