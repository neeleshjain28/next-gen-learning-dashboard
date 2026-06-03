"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Trophy,
  Settings,
  Menu,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const NAV_ITEMS = [
  { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
  { id: "courses", name: "My Courses", icon: BookOpen },
  { id: "analytics", name: "Analytics", icon: BarChart3 },
  { id: "achievements", name: "Achievements", icon: Trophy },
  { id: "settings", name: "Settings", icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  // Monitor screen width to force collapsed state on tablet
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsTablet(width >= 768 && width <= 1024);
    };

    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const effectivelyCollapsed = isCollapsed || isTablet;

  return (
    <>
      {/* Sidebar for Desktop & Tablet */}
      <nav
        className={`hidden md:flex flex-col border-r border-card-border bg-card/85 backdrop-blur-md relative h-screen sticky top-0 transition-all duration-300 ease-in-out shrink-0 ${
          effectivelyCollapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Grain overlay for premium look */}
        <div className="absolute inset-0 bg-grain pointer-events-none rounded-r-2xl" />

        {/* Top Branding / Logo Header */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-card-border/50 relative z-10">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="p-2 rounded-xl bg-accent-purple/15 text-accent-purple shadow-[0_0_15px_rgba(139,92,246,0.2)]">
              <Sparkles className="w-5 h-5" />
            </div>
            {!effectivelyCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="font-bold text-lg bg-gradient-to-r from-white via-zinc-300 to-zinc-400 bg-clip-text text-transparent tracking-wide font-sans whitespace-nowrap"
              >
                AETHER
              </motion.span>
            )}
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 px-3 py-6 flex flex-col gap-2 relative z-10">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-4 px-4 py-3.5 rounded-xl relative transition-colors duration-200 outline-none text-left cursor-pointer group ${
                  isActive
                    ? "text-accent-purple"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {/* Active Highlight snapping into place */}
                {isActive && (
                  <motion.div
                    layoutId="active-nav-highlight"
                    className="absolute inset-0 bg-accent-purple/8 border-l-2 border-accent-purple rounded-xl z-0"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 25,
                    }}
                  />
                )}

                <div className="relative z-10 flex items-center justify-center">
                  <Icon
                    className={`w-5 h-5 transition-transform duration-200 ${
                      !isActive && "group-hover:scale-110"
                    }`}
                  />
                </div>

                {!effectivelyCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="font-medium text-sm relative z-10 whitespace-nowrap"
                  >
                    {item.name}
                  </motion.span>
                )}

                {effectivelyCollapsed && (
                  <div className="absolute left-full ml-4 px-2 py-1 bg-card border border-card-border text-xs rounded-md opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-200 whitespace-nowrap z-50 shadow-xl">
                    {item.name}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Collapse Button (Only visible on Desktop, since Tablet is forced collapsed) */}
        {!isTablet && (
          <div className="p-4 border-t border-card-border/50 relative z-10">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="w-full flex items-center justify-center py-2.5 rounded-xl border border-card-border hover:bg-card-hover text-zinc-400 hover:text-zinc-200 transition-colors duration-200 cursor-pointer"
            >
              {effectivelyCollapsed ? (
                <ChevronRight className="w-5 h-5" />
              ) : (
                <div className="flex items-center gap-2">
                  <ChevronLeft className="w-5 h-5" />
                  <span className="text-xs font-semibold">Collapse Menu</span>
                </div>
              )}
            </button>
          </div>
        )}
      </nav>

      {/* Floating Bottom Nav for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card/90 backdrop-blur-lg border-t border-card-border/80 z-40 px-4 py-2 flex justify-around items-center shadow-[0_-5px_20px_rgba(0,0,0,0.4)]">
        <div className="absolute inset-0 bg-grain opacity-01 pointer-events-none" />
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl relative cursor-pointer outline-none ${
                isActive ? "text-accent-purple" : "text-zinc-500"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-mobile-nav-highlight"
                  className="absolute inset-0 bg-accent-purple/10 rounded-xl z-0"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                />
              )}

              <Icon className="w-5 h-5 relative z-10" />
              <span className="text-[10px] font-medium relative z-10">
                {item.id === "achievements" ? "Badges" : item.name.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
