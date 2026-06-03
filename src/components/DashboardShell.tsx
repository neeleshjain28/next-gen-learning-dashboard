"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./Sidebar";
import BentoGrid from "./BentoGrid";
import { Award, Shield, CheckCircle, Zap, ShieldAlert, Cpu } from "lucide-react";

interface DashboardShellProps {
  bentoGrid: React.ReactNode;
}

export default function DashboardShell({ bentoGrid }: DashboardShellProps) {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <BentoGrid coursesList={bentoGrid} />;
      case "courses":
        return (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex-1 p-6 md:p-8 lg:p-10 text-zinc-100"
          >
            <h2 className="text-3xl font-extrabold text-white mb-2">My Registered Courses</h2>
            <p className="text-sm text-zinc-400 mb-8">Detailed course breakdown and progress reports.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Inject the server-rendered courses list directly for consistent UI */}
              {bentoGrid}
            </div>
          </motion.div>
        );
      case "analytics":
        return (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex-1 p-6 md:p-8 lg:p-10 text-zinc-100 flex flex-col gap-6"
          >
            <div>
              <h2 className="text-3xl font-extrabold text-white mb-2">Study Analytics</h2>
              <p className="text-sm text-zinc-400">Deep-dive into your weekly engagement and metrics.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card/40 border border-card-border p-6 rounded-3xl relative overflow-hidden">
                <div className="absolute inset-0 bg-grain" />
                <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Productivity Score</span>
                <div className="text-4xl font-black text-white mt-4">98.4%</div>
                <p className="text-[10px] text-zinc-400 mt-2">Top 5% among all active dashboard students.</p>
              </div>
              <div className="bg-card/40 border border-card-border p-6 rounded-3xl relative overflow-hidden">
                <div className="absolute inset-0 bg-grain" />
                <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Weekly Goals</span>
                <div className="text-4xl font-black text-accent-cyan mt-4">4 / 5</div>
                <p className="text-[10px] text-zinc-400 mt-2">One challenge remaining to unlock level 15.</p>
              </div>
              <div className="bg-card/40 border border-card-border p-6 rounded-3xl relative overflow-hidden">
                <div className="absolute inset-0 bg-grain" />
                <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">XP Multiplier</span>
                <div className="text-4xl font-black text-accent-pink mt-4">1.5x Active</div>
                <p className="text-[10px] text-zinc-400 mt-2">Active due to your 7-day streak milestone!</p>
              </div>
            </div>
          </motion.div>
        );
      case "achievements":
        return (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex-1 p-6 md:p-8 lg:p-10 text-zinc-100"
          >
            <h2 className="text-3xl font-extrabold text-white mb-2">Unlocked Badges</h2>
            <p className="text-sm text-zinc-400 mb-8">Track your major accomplishments and milestones.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { title: "Binary Master", icon: Cpu, color: "text-accent-pink bg-accent-pink/10 border-accent-pink/20", desc: "Completed 5 graph quests" },
                { title: "Streak General", icon: Zap, color: "text-amber-400 bg-amber-500/10 border-amber-500/20", desc: "Reached 7 days streak" },
                { title: "Code Guard", icon: Shield, color: "text-accent-cyan bg-accent-cyan/10 border-accent-cyan/20", desc: "Wrote clean linted code" },
                { title: "Achiever", icon: Award, color: "text-accent-purple bg-accent-purple/10 border-accent-purple/20", desc: "Completed a full course" },
              ].map((badge, idx) => {
                const Icon = badge.icon;
                return (
                  <div key={idx} className="bg-card/40 border border-card-border p-6 rounded-3xl flex flex-col items-center text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-grain" />
                    <div className={`p-4 rounded-2xl mb-4 border ${badge.color} group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">{badge.title}</h4>
                    <p className="text-[10px] text-zinc-500">{badge.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        );
      case "settings":
        return (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex-1 p-6 md:p-8 lg:p-10 text-zinc-100 max-w-2xl"
          >
            <h2 className="text-3xl font-extrabold text-white mb-2">Settings</h2>
            <p className="text-sm text-zinc-400 mb-8">Manage your student preferences and integrations.</p>
            <div className="space-y-6 bg-card/20 border border-card-border/80 p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute inset-0 bg-grain" />
              <div className="flex items-center justify-between py-3 border-b border-card-border/40">
                <div>
                  <h4 className="text-sm font-bold text-white">Theme Mode</h4>
                  <p className="text-xs text-zinc-500">Dark Mode is enforced for high visual fidelity.</p>
                </div>
                <span className="text-[10px] font-bold text-zinc-400 bg-zinc-900 border border-card-border px-3 py-1 rounded-full uppercase">Dark Enforced</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-card-border/40">
                <div>
                  <h4 className="text-sm font-bold text-white">Animations</h4>
                  <p className="text-xs text-zinc-500">Hardware-accelerated layout transitions.</p>
                </div>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full uppercase">Enabled</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <h4 className="text-sm font-bold text-white">Supabase Connection</h4>
                  <p className="text-xs text-zinc-500">Connecting securely from server side.</p>
                </div>
                <span className="text-[10px] font-bold text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 px-3 py-1 rounded-full uppercase">RSC Secured</span>
              </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background relative selection:bg-accent-purple/30 selection:text-white">
      {/* Sidebar Nav */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main content page area */}
      <div className="flex-1 flex flex-col relative min-w-0">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </div>
    </div>
  );
}
