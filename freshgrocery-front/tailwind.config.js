/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      animation: {
        "spin-slow": "spin 3s linear infinite",
        "loading-bar": "loadingBar 3s ease-in-out",
      },
      keyframes: {
        loadingBar: {
          "0%": { width: "0%" },
          "50%": { width: "80%" },
          "100%": { width: "100%" },
        },
      },
    },
  },
};
