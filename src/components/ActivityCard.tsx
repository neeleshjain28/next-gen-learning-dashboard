"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Sparkles, TrendingUp } from "lucide-react";

interface ActivityCardProps {
  variant?: any;
}

// Generate mock activity data (7 days x 20 weeks)
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WEEKS = 20;

// Levels: 0 (none), 1 (low), 2 (medium), 3 (high)
const generateActivityData = () => {
  const data = [];
  for (let d = 0; d < 7; d++) {
    const row = [];
    for (let w = 0; w < WEEKS; w++) {
      // Create a pattern: more activity on weekdays, less on weekends, occasional spikes
      let level = 0;
      const rand = Math.random();
      if (d === 0 || d === 6) {
        level = rand > 0.7 ? (rand > 0.9 ? 2 : 1) : 0;
      } else {
        level = rand > 0.2 ? (rand > 0.7 ? (rand > 0.9 ? 3 : 2) : 1) : 0;
      }
      row.push({
        level,
        count: level === 3 ? 5 + Math.floor(Math.random() * 3) : level === 2 ? 3 + Math.floor(Math.random() * 2) : level === 1 ? 1 + Math.floor(Math.random() * 2) : 0,
        date: `Week ${w + 1}, ${DAYS[d]}`
      });
    }
    data.push(row);
  }
  return data;
};

export default function ActivityCard({ variant }: ActivityCardProps) {
  const [activityData] = useState(() => generateActivityData());
  const [hoveredCell, setHoveredCell] = useState<{ level: number; count: number; date: string; x: number; y: number } | null>(null);

  const getLevelColor = (level: number) => {
    switch (level) {
      case 3:
        return "bg-accent-cyan shadow-[0_0_10px_rgba(6,182,212,0.6)]";
      case 2:
        return "bg-accent-purple/70";
      case 1:
        return "bg-accent-purple/30";
      default:
        return "bg-zinc-900 border border-card-border/40 hover:border-zinc-800";
    }
  };

  return (
    <motion.article
      variants={variant}
      whileHover={{
        y: -4,
        scale: 1.01,
        borderColor: "rgba(139, 92, 246, 0.4)",
        boxShadow: "0 12px 40px -12px rgba(139, 92, 246, 0.2)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="lg:col-span-2 md:col-span-2 col-span-1 rounded-3xl border border-card-border bg-card/40 backdrop-blur-lg p-6 relative overflow-hidden flex flex-col justify-between min-h-[220px] cursor-default group"
    >
      <div className="absolute inset-0 bg-grain" />
      
      {/* Mesh background */}
      <div className="absolute inset-0 mesh-gradient-purple opacity-20" />
      <div className="absolute inset-0 mesh-gradient-cyan opacity-20" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-accent-purple/15 text-accent-purple shadow-[0_0_10px_rgba(139,92,246,0.15)]">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white leading-none">Learning Consistency</h3>
            <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">Activity Map</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>+24% vs last week</span>
        </div>
      </div>

      {/* Contribution Grid */}
      <div className="relative z-10 my-auto overflow-x-auto no-scrollbar py-2">
        <div className="flex gap-2 min-w-[340px]">
          {/* Days Label Column */}
          <div className="flex flex-col justify-between text-[9px] text-zinc-500 font-bold pr-1 pt-1.5 h-[108px] shrink-0 select-none">
            <span>Mon</span>
            <span>Wed</span>
            <span>Fri</span>
          </div>

          {/* Grids */}
          <div className="flex flex-col gap-1.5 w-full">
            {activityData.map((row, rowIndex) => (
              <div key={rowIndex} className="flex gap-1.5">
                {row.map((cell, colIndex) => (
                  <div
                    key={colIndex}
                    onMouseEnter={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const parentRect = e.currentTarget.parentElement?.parentElement?.parentElement?.getBoundingClientRect();
                      setHoveredCell({
                        level: cell.level,
                        count: cell.count,
                        date: cell.date,
                        x: rect.left - (parentRect?.left || 0) + rect.width / 2,
                        y: rect.top - (parentRect?.top || 0) - 45
                      });
                    }}
                    onMouseLeave={() => setHoveredCell(null)}
                    className={`w-3.5 h-3.5 rounded-sm transition-all duration-150 cursor-pointer ${getLevelColor(
                      cell.level
                    )} hover:scale-125`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Floating Tooltip */}
        <AnimatePresence>
          {hoveredCell && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              style={{
                left: hoveredCell.x,
                top: hoveredCell.y,
              }}
              className="absolute -translate-x-1/2 bg-zinc-950 border border-card-border px-3 py-1.5 rounded-lg z-30 shadow-xl pointer-events-none text-[10px] whitespace-nowrap"
            >
              <div className="font-bold text-white">
                {hoveredCell.count > 0 ? `${hoveredCell.count} lessons` : "No activity"}
              </div>
              <div className="text-zinc-500">{hoveredCell.date}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer / Legend */}
      <div className="relative z-10 mt-4 pt-3 border-t border-card-border/40 flex justify-between items-center text-[10px] text-zinc-500">
        <div className="flex items-center gap-2">
          <span>Weekly target: 5h</span>
          <span className="text-accent-purple font-semibold">Goal Achieved!</span>
        </div>
        <div className="flex items-center gap-1.5 select-none">
          <span>Less</span>
          <div className="w-2.5 h-2.5 bg-zinc-900 border border-card-border/50 rounded-sm" />
          <div className="w-2.5 h-2.5 bg-accent-purple/30 rounded-sm" />
          <div className="w-2.5 h-2.5 bg-accent-purple/70 rounded-sm" />
          <div className="w-2.5 h-2.5 bg-accent-cyan rounded-sm" />
          <span>More</span>
        </div>
      </div>
    </motion.article>
  );
}
