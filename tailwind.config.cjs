/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          // Primary corporate blue
          DEFAULT: "#0B4F9B",
          // Soft blue background
          soft: "#E6F0FA",
          // Accent blue for highlights
          accent: "#1D4ED8",
          // Professional green for positive / primary text
          green: "#0F766E",
          // Professional red for alerts / negative text
          red: "#B91C1C"
        }
      }
    }
  },
  plugins: []
};


