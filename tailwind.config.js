export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: { paper: "var(--paper)", ink: "var(--ink)", oxide: "var(--oxide)" },
      fontFamily: { serif: ["var(--serif)"] },
    },
  },
  plugins: [],
};
