/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
clinic: {
  950: "#082F49",    // Deep clinical navy
  900: "#0B4661",
  800: "#14657D",
  700: "#247F93",
  600: "#3B9AAF",
},
coral: {
  600: "#087F8C",    // Calm healthcare teal accent
  500: "#149EAE",
  400: "#55C3CC",
  100: "#DDF5F5",
},
sand: {
  50:  "#F7FBFC",
  100: "#EAF4F6",
  200: "#D8E9ED",
},
sage: {
  200: "#D7F0EC",
  300: "#B8DFDB",
  400: "#8EC8C5",
},
gold: {
  500: "#D49A3A",    // Warm contrast for patient ratings
},
ink: {
  900: "#102A36",
  700: "#3E5B66",
  500: "#6D8790",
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
