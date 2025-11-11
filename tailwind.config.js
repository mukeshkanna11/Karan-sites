/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",  // ✅ Includes all React component files
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        'primary': '#6366f1',
        'accent': '#3b82f6',
      },
      boxShadow: {
        glow: '0 0 20px rgba(99,102,241,0.4)',
      },
    },
  },
  plugins: [],
};
