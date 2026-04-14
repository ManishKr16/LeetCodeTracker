import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Activity, TrendingUp, TrendingDown } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="card px-3 py-2 shadow-lg dark:bg-[#161b22] dark:border-[#30363d] dark:text-gray-100 transition-colors">
        <p className="text-gray-500 dark:text-gray-400 text-[11px] mb-0.5">{label}</p>
        <p className="text-[#ffa116] font-bold text-base">{payload[0].value}</p>
        <p className="text-gray-400 dark:text-gray-500 text-[10px]">submissions</p>
      </div>
    );
  }
  return null;
};

const SubmissionChart = ({ data }) => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 500);
    return () => clearTimeout(t);
  }, []);

  if (!data || data.length === 0) {
    return (
      <div className="card p-6 flex items-center justify-center h-64 text-gray-400 dark:text-gray-500 transition-colors">
        <div className="text-center">
          <Activity size={28} className="mx-auto mb-2 opacity-40 animate-pulse" />
          <p className="text-sm">No submission data available</p>
        </div>
      </div>
    );
  }

  const maxVal = Math.max(...data.map((d) => d.submissions));
  const lastTwo = data.slice(-2);
  const trend = lastTwo.length === 2 ? lastTwo[1].submissions - lastTwo[0].submissions : 0;
  const total = data.reduce((sum, d) => sum + d.submissions, 0);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      whileHover={{ y: -4, rotateX: 2, rotateY: 1, scale: 1.01 }}
      className="card p-5 tilt-card group"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <motion.div 
             whileHover={{ rotate: 15, scale: 1.1 }}
             className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center transition-colors shadow-sm group-hover:shadow-md"
          >
            <Activity size={16} className="text-blue-500" />
          </motion.div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 transition-colors">Submission Activity</h3>
            <p className="text-gray-400 dark:text-gray-500 text-[11px] transition-colors">Monthly submissions</p>
          </div>
        </div>

        <motion.div 
          whileHover={{ scale: 1.05 }}
          className={`flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-medium transition-colors ${
          trend >= 0
            ? 'bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400'
            : 'bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400'
        }`}>
          {trend >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          <span>{trend >= 0 ? '+' : ''}{trend}</span>
        </motion.div>
      </div>

      {/* Summary */}
      <div className="flex gap-4 mb-4 text-xs">
        {[
          { label: 'Total', value: total, color: 'text-gray-900 dark:text-gray-100' },
          { label: 'Peak', value: maxVal, color: 'text-blue-500 dark:text-blue-400' },
          { label: 'Avg', value: Math.round(total / data.length), color: 'text-gray-500 dark:text-gray-400' },
        ].map((s) => (
          <motion.div whileHover={{ scale: 1.05 }} key={s.label} className="cursor-default">
            <div className={`font-bold text-sm ${s.color} transition-colors`}>{s.value}</div>
            <div className="text-gray-400 dark:text-gray-500 text-[10px] transition-colors">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ minHeight: 200, height: 200 }}>
        {ready && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffa116" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#ffa116" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.2)" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: '#9ca3af', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#9ca3af', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={35}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#ffa11630', strokeWidth: 1 }} />
              <Area
                type="monotone"
                dataKey="submissions"
                stroke="#ffa116"
                strokeWidth={2}
                fill="url(#areaGradient)"
                dot={false}
                activeDot={{ r: 4, fill: '#ffa116', stroke: 'currentColor', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </motion.div>
  );
};

export default SubmissionChart;
