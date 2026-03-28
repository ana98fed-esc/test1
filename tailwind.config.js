/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: 'var(--color-surface)',
        page: 'var(--color-page)',
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
        },
        border: 'var(--color-border)',
        muted: 'var(--color-muted)',
      },
      fontFamily: {
        heading: ['Aeroport', '"Open Sans"', 'sans-serif'],
        body: ['"Open Sans"', 'sans-serif'],
      },
      spacing: {
        3: 'var(--space-12)',
        4: 'var(--space-16)',
        6: 'var(--space-24)',
        12: 'var(--space-48)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        flag: 'var(--radius-flag)',
      },
      maxWidth: {
        content: '58.75rem',
      },
      fontSize: {
        h3: ['var(--font-size-h3)', { lineHeight: 'var(--line-height-h3)', fontWeight: '700' }],
        'body-m': ['var(--font-size-body-m)', { lineHeight: 'var(--line-height-body)', fontWeight: '400' }],
        'body-l': ['var(--font-size-body-l)', { lineHeight: 'var(--line-height-body)', fontWeight: '400' }],
        'subtitle-m': ['var(--font-size-subtitle-m)', { lineHeight: 'var(--line-height-body)', fontWeight: '600' }],
        'subtitle-l': ['var(--font-size-subtitle-l)', { lineHeight: 'var(--line-height-body)', fontWeight: '600' }],
      },
      boxShadow: {
        none: 'none',
      },
    },
  },
  plugins: [],
};
