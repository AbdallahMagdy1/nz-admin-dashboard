/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
 
    // Or if using `src` directory:
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Light theme colors (default)
        light: {
          primary: '#4F46E5', // Indigo 600
          secondary: '#6366F1', // Indigo 500
          background: '#F9FAFB', // Gray 50
          surface: '#FFFFFF', // White
          text: '#1F2937', // Gray 900
          muted: '#6B7280', // Gray 500
          border: '#E5E7EB', // Gray 200
        },
        // Dark theme colors
        dark: {
          primary: '#818CF8', // Indigo 400
          secondary: '#A5B4FC', // Indigo 300
          background: '#111827', // Gray 900
          surface: '#1F2937', // Gray 800
          text: '#F9FAFB', // Gray 50
          muted: '#9CA3AF', // Gray 400
          border: '#374151', // Gray 700
        },
      },
      // Custom font families, etc. can be added here
    },
  },
  plugins: [],
}
