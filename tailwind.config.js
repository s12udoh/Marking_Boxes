/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./data/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fff8ed",
        ink: "#263238",
        leaf: "#4f8f74",
        skysoft: "#d9ecff",
        peach: "#ffd9bf"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(38, 50, 56, 0.12)"
      },
      animation: {
        floaty: "floaty 5s ease-in-out infinite",
        rise: "rise 0.35s ease-out both"
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        },
        rise: {
          "0%": { opacity: 0, transform: "translateY(8px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: []
};
