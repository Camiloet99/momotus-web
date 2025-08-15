/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#0B4A78",
        brandLight: "#2E85C6",
        brandSoft: "#E9F5FC",
        ink: "#0E1A23",
      }
    },
  },
  plugins: [],
};