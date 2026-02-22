/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "sans-serif"],
        body: ["'Manrope'", "sans-serif"],
      },
      colors: {
        bg: "#080c14",
        surface: "#0e1420",
        border: "#1a2235",
        accent: "#00d4ff",
        "accent-2": "#7c3aed",
        muted: "#4a5568",
      },
    },
  },
  plugins: [],
};
