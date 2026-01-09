/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary-background": "#050816",
        "primary-section": "#0A0F29",
        "primary-text": "#FFFFFF",
        "primary-subtext": "#94A3B8",
        "primary-highlight": "#FF6B4E",
        "primary-cta": "#FF6B4E",
        "primary-accent": "#4F46E5",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["Fira Code", "monospace"],
      },
      keyframes: {
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "slide-up": "slide-up 0.8s ease-out both",
      },
    },
  },
  plugins: [],
};
