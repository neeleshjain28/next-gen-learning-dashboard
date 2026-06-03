"use client";

import { motion } from "framer-motion";
import { Flame, Sparkles, Trophy, Calendar } from "lucide-react";

interface HeroCardProps {
  userName?: string;
  streakCount?: number;
  variant?: any;
}

export default function HeroCard({
  userName = "Alex",
  streakCount = 7,
  variant
}: HeroCardProps) {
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
      className="lg:col-span-3 md:col-span-2 col-span-1 rounded-3xl border border-card-border bg-card/40 backdrop-blur-lg p-6 md:p-8 relative overflow-hidden flex flex-col justify-between min-h-[220px] group cursor-default"
    >
      {/* Visual background layers */}
      <div className="absolute inset-0 bg-grain" />
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-accent-purple/10 rounded-full filter blur-[80px] pointer-events-none group-hover:bg-accent-purple/15 transition-colors duration-500" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-accent-cyan/5 rounded-full filter blur-[80px] pointer-events-none" />

      {/* Grid Mesh lines for tech aesthetic */}
      <div className="absolute inset-0 mesh-gradient-cyan opacity-40" />
      <div className="absolute inset-0 mesh-gradient-pink opacity-20" />

      {/* Upper section: Greetings */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-accent-cyan text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Personalized Dashboard</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-2 font-sans">
            Welcome back, <span className="bg-gradient-to-r from-white via-zinc-200 to-accent-cyan bg-clip-text text-transparent">{userName}</span>!
          </h1>
          <p className="text-zinc-400 text-sm max-w-md font-sans">
            You are doing amazing this week. You completed 3 lessons yesterday. Ready to level up your skills today?
          </p>
        </div>

        {/* Streak Indicator (Right Side) */}
        <div className="flex items-center gap-4 bg-zinc-900/60 border border-card-border/60 p-4 rounded-2xl self-start md:self-center shadow-inner relative overflow-hidden group/streak">
          <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/5 to-accent-pink/5 opacity-0 group-hover/streak:opacity-100 transition-opacity duration-300" />
          
          <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl relative shadow-[0_0_15px_rgba(245,158,11,0.3)]">
            <Flame className="w-6 h-6 text-white animate-bounce" style={{ animationDuration: '2s' }} />
          </div>
          <div>
            <div className="text-2xl font-black text-white flex items-baseline gap-1">
              {streakCount}
              <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Days</span>
            </div>
            <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <Calendar className="w-3 h-3 text-zinc-500" />
              <span>Daily Streak</span>
            </div>
          </div>
        </div>
      </div>

      {/* Lower section: Quick statistics footer */}
      <div className="relative z-10 mt-8 pt-4 border-t border-card-border/40 flex flex-wrap items-center gap-6 text-xs text-zinc-400">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>Rank: <strong className="text-white">Elite Scholar</strong></span>
        </div>
        <div className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
        <div>
          <span>Next Milestone: <strong className="text-white">500 XP</strong></span>
        </div>
        <div className="w-1.5 h-1.5 rounded-full bg-zinc-700 md:block hidden" />
        <div className="md:block hidden ml-auto">
          <span className="text-zinc-500">Last login: Today, 8:42 AM</span>
        </div>
      </div>
    </motion.article>
  );
}
