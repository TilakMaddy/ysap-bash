import { motion } from "framer-motion";
import { clsx } from "clsx";
import { ReactNode } from "react";

interface CyberButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export function CyberButton({
  children,
  variant = "primary",
  size = "md",
  loading,
  className,
  disabled,
  onClick,
  type = "button",
}: CyberButtonProps) {
  const variants = {
    primary: {
      base: "border-cyber-neon text-cyber-neon",
      hover: "hover:bg-cyber-neon/10",
      glow: "rgba(0, 255, 245, 0.3)",
    },
    secondary: {
      base: "border-cyber-purple text-cyber-purple",
      hover: "hover:bg-cyber-purple/10",
      glow: "rgba(123, 44, 191, 0.3)",
    },
    danger: {
      base: "border-cyber-accent text-cyber-accent",
      hover: "hover:bg-cyber-accent/10",
      glow: "rgba(233, 69, 96, 0.3)",
    },
    ghost: {
      base: "border-white/20 text-gray-400",
      hover: "hover:bg-white/5 hover:text-gray-300",
      glow: "transparent",
    },
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const v = variants[variant];

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={clsx(
        "relative font-mono font-semibold uppercase tracking-wider border rounded-lg transition-all duration-300 overflow-hidden",
        v.base,
        v.hover,
        sizes[size],
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      disabled={disabled || loading}
      onClick={onClick}
      type={type}
    >
      {/* Scan line effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
      />

      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {loading && (
          <motion.span
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        )}
        {children}
      </span>

      {/* Corner accents */}
      <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-current opacity-50" />
      <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-current opacity-50" />
      <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-current opacity-50" />
      <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-current opacity-50" />
    </motion.button>
  );
}
