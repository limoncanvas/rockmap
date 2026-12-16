/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontSize: {
        // Used by the treemap tile prices (text-tiny); Tailwind has no
        // built-in tiny size, so without this the class emits no CSS.
        tiny: ['0.625rem', { lineHeight: '0.875rem' }],
      },
      colors: {
        'dark': {
          '900': '#111827',
          '800': '#1F2937',
          '700': '#374151',
          '600': '#4B5563',
          '500': '#6B7280',
        },
      },
    },
  },
  plugins: [],
} 