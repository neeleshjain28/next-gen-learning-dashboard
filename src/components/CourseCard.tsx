"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Course } from "@/lib/supabase";

interface CourseCardProps {
  course: Course;
  index: number;
  variant?: any;
}

// Helper to dynamically resolve Lucide Icons by name
const CourseIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name] || Icons.BookOpen;
  return <IconComponent className={className} />;
};

const defaultVariants = {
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

export default function CourseCard({ course, index, variant }: CourseCardProps) {
  // Cycle through gradients depending on card index
  const gradientStyles = [
    "mesh-gradient-cyan border-accent-cyan/10 hover:shadow-[0_12px_30px_-12px_rgba(6,182,212,0.15)]",
    "mesh-gradient-purple border-accent-purple/10 hover:shadow-[0_12px_30px_-12px_rgba(139,92,246,0.15)]",
    "mesh-gradient-pink border-accent-pink/10 hover:shadow-[0_12px_30px_-12px_rgba(236,72,153,0.15)]",
    "mesh-gradient-cyan border-accent-cyan/10 hover:shadow-[0_12px_30px_-12px_rgba(6,182,212,0.15)]",
  ];

  const themeGradients = gradientStyles[index % gradientStyles.length];

  return (
    <motion.article
      variants={variant || defaultVariants}
      whileHover={{
        y: -5,
        scale: 1.015,
        borderColor: "rgba(255, 255, 255, 0.15)",
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20
      }}
      className={`lg:col-span-1 md:col-span-1 col-span-1 rounded-3xl border bg-card/40 backdrop-blur-lg p-6 relative overflow-hidden flex flex-col justify-between min-h-[190px] cursor-pointer group ${themeGradients}`}
    >
      {/* Background visual treatments */}
      <div className="absolute inset-0 bg-grain" />
      <div className="absolute -right-16 -top-16 w-32 h-32 bg-white/5 rounded-full filter blur-2xl pointer-events-none group-hover:scale-110 transition-transform duration-500" />

      {/* Card Header: Icon & Top Action */}
      <div className="relative z-10 flex items-center justify-between mb-6">
        <div className="p-3 bg-zinc-900/80 border border-card-border/80 text-zinc-100 rounded-2xl shadow-inner group-hover:text-white transition-colors duration-300">
          <CourseIcon name={course.icon_name} className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
        </div>
        <span className="text-[10px] font-semibold text-zinc-500 bg-zinc-900/40 border border-card-border/40 px-2.5 py-1 rounded-full uppercase tracking-wider">
          Active
        </span>
      </div>

      {/* Card Content: Title & Stats */}
      <div className="relative z-10 mb-4 flex-1">
        <h3 className="text-base font-bold text-white tracking-tight leading-snug line-clamp-2 group-hover:text-zinc-100 transition-colors duration-300">
          {course.title}
        </h3>
      </div>

      {/* Card Footer: Animated Progress Bar */}
      <div className="relative z-10 mt-auto">
        <div className="flex justify-between items-baseline mb-2 text-xs">
          <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">Progress</span>
          <span className="font-bold text-white">{course.progress}%</span>
        </div>
        
        {/* Track */}
        <div className="w-full h-1.5 bg-zinc-900/80 border border-card-border/40 rounded-full overflow-hidden">
          {/* Progress fill (using scaleX for GPU-accelerated animation without DOM repaint reflows) */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: course.progress / 100 }}
            style={{ originX: 0 }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 15,
              delay: index * 0.15 + 0.3
            }}
            className="h-full bg-gradient-to-r from-accent-purple via-accent-pink to-accent-cyan rounded-full w-full"
          />
        </div>
      </div>
    </motion.article>
  );
}
