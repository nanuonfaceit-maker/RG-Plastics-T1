/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
      },
      colors: {
        // Tally Prime Official Palette
        tally: {
          dark: '#00253d',        // Title bar & bottom bar
          navy: '#003859',        // Action ribbon & header buttons
          teal: '#004b6e',        // Gateway header, voucher title bar
          'teal-dark': '#00344d', // Header accents
          'teal-light': '#00628f',
          canvas: '#dbe7ee',      // The iconic Tally pale blue-grey canvas
          panel: '#ffffff',       // Content & form panels
          'panel-alt': '#f2f7fa',  // Alternating row background
          border: '#8caebd',      // 1px crisp borders
          'border-dark': '#557e96',
          yellow: '#fed843',      // The legendary Tally yellow selection cursor
          'yellow-hover': '#f5cb28',
          hotkey: '#a61a1a',      // Hotkey underline / red accelerator
          'btn-bar': '#c2d7e4',   // Right-side function button bar
          btn: '#edf4f8',         // Function button background
          'btn-border': '#7ea1b5',// Function button border
          text: '#0d222f',        // Primary text
          'text-muted': '#4a6777',// Secondary label text
        },
        // Mikael Dental Authentic Clinic Palette (Derived from physical clinic photos)
        mikael: {
          teal: {
            DEFAULT: '#1E8E82',
            hover: '#166E65',
            soft: '#E6F4F2',
            50: '#F0FAF8',
            100: '#D9F3EF',
            600: '#1E8E82',
            700: '#166E65',
            800: '#11544D',
          },
          slate: {
            DEFAULT: '#384955',
            dark: '#26323C',
            light: '#5A6B78',
            soft: '#F1F4F6',
            50: '#F8FAFB',
            100: '#F1F4F6',
            200: '#E1E6EA',
            300: '#BAC4CB',
            700: '#384955',
            800: '#26323C',
            900: '#1A2229',
          },
          teak: {
            DEFAULT: '#C49258',
            dark: '#986831',
            soft: '#FBF6F0',
            100: '#F7EDDF',
            600: '#C49258',
            700: '#986831',
          },
          crimson: {
            DEFAULT: '#DC2626',
            hover: '#B91C1C',
            soft: '#FEF2F2',
            50: '#FFF5F5',
            100: '#FEE2E2',
            600: '#DC2626',
            700: '#B91C1C',
          },
          amber: {
            DEFAULT: '#E5A93B',
            dark: '#B8801A',
            soft: '#FEF9EE',
            100: '#FEF3D6',
            500: '#E5A93B',
            600: '#D4962A',
          },
          sage: {
            DEFAULT: '#657F3A',
            soft: '#F2F6ED',
            100: '#E5EDDC',
            600: '#657F3A',
            700: '#4F642D',
          },
          linen: '#FAF7F2',
          sand: '#F4EFEA',
          charcoal: '#1F2428',
          border: '#E5E0D8',
        },
        // Catppuccin Mocha Official Palette
        ctp: {
          rosewater: '#f5e0dc',
          flamingo: '#f2cdcd',
          pink: '#f5c2e7',
          mauve: '#cba6f7',
          red: '#f38ba8',
          maroon: '#eba0ac',
          peach: '#fab387',
          yellow: '#f9e2af',
          green: '#a6e3a1',
          teal: '#94e2d5',
          sky: '#89dceb',
          sapphire: '#74c7ec',
          blue: '#89b4fa',
          lavender: '#b4befe',
          text: '#cdd6f4',
          subtext1: '#bac2de',
          subtext0: '#a6adc8',
          overlay2: '#9399b2',
          overlay1: '#7f849c',
          overlay0: '#6c7086',
          surface2: '#585b70',
          surface1: '#45475a',
          surface0: '#313244',
          base: '#1e1e2e',
          mantle: '#181825',
          crust: '#11111b',
        },
        // Clean enterprise color palette mapping
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        cyan: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
          950: '#083344',
        },
        emerald: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        amber: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24', // Standard Tailwind amber-400 restored
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
        rose: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
          950: '#4c0519',
        },
      },
      boxShadow: {
        'warm-sm': '0 1px 2px 0 rgba(38, 50, 60, 0.05)',
        'warm-md': '0 4px 6px -1px rgba(38, 50, 60, 0.08), 0 2px 4px -1px rgba(38, 50, 60, 0.04)',
        'warm-lg': '0 10px 15px -3px rgba(38, 50, 60, 0.08), 0 4px 6px -2px rgba(38, 50, 60, 0.04)',
        'warm-xl': '0 20px 25px -5px rgba(38, 50, 60, 0.10), 0 10px 10px -5px rgba(38, 50, 60, 0.04)',
      },
    },
  },
  plugins: [],
};
