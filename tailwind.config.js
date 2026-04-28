/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Manrope", "ui-sans-serif", "sans-serif"],
      },
      colors: {
        night: "#071014",
        panel: "#0b151c",
        line: "#18313e",
      },
      boxShadow: {
        glow: "0 0 36px rgba(20, 184, 166, 0.18)",
      },
    },
  },
  plugins: [],
};
