/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        dark: {
          900: "#08090d",
          800: "#0d0f1a",
          700: "#12152a",
          600: "#1a1f36",
        },
        accent: {
          cyan: "#00f5ff",
          blue: "#4f8ef7",
          violet: "#9b5de5",
          pink: "#f15bb5",
        },
      },
      backgroundImage: {
        "gradient-accent":
          "linear-gradient(135deg, #00f5ff 0%, #4f8ef7 50%, #9b5de5 100%)",
        "gradient-glow":
          "radial-gradient(ellipse at center, rgba(0,245,255,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(0,245,255,0.4), 0 0 60px rgba(0,245,255,0.1)",
        "glow-blue": "0 0 20px rgba(79,142,247,0.4), 0 0 60px rgba(79,142,247,0.1)",
        "glow-violet":
          "0 0 20px rgba(155,93,229,0.4), 0 0 60px rgba(155,93,229,0.1)",
        glass: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "blob": "blob 8s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0,245,255,0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(0,245,255,0.8), 0 0 80px rgba(0,245,255,0.3)" },
        },
        blob: {
          "0%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
          "50%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%" },
          "100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
