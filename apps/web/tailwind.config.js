/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Lighter cyberpunk palette
        cyber: {
          black: "#1a1a24",
          darker: "#232334",
          dark: "#2d2d44",
          DEFAULT: "#383854",
          light: "#4a4a6a",
          accent: "#ff6b8a",
          neon: "#4fffef",
          purple: "#a855f7",
          yellow: "#facc15",
        },
      },
      fontFamily: {
        mono: ["JetBrains Mono", "monospace"],
        display: ["Space Grotesk", "sans-serif"],
      },
      animation: {
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "slide-up": "slide-up 0.3s ease-out",
        "fade-in": "fade-in 0.2s ease-out",
        float: "float 6s ease-in-out infinite",
        typewriter: "typewriter 2s steps(20) forwards",
        blink: "blink 1s step-end infinite",
        glitch: "glitch 1s linear infinite",
        scanline: "scanline 8s linear infinite",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0, 255, 245, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(0, 255, 245, 0.6)" },
        },
        "slide-up": {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        typewriter: {
          to: { left: "100%" },
        },
        blink: {
          "50%": { borderColor: "transparent" },
        },
        glitch: {
          "2%, 64%": { transform: "translate(2px, 0) skew(0deg)" },
          "4%, 60%": { transform: "translate(-2px, 0) skew(0deg)" },
          "62%": { transform: "translate(0, 0) skew(5deg)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(0, 255, 245, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 245, 0.03) 1px, transparent 1px)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
