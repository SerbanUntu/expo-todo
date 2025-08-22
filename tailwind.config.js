/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./components/**/*.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "rgb(var(--color-primary))",
        },
        destructive: {
          DEFAULT: "rgb(var(--color-destructive))",
        },
      },
    },
  },
  plugins: [
    ({ addBase }) => {
      addBase({
        // Light mode variables
        ":root": {
          "--color-primary": "217 165 20",
          "--color-destructive": "222 57 75",
        },
        // Dark mode variables
        ".dark": {
          "--color-primary": "0 0 100",
          "--color-destructive": "0 100 0",
        },
      });
    },
  ],
};
