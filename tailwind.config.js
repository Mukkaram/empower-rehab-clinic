/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        clinic: {
              950: "#2C5A73",   // Soft sky blue — lightest shade that still holds white text
              900: "#3B7191",
              800: "#4E88A8",
              700: "#6AA0BC",
              600: "#8DBAD1",
            },
            coral: {
              600: "#3FA893",   // Soft mint accent
              500: "#5CC2AC",
              400: "#8AD9C6",
              100: "#E9FAF5",
            },
            sand: {
              50:  "#FDFCFA",   // Airy, almost-white warm neutral
              100: "#F6F2EC",
              200: "#EAE3D6",
            },
            sage: {
              200: "#E6F3E9",   // Pale, breathable green
              300: "#D0E9D6",
              400: "#AAD4B5",
            },
            gold: {
              500: "#E0AD66",   // Soft warm amber for ratings
            },
            ink: {
              900: "#33454C",   // Gentle charcoal-blue, not harsh black
              700: "#57696F",
              500: "#7C8B90",
            },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      borderRadius: {
        clinic: "1.25rem",
      },
    },
  },
  plugins: [],
};
