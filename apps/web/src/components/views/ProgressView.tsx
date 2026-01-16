import { motion } from "framer-motion";
import {
  FileText,
  Terminal,
  Bookmark,
  Flame,
  Shield,
  Star,
  Crown,
} from "lucide-react";
import { GlitchText } from "@/components/ui/GlitchText";
import { TerminalCard } from "@/components/ui/TerminalCard";
import { useProgress } from "@/hooks/useProgress";

const achievementData = [
  {
    key: "first_note",
    icon: Shield,
    label: "First Note",
    description: "Captured your first learning",
    color: "#00fff5",
  },
  {
    key: "ten_commands",
    icon: Terminal,
    label: "Command Collector",
    description: "Saved 10 bash commands",
    color: "#7b2cbf",
  },
  {
    key: "halfway",
    icon: Star,
    label: "Halfway There",
    description: "Completed 50% of the video",
    color: "#ffd60a",
  },
  {
    key: "master",
    icon: Crown,
    label: "Bash Master",
    description: "Completed the entire course",
    color: "#e94560",
  },
];

export function ProgressView() {
  const { data, isLoading } = useProgress();

  const stats = [
    {
      icon: FileText,
      value: data?.stats.notes || 0,
      label: "Notes Captured",
      color: "#7b2cbf",
    },
    {
      icon: Terminal,
      value: data?.stats.commands || 0,
      label: "Commands Learned",
      color: "#00fff5",
    },
    {
      icon: Bookmark,
      value: data?.stats.markers || 0,
      label: "Timestamps Marked",
      color: "#ffd60a",
    },
    {
      icon: Flame,
      value: data?.progress?.streak || 0,
      label: "Day Streak",
      color: "#e94560",
    },
  ];

  const progressPercent = data?.progress?.percentComplete || 0;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <GlitchText className="text-5xl text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent via-cyber-purple to-cyber-neon">
          YOUR JOURNEY
        </GlitchText>
        <p className="mt-2 text-gray-400 font-mono">
          Track your bash mastery progress
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="bg-cyber-darker rounded-xl border border-white/5 p-6 text-center hover:border-white/10 transition-all">
                {/* Icon */}
                <div
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>

                {/* Value */}
                <div
                  className="text-4xl font-bold font-mono mb-1"
                  style={{ color: stat.color }}
                >
                  {isLoading ? (
                    <span className="animate-pulse">--</span>
                  ) : (
                    stat.value
                  )}
                </div>

                {/* Label */}
                <div className="text-sm text-gray-400">{stat.label}</div>

                {/* Glow effect */}
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    boxShadow: `0 0 30px ${stat.color}20`,
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Video Progress */}
      <TerminalCard title="~/video-progress" glowColor="cyan">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Course Completion</span>
            <span className="text-cyber-neon font-mono font-bold">
              {progressPercent.toFixed(1)}%
            </span>
          </div>

          {/* Progress bar */}
          <div className="relative h-4 bg-cyber-dark rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyber-neon via-cyber-purple to-cyber-accent rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />

            {/* Glow effect */}
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full opacity-50 blur-sm bg-gradient-to-r from-cyber-neon via-cyber-purple to-cyber-accent"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />

            {/* Scanline effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Milestones */}
          <div className="flex justify-between text-xs text-gray-500 font-mono">
            <span>0h</span>
            <span>1h 45m</span>
            <span>3h 30m</span>
            <span>5h 15m</span>
            <span>7h</span>
          </div>
        </div>
      </TerminalCard>

      {/* Achievements */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-200">Achievements</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievementData.map((achievement, index) => {
            const isUnlocked = data?.achievements?.find(
              (a) => a.key === achievement.key && a.unlockedAt
            );
            const Icon = achievement.icon;

            return (
              <motion.div
                key={achievement.key}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`relative group ${
                  isUnlocked ? "" : "grayscale opacity-40"
                }`}
              >
                <div
                  className={`bg-cyber-darker rounded-xl border p-6 text-center transition-all ${
                    isUnlocked
                      ? "border-white/10 hover:border-white/20"
                      : "border-white/5"
                  }`}
                >
                  {/* Icon */}
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                      isUnlocked ? "animate-pulse" : ""
                    }`}
                    style={{
                      backgroundColor: isUnlocked
                        ? `${achievement.color}20`
                        : "rgba(255,255,255,0.05)",
                    }}
                  >
                    <Icon
                      className="w-8 h-8"
                      style={{
                        color: isUnlocked ? achievement.color : "#666",
                      }}
                    />
                  </div>

                  {/* Label */}
                  <div
                    className="font-semibold mb-1"
                    style={{ color: isUnlocked ? achievement.color : "#888" }}
                  >
                    {achievement.label}
                  </div>

                  {/* Description */}
                  <div className="text-xs text-gray-500">
                    {achievement.description}
                  </div>

                  {/* Locked overlay */}
                  {!isUnlocked && (
                    <div className="absolute inset-0 flex items-center justify-center bg-cyber-black/50 rounded-xl">
                      <div className="w-8 h-8 rounded-full border-2 border-gray-600 flex items-center justify-center">
                        <span className="text-gray-600 text-lg">?</span>
                      </div>
                    </div>
                  )}

                  {/* Unlocked glow */}
                  {isUnlocked && (
                    <motion.div
                      className="absolute inset-0 rounded-xl pointer-events-none"
                      animate={{
                        boxShadow: [
                          `0 0 20px ${achievement.color}20`,
                          `0 0 40px ${achievement.color}30`,
                          `0 0 20px ${achievement.color}20`,
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Streak Calendar Placeholder */}
      <TerminalCard title="~/study-streak" glowColor="accent">
        <div className="text-center py-8 space-y-4">
          <div className="inline-flex items-center gap-3">
            <Flame className="w-12 h-12 text-cyber-accent" />
            <span className="text-5xl font-bold font-mono text-cyber-accent">
              {data?.progress?.streak || 0}
            </span>
          </div>
          <p className="text-gray-400">Day Streak</p>
          <p className="text-sm text-gray-500">
            Keep learning every day to maintain your streak!
          </p>
        </div>
      </TerminalCard>
    </div>
  );
}
