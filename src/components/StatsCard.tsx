"use client";

import { motion } from "framer-motion";
import { GraduationCap, Clock, Award } from "lucide-react";

interface StatsCardProps {
  variant?: any;
}

export default function StatsCard({ variant }: StatsCardProps) {
  return (
    <motion.article
      variants={variant}
      whileHover={{
        y: -4,
        scale: 1.01,
        borderColor: "rgba(6, 182, 212, 0.4)",
        boxShadow: "0 12px 40px -12px rgba(6, 182, 212, 0.2)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="lg:col-span-1 md:col-span-1 col-span-1 rounded-3xl border border-card-border bg-card/40 backdrop-blur-lg p-6 relative overflow-hidden flex flex-col justify-between cursor-default group"
    >
      <div className="absolute inset-0 bg-grain" />
      <div className="absolute -right-20 -bottom-20 w-48 h-48 bg-accent-cyan/10 rounded-full filter blur-3xl pointer-events-none" />

      {/* Grid Mesh */}
      <div className="absolute inset-0 mesh-gradient-purple opacity-30" />

      <div className="relative z-10 flex items-center justify-between mb-4">
        <span className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">Overall Stats</span>
        <div className="p-2 rounded-xl bg-accent-cyan/15 text-accent-cyan shadow-[0_0_10px_rgba(6,182,212,0.1)]">
          <GraduationCap className="w-4 h-4" />
        </div>
      </div>

      <div className="relative z-10 space-y-4 my-auto">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-zinc-900 border border-card-border/50 text-zinc-400">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <div className="text-lg font-bold text-white leading-none">12.5 hrs</div>
            <span className="text-[10px] text-zinc-500 font-medium">Study time this week</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-zinc-900 border border-card-border/50 text-zinc-400">
            <Award className="w-4 h-4 text-accent-pink" />
          </div>
          <div>
            <div className="text-lg font-bold text-white leading-none">2,450 XP</div>
            <span className="text-[10px] text-zinc-500 font-medium">Total experience points</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 pt-3 border-t border-card-border/40 text-[10px] text-zinc-500 mt-4 flex justify-between">
        <span>Level 14 Scholar</span>
        <span className="text-accent-cyan font-semibold">90% to Level 15</span>
      </div>
    </motion.article>
  );
}
