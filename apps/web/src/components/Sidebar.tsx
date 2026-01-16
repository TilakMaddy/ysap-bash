import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  BookOpen,
  FileText,
  Terminal,
  BarChart3,
  Sparkles,
} from "lucide-react";
import { clsx } from "clsx";

const navItems = [
  { path: "/", icon: BookOpen, label: "Learn", color: "#00fff5" },
  { path: "/notes", icon: FileText, label: "Notes", color: "#7b2cbf" },
  { path: "/commands", icon: Terminal, label: "Commands", color: "#ffd60a" },
  { path: "/progress", icon: BarChart3, label: "Progress", color: "#e94560" },
];

export function Sidebar() {
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <motion.nav
      initial={{ x: -80 }}
      animate={{ x: 0 }}
      className="fixed left-0 top-0 h-screen w-20 bg-cyber-darker/80 backdrop-blur-xl border-r border-cyber-neon/10 flex flex-col items-center py-6 z-50"
    >
      {/* Logo */}
      <motion.div
        className="mb-8"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-neon/20 to-cyber-purple/20 flex items-center justify-center border border-cyber-neon/30">
            <span className="font-mono font-bold text-cyber-neon text-lg">
              [Y]
            </span>
          </div>
          <motion.div
            className="absolute inset-0 rounded-xl"
            animate={{
              boxShadow: [
                "0 0 20px rgba(0, 255, 245, 0.2)",
                "0 0 30px rgba(0, 255, 245, 0.4)",
                "0 0 20px rgba(0, 255, 245, 0.2)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>

      {/* Nav Items */}
      <div className="flex-1 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = currentPath === item.path;
          const Icon = item.icon;

          return (
            <Link key={item.path} to={item.path}>
              <motion.div
                className={clsx(
                  "relative w-12 h-12 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-300 group",
                  isActive
                    ? "bg-gradient-to-br from-white/10 to-white/5"
                    : "hover:bg-white/5"
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon
                  className={clsx(
                    "w-5 h-5 transition-colors duration-300",
                    isActive ? "text-cyber-neon" : "text-gray-500 group-hover:text-gray-300"
                  )}
                  style={isActive ? { color: item.color } : {}}
                />

                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 w-1 h-8 rounded-r-full"
                    style={{ backgroundColor: item.color }}
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}

                {/* Tooltip */}
                <div className="absolute left-full ml-3 px-3 py-1.5 bg-cyber-dark rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-200">
                    {item.label}
                  </span>
                  <div
                    className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-cyber-dark rotate-45"
                  />
                </div>

                {/* Glow effect on active */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-xl opacity-20"
                    style={{ backgroundColor: item.color }}
                    animate={{
                      opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>

      {/* Bottom decoration */}
      <motion.div
        className="mt-auto"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <Sparkles className="w-5 h-5 text-cyber-purple/50" />
      </motion.div>
    </motion.nav>
  );
}
