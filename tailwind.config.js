/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', "system-ui", "sans-serif"],
        body: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#F8F4EC",
          200: "#EDE5D5",
        },
        ink: {
          50: "#F5F5F5",
          100: "#E0E0E0",
          200: "#9E9E9E",
          300: "#616161",
          400: "#424242",
          500: "#212121",
          600: "#1A1A1A",
          700: "#141414",
          800: "#0D0D0D",
          900: "#080808",
        },
        accent: {
          DEFAULT: "#C9A96E",
          light: "#E8D5B0",
          dark: "#A68B4B",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
