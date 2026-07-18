/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        pearl: "#FFFFFF",
        silver: "#D9D9D9",
        mist: "#F5F5F5",
        ink: "#1B1B1B",
        cobalt: "#2563EB",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Manrope'", "sans-serif"],
        num: ["'Sora'", "sans-serif"],
        ui: ["'Plus Jakarta Sans'", "sans-serif"],
      },
      letterSpacing: {
        tightest2: "-0.04em",
      },
    },
  },
  plugins: [],
}

