/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.astro"],
  theme: {
    extend: {
      colors: {
        // Error 24's own colours.
        sea: "#0b4f4c",
        foam: "#cfe5dd",
        ink: "#12282a",
        // Stagely's colours, only for the panel that features it.
        stagely: { plum: "#592d4a", butter: "#f2dc99", gold: "#d9af62", ink: "#261a26" },
      },
      fontFamily: {
        // Overpass is based on the lettering used on road signs.
        sans: ["Overpass", "Helvetica Neue", "Arial", "sans-serif"],
        // Stagely's heading font, only for the panel that features it.
        stagely: ["Fraunces", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
