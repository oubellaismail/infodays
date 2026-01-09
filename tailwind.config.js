/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary-background": "#060B14",
        "primary-section": "#0E1729",
        "primary-text": "#E5E7EB",
        "primary-subtext": "#8AA0B8",
        "primary-highlight": "#22D3EE",
        "primary-cta": "#6366F1",
        "primary-accent": "#4F46E5",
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


