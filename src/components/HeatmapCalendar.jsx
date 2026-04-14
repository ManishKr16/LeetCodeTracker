import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Flame, Star } from 'lucide-react';

const getColor = (count, isDark) => {
  if (count === 0) return isDark ? '#161b22' : '#f0f2f5';
  if (count === 1) return isDark ? '#3b2505' : '#ffecd2';
  if (count <= 3) return isDark ? '#6b3c00' : '#ffd19a';
  if (count <= 6) return isDark ? '#a85f00' : '#ffb74d';
  if (count <= 10) return isDark ? '#d47c00' : '#ffa116';
  return '#e68a00';
};

const getBorder = (count, isDark) => {
  if (count === 0) return isDark ? '#30363d' : '#e8ecf1';
  return 'transparent';
};

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const HeatmapCalendar = ({ calendarEntries, isDark }) => {
  const { weeks, monthLabels, totalSubmissions, activeDays, maxStreak, currentStreak } =
    useMemo(() => {
      const dateMap = {};
      let totalSubmissions = 0;
      let activeDays = 0;

      if (calendarEntries && calendarEntries.length > 0) {
        calendarEntries.forEach(({ date, count }) => {
          dateMap[date] = count;
          totalSubmissions += count;
          if (count > 0) activeDays++;
        });
      }

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const startDate = new Date(today);
      startDate.setDate(today.getDate() - 362);
      startDate.setDate(startDate.getDate() - startDate.getDay());

      const weeks = [];
      const monthLabels = [];
      let weekIndex = 0;
      let prevMonth = -1;

      let cursor = new Date(startDate);
      while (cursor <= today) {
        if (!weeks[weekIndex]) weeks[weekIndex] = [];

        const dateStr = cursor.toISOString().split('T')[0];
        const count = dateMap[dateStr] || 0;
        const month = cursor.getMonth();

        if (month !== prevMonth && cursor.getDay() === 0) {
          monthLabels.push({ month: MONTH_NAMES[month], weekIndex });
          prevMonth = month;
        }

        weeks[weekIndex].push({ date: dateStr, count, dayOfWeek: cursor.getDay() });
        cursor.setDate(cursor.getDate() + 1);
        if (cursor.getDay() === 0) weekIndex++;
      }

      let maxStreak = 0;
      let currentStreak = 0;
      let tempStreak = 0;

      const dates = [];
      const d = new Date(startDate);
      while (d <= today) {
        dates.push(d.toISOString().split('T')[0]);
        d.setDate(d.getDate() + 1);
      }

      let hasStartedCurrent = false;
      for (let i = dates.length - 1; i >= 0; i--) {
        if (dateMap[dates[i]] > 0) {
          if (!hasStartedCurrent) {
            hasStartedCurrent = true;
            currentStreak = 1;
          } else {
            currentStreak++;
          }
        } else {
          break;
        }
      }

      for (let i = 0; i < dates.length; i++) {
        if (dateMap[dates[i]] > 0) {
          tempStreak++;
          maxStreak = Math.max(maxStreak, tempStreak);
        } else {
          tempStreak = 0;
        }
      }

      return { weeks, monthLabels, totalSubmissions, activeDays, maxStreak, currentStreak };
    }, [calendarEntries]);

  const isEmpty = !calendarEntries || calendarEntries.length === 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      whileHover={{ y: -4, rotateX: 2, rotateY: -1, scale: 1.01 }}
      className="card p-5 tilt-card group"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <motion.div 
            whileHover={{ rotate: -15, scale: 1.1 }}
            className="w-8 h-8 rounded-lg bg-green-50 dark:bg-green-500/10 flex items-center justify-center transition-colors shadow-sm group-hover:shadow-md"
          >
            <CalendarDays size={16} className="text-green-500 dark:text-green-400 text-shadow-sm" />
          </motion.div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 transition-colors">Submission Heatmap</h3>
            <p className="text-gray-400 dark:text-gray-500 text-[11px] transition-colors">Last 52 weeks</p>
          </div>
        </div>

        {!isEmpty && (
          <div className="flex items-center gap-2">
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-1 px-2 py-1 rounded-full bg-orange-50 dark:bg-orange-500/10 text-[11px] transition-colors">
              <Flame size={11} className="text-orange-500 dark:text-orange-400" />
              <span className="text-orange-600 dark:text-orange-300 font-bold">{currentStreak}d</span>
              <span className="text-orange-400 dark:text-orange-500">streak</span>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-1 px-2 py-1 rounded-full bg-yellow-50 dark:bg-yellow-500/10 text-[11px] transition-colors">
              <Star size={11} className="text-yellow-500 dark:text-yellow-400" />
              <span className="text-yellow-600 dark:text-yellow-300 font-bold">{maxStreak}</span>
              <span className="text-yellow-500 dark:text-yellow-600">best</span>
            </motion.div>
          </div>
        )}
      </div>

      {/* Summary stats */}
      {!isEmpty && (
        <div className="flex items-center gap-4 mb-4 text-sm">
          <motion.div whileHover={{ scale: 1.05 }} className="cursor-default">
            <span className="text-gray-900 dark:text-gray-100 font-bold transition-colors">{totalSubmissions}</span>
            <span className="text-gray-400 dark:text-gray-500 ml-1 text-xs transition-colors">submissions</span>
          </motion.div>
          <div className="w-px h-4 bg-gray-200 dark:bg-[#30363d] transition-colors" />
          <motion.div whileHover={{ scale: 1.05 }} className="cursor-default">
            <span className="text-gray-900 dark:text-gray-100 font-bold transition-colors">{activeDays}</span>
            <span className="text-gray-400 dark:text-gray-500 ml-1 text-xs transition-colors">active days</span>
          </motion.div>
        </div>
      )}

      {/* Calendar grid */}
      {isEmpty ? (
        <div className="flex items-center justify-center h-32 text-gray-400 dark:text-gray-500 transition-colors">
          <div className="text-center">
            <CalendarDays size={24} className="mx-auto mb-2 opacity-40 animate-pulse" />
            <p className="text-sm">No calendar data available</p>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <div style={{ minWidth: 680 }}>
            {/* Month labels */}
            <div className="flex ml-8 mb-1 relative h-4">
              {monthLabels.map(({ month, weekIndex }, i) => (
                <span
                  key={i}
                  className="absolute text-[10px] text-gray-400 dark:text-gray-500 font-medium transition-colors"
                  style={{ left: `${weekIndex * 14}px` }}
                >
                  {month}
                </span>
              ))}
            </div>

            {/* Grid */}
            <div className="flex gap-[3px]">
              {/* Day labels */}
              <div className="flex flex-col gap-[3px] mr-[3px]">
                {['Sun','','Tue','','Thu','','Sat'].map((day, i) => (
                  <div key={i} className="w-[13px] h-[13px] flex items-center justify-end pr-1">
                    <span className="text-[9px] text-gray-400 dark:text-gray-500 leading-none transition-colors">{day}</span>
                  </div>
                ))}
              </div>

              {/* Week columns */}
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week[0]?.dayOfWeek > 0 &&
                    Array.from({ length: week[0].dayOfWeek }).map((_, pi) => (
                      <div key={`pad-${pi}`} className="w-[13px] h-[13px]" />
                    ))}
                  {week.map((day, di) => (
                    <div
                      key={di}
                      title={`${day.date}: ${day.count} submission${day.count !== 1 ? 's' : ''}`}
                      className="w-[13px] h-[13px] rounded-[3px] transition-transform duration-150 hover:scale-150 hover:z-10 cursor-default"
                      style={{
                        backgroundColor: getColor(day.count, isDark),
                        border: `1px solid ${getBorder(day.count, isDark)}`,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-1.5 mt-3 text-[10px] text-gray-400 dark:text-gray-500 transition-colors">
              <span>Less</span>
              {[0, 1, 3, 6, 10, 12].map((count) => (
                <div
                  key={count}
                  className="w-[13px] h-[13px] rounded-[3px] transition-colors"
                  style={{
                    backgroundColor: getColor(count, isDark),
                    border: `1px solid ${getBorder(count, isDark)}`,
                  }}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default HeatmapCalendar;
