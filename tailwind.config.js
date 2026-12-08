/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        slatebg: {
          950: '#181c23',
          900: '#1f242d',
          850: '#262c37',
          800: '#323946',
          700: '#3f4859',
        },
        steel: {
          DEFAULT: '#6ea0d1',
          hover: '#86b2dc',
          soft: '#8cb7e0',
          muted: '#5783ae',
          ink: '#11161d',
        },
        ink: {
          primary: '#ffffff',
          secondary: '#d4dde8',
          muted: '#a8b6c8',
        },
        dark: {
          950: '#181c23',
          900: '#1f242d',
          850: '#262c37',
          800: '#323946',
          700: '#3f4859',
          600: '#4b5568',
        },
        primary: {
          DEFAULT: '#6ea0d1',
          hover: '#86b2dc',
          light: '#8cb7e0',
        },
      },
      fontFamily: {
        sans: ['"Roboto Slab"', 'Georgia', 'serif'],
        heading: ['"Roboto Slab"', 'Georgia', 'serif'],
        display: ['"Roboto Slab"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
        'float': 'float 5s ease-in-out infinite',
        'spin-slow': 'spin 36s linear infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.04)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      }
    },
  },
  plugins: [],
}
