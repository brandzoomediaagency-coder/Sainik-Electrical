/** @type {import('tailwindcss').Config} */
// Color tokens restored to match the site's previous (red/amber/slate) visual
// design, per client request. Token names (blue/green/gold) are kept as-is so
// existing component class names didn't need to change — `brand-blue` now
// holds the red family, `brand-gold` the amber family, and `brand-green` the
// emerald family used for WhatsApp/success accents.
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            DEFAULT: '#E31718',
            50: '#FEF2F2',
            100: '#FEE2E2',
            200: '#FECACA',
            300: '#FCA5A5',
            400: '#F87171',
            500: '#E31718',
            600: '#C81314',
            700: '#991B1B',
            800: '#7F1D1D',
            900: '#5C1414',
            950: '#3A0C0C',
          },
          green: {
            DEFAULT: '#047857',
            50: '#ECFDF5',
            100: '#D1FAE5',
            200: '#A7F3D0',
            300: '#6EE7B7',
            400: '#34D399',
            500: '#10B981',
            600: '#059669',
            700: '#047857',
            800: '#065F46',
            900: '#064E3B',
          },
          gold: {
            DEFAULT: '#FCB608',
            50: '#FFFBEB',
            100: '#FEF3C7',
            200: '#FDE68A',
            300: '#FCD34D',
            400: '#FBBF24',
            500: '#FCB608',
            600: '#E5A507',
            700: '#B45309',
            800: '#92400E',
            900: '#78350F',
          },
          whatsapp: '#25D366',
          'whatsapp-dark': '#128C7E',
        },
      },
      fontFamily: {
        sans: [
          'var(--font-dm-sans)',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Arial',
          'sans-serif',
        ],
        display: [
          'var(--font-manrope)',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
      boxShadow: {
        'brand-glow': '0 0 25px rgba(227, 23, 24, 0.15)',
        'gold-glow': '0 0 25px rgba(252, 182, 8, 0.2)',
        premium: '0 10px 30px -5px rgba(15, 23, 42, 0.08), 0 4px 6px -2px rgba(15, 23, 42, 0.04)',
        'premium-hover': '0 20px 40px -10px rgba(15, 23, 42, 0.15), 0 10px 15px -3px rgba(15, 23, 42, 0.06)',
      },
      backgroundImage: {
        'sun-radial': 'radial-gradient(circle at 30% 20%, rgba(252,182,8,0.18), transparent 60%)',
      },
    },
  },
  plugins: [],
};
