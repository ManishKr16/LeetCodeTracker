import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, TrendingUp, Trophy, Zap, BarChart3 } from 'lucide-react';
import StatCard from './StatCard';

// Animated SVG Donut Chart
const DonutChart = ({ easy, medium, hard, total }) => {
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(t);
  }, []);

  const easyTotal = 867;
  const mediumTotal = 1822;
  const hardTotal = 808;
  const grandTotal = easyTotal + mediumTotal + hardTotal;

  const R = 48;
  const CX = 60;
  const CY = 60;
  const circumference = 2 * Math.PI * R;

  const segments = [
    { value: easy, color: '#22c55e' },
    { value: medium, color: '#ffa116' },
    { value: hard, color: '#ef4444' },
  ];

  let offset = 0;
  const segmentData = segments.map((seg) => {
    const fraction = (seg.value / grandTotal) * (animated ? 1 : 0);
    const dash = fraction * circumference;
    const rotation = offset * 360;
    offset += seg.value / grandTotal;
    return { ...seg, dash, rotation };
  });

  const pct = total > 0 ? Math.round((total / grandTotal) * 100) : 0;

  return (
    <div className="flex items-center justify-center">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="relative"
      >
        <svg width="120" height="120" viewBox="0 0 120 120" className="drop-shadow-sm">
          <circle cx={CX} cy={CY} r={R} fill="none" className="stroke-gray-100 dark:stroke-[#30363d] transition-colors" strokeWidth="10" />
          {segmentData.map((seg, i) => (
            <circle
              key={i}
              cx={CX}
              cy={CY}
              r={R}
              fill="none"
              stroke={seg.color}
              strokeWidth="10"
              strokeDasharray={`${seg.dash} ${circumference}`}
              strokeDashoffset={0}
              strokeLinecap="round"
              transform={`rotate(${seg.rotation * 360 - 90} ${CX} ${CY})`}
              style={{ transition: 'stroke-dasharray 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-gray-900 dark:text-gray-100 transition-colors">{total}</span>
          <span className="text-[11px] text-gray-400 font-medium">{pct}%</span>
        </div>
      </motion.div>
    </div>
  );
};

const DIFFICULTY_CONFIG = [
  { key: 'easy', label: 'Easy', color: '#22c55e', bgColor: 'bg-green-50 dark:bg-green-500/10', barColor: 'bg-green-500' },
  { key: 'medium', label: 'Medium', color: '#ffa116', bgColor: 'bg-orange-50 dark:bg-orange-500/10', barColor: 'bg-[#ffa116]' },
  { key: 'hard', label: 'Hard', color: '#ef4444', bgColor: 'bg-red-50 dark:bg-red-500/10', barColor: 'bg-red-500' },
];

const DifficultyCard = ({ config, solved, total, delay }) => {
  const percentage = total > 0 ? Math.round((solved / total) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.3 }}
      whileHover={{ scale: 1.05, rotateX: 5, rotateY: 2, y: -4 }}
      className={`card p-4 tilt-card cursor-default ${config.bgColor} transition-colors border-transparent`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold uppercase tracking-wider" style={{ color: config.color }}>
          {config.label}
        </span>
        <span className="text-xl font-bold text-gray-900 dark:text-gray-100 transition-colors">{solved}</span>
      </div>

      <div className="progress-bar mb-1.5">
        <motion.div
          className={`progress-fill ${config.barColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ delay: delay + 0.2, duration: 1, ease: 'easeOut' }}
        />
      </div>

      <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400 transition-colors">
        <span className="font-semibold" style={{ color: config.color }}>{percentage}%</span>
        <span>/ {total.toLocaleString()}</span>
      </div>
    </motion.div>
  );
};

const SectionLabel = ({ children, delay = 0 }) => (
  <motion.h3
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay }}
    className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 transition-colors"
  >
    {children}
  </motion.h3>
);

const StatsGrid = ({ solved, profile }) => {
  const totalSolved = solved?.solvedProblem || 0;
  const easySolved = solved?.easySolved || 0;
  const mediumSolved = solved?.mediumSolved || 0;
  const hardSolved = solved?.hardSolved || 0;

  const easyTotal = solved?.totalEasy || 867;
  const mediumTotal = solved?.totalMedium || 1822;
  const hardTotal = solved?.totalHard || 808;

  const acceptanceRate = profile?.acceptanceRate || null;
  const reputation = profile?.reputation || 0;
  const ranking = profile?.ranking || 0;
  const contributionPoints = profile?.contributionPoint || 0;

  const topStats = [
    {
      icon: CheckCircle,
      label: 'Problems Solved',
      value: totalSolved,
      subLabel: `of ${(easyTotal + mediumTotal + hardTotal).toLocaleString()} total`,
      color: '#22c55e',
      delay: 0.05,
    },
    {
      icon: Trophy,
      label: 'Global Ranking',
      value: ranking < 5000000 ? ranking : 0,
      subLabel: ranking < 5000000 ? 'worldwide rank' : 'unranked',
      color: '#ffa116',
      delay: 0.1,
    },
    {
      icon: TrendingUp,
      label: 'Acceptance Rate',
      value: acceptanceRate != null ? `${parseFloat(acceptanceRate).toFixed(0)}%` : 'N/A',
      subLabel: 'submission success',
      color: '#3b82f6',
      delay: 0.15,
    },
    {
      icon: Zap,
      label: 'Reputation',
      value: reputation,
      subLabel: 'community points',
      color: '#8b5cf6',
      delay: 0.2,
    },
    {
      icon: BarChart3,
      label: 'Solutions',
      value: contributionPoints,
      subLabel: 'shared solutions',
      color: '#ec4899',
      delay: 0.25,
    },
  ];

  const difficultyData = [
    { config: DIFFICULTY_CONFIG[0], solved: easySolved, total: easyTotal },
    { config: DIFFICULTY_CONFIG[1], solved: mediumSolved, total: mediumTotal },
    { config: DIFFICULTY_CONFIG[2], solved: hardSolved, total: hardTotal },
  ];

  return (
    <div className="space-y-6">
      {/* Overview stats */}
      <div>
        <SectionLabel delay={0.02}>Overview</SectionLabel>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {topStats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>

      {/* Difficulty breakdown */}
      <div>
        <SectionLabel delay={0.1}>Difficulty Breakdown</SectionLabel>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {/* Donut chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            whileHover={{ scale: 1.05, rotateX: -5, rotateY: 5, y: -4 }}
            className="card p-4 flex flex-col items-center justify-center tilt-card"
          >
            <DonutChart
              easy={easySolved}
              medium={mediumSolved}
              hard={hardSolved}
              total={totalSolved}
            />
            <div className="flex gap-3 mt-3">
              {[
                { label: 'E', color: '#22c55e', val: easySolved },
                { label: 'M', color: '#ffa116', val: mediumSolved },
                { label: 'H', color: '#ef4444', val: hardSolved },
              ].map((d) => (
                <motion.div whileHover={{ scale: 1.1 }} key={d.label} className="flex items-center gap-1.5 text-xs font-medium cursor-default">
                  <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ background: d.color }} />
                  <span className="text-gray-600 dark:text-gray-400 transition-colors">{d.val}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Difficulty cards */}
          {difficultyData.map(({ config, solved: s, total }, i) => (
            <DifficultyCard
              key={config.key}
              config={config}
              solved={s}
              total={total}
              delay={0.2 + i * 0.05}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsGrid;
