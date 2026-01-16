import { motion } from "framer-motion";
import { clsx } from "clsx";

interface GlitchTextProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span";
}

export function GlitchText({
  children,
  className,
  as: Component = "h1",
}: GlitchTextProps) {
  return (
    <Component
      className={clsx(
        "glitch font-display font-bold tracking-tight",
        className
      )}
      data-text={children}
    >
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.span>
    </Component>
  );
}
