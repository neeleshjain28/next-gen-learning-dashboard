"use client";

import { motion } from "framer-motion";
import HeroCard from "./HeroCard";
import StatsCard from "./StatsCard";
import ActivityCard from "./ActivityCard";
import { User, Bell, Search, Calendar } from "lucide-react";

interface BentoGridProps {
  coursesList: React.ReactNode;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 22,
    },
  },
} as const;

export default function BentoGrid({ coursesList }: BentoGridProps) {
  // Format current date nicely
  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex-1 min-h-screen p-6 md:p-8 lg:p-10 pb-24 md:pb-8 flex flex-col gap-6 text-zinc-100 overflow-y-auto"
    >
      {/* Top Dashboard Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-card-border/30 pb-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white font-sans flex items-center gap-2">
            Learning Workspace
          </h2>
          <p className="text-xs text-zinc-500 font-medium mt-1 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-zinc-500" />
            <span>{formattedDate}</span>
          </p>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          <div className="relative md:block hidden">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search courses, skills..."
              className="bg-card/40 border border-card-border/60 hover:border-zinc-800 focus:border-accent-purple/60 rounded-xl pl-9 pr-4 py-2 text-xs text-zinc-300 outline-none w-64 transition-all duration-200"
            />
          </div>

          <button className="p-2 rounded-xl bg-card/40 border border-card-border/60 hover:bg-card-hover hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 transition-colors duration-200 cursor-pointer relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent-pink rounded-full" />
          </button>

          <div className="flex items-center gap-2.5 pl-2 border-l border-card-border/40">
            <div className="w-8 h-8 rounded-full bg-accent-purple/25 border border-accent-purple/40 flex items-center justify-center text-accent-purple text-xs font-bold shadow-[0_0_12px_rgba(139,92,246,0.15)]">
              A
            </div>
            <div className="md:block hidden">
              <span className="block text-xs font-bold text-white leading-none">Alex Mercer</span>
              <span className="text-[9px] text-zinc-500 font-medium">Student Account</span>
            </div>
          </div>
        </div>
      </header>

      {/* Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-min mt-2">
        {/* Row 1: Hero greeting + Stats summary */}
        <HeroCard userName="Alex" streakCount={7} variant={itemVariants} />
        <StatsCard variant={itemVariants} />

        {/* Dynamic Courses (fetched from Supabase) */}
        {coursesList}

        {/* Row 2: Consistency activity map */}
        <ActivityCard variant={itemVariants} />

        {/* Extra Premium Widget: Leaderboard or Quest Log for visual balance */}
        <motion.article
          variants={itemVariants}
          whileHover={{
            y: -4,
            scale: 1.01,
            borderColor: "rgba(236, 72, 153, 0.4)",
            boxShadow: "0 12px 40px -12px rgba(236, 72, 153, 0.2)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="lg:col-span-2 md:col-span-2 col-span-1 rounded-3xl border border-card-border bg-card/40 backdrop-blur-lg p-6 relative overflow-hidden flex flex-col justify-between min-h-[220px] cursor-default group"
        >
          <div className="absolute inset-0 bg-grain" />
          <div className="absolute inset-0 mesh-gradient-pink opacity-20" />
          
          <div className="relative z-10 flex items-center justify-between mb-4">
            <span className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">Weekly Challenge</span>
            <span className="text-[10px] text-accent-pink font-bold bg-accent-pink/10 border border-accent-pink/20 px-2 py-0.5 rounded">Special Quest</span>
          </div>

          <div className="relative z-10 my-auto space-y-3">
            <h4 className="text-sm font-bold text-white">Algorithm Marathon</h4>
            <p className="text-xs text-zinc-400 max-w-sm">
              Complete 5 coding challenges on trees and graphs to unlock the "Binary Master" achievement.
            </p>
            
            {/* Quest Progress */}
            <div className="pt-2">
              <div className="flex justify-between text-[10px] font-semibold text-zinc-500 mb-1">
                <span>QUEST PROGRESS</span>
                <span>3 / 5 Challenges</span>
              </div>
              <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                <div className="h-full w-3/5 bg-accent-pink rounded-full shadow-[0_0_10px_rgba(236,72,153,0.5)]" />
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-4 pt-3 border-t border-card-border/40 flex justify-between items-center text-[10px] text-zinc-400">
            <span>Reward: +100 XP & Silver Badge</span>
            <span className="text-accent-pink font-semibold group-hover:translate-x-1 transition-transform duration-200">Start Challenge &rarr;</span>
          </div>
        </motion.article>
      </section>
    </motion.main>
  );
}
