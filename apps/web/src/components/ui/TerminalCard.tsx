import { motion } from "framer-motion";
import { clsx } from "clsx";
import { ReactNode } from "react";

interface TerminalCardProps {
  title?: string;
  children: ReactNode;
  className?: string;
  glowColor?: "cyan" | "purple" | "accent";
}

export function TerminalCard({
  title,
  children,
  className,
  glowColor = "cyan",
}: TerminalCardProps) {
  const glowClasses = {
    cyan: "hover:shadow-[0_0_30px_rgba(0,255,245,0.15)]",
    purple: "hover:shadow-[0_0_30px_rgba(123,44,191,0.15)]",
    accent: "hover:shadow-[0_0_30px_rgba(233,69,96,0.15)]",
  };

  const dotColors = {
    cyan: ["bg-red-500", "bg-yellow-500", "bg-green-500"],
    purple: ["bg-cyber-purple", "bg-cyber-neon", "bg-cyber-accent"],
    accent: ["bg-cyber-accent", "bg-cyber-yellow", "bg-cyber-neon"],
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx(
        "bg-cyber-darker/80 backdrop-blur-sm rounded-xl border border-white/5 overflow-hidden transition-all duration-300",
        glowClasses[glowColor],
        className
      )}
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-cyber-dark/50 border-b border-white/5">
        <div className="flex gap-1.5">
          {dotColors[glowColor].map((color, i) => (
            <div
              key={i}
              className={clsx("w-3 h-3 rounded-full", color)}
            />
          ))}
        </div>
        {title && (
          <span className="ml-2 text-sm font-mono text-gray-400">{title}</span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">{children}</div>
    </motion.div>
  );
}
