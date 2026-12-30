export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0F1117',
        deep: '#0B0D12',
        card: '#171B24',
        inset: '#1E2430',
        stroke: '#323A4B',
        navborder: '#2A303E',
        accent: '#FF6B2C',
        secondary: '#6FA8DC',
        'secondary-tint': 'rgba(111, 168, 220, 0.14)',
        'secondary-text': '#93C5FD',
        inktext: '#EDEBE6',
        muted: '#9AA3B2',
        void: '#050608',
      },
      fontFamily: {
        display: ['Space Grotesk', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'neo-xs': '2px 2px 0px #050608',
        'neo-sm': '4px 4px 0px #050608',
        'neo-md': '4px 4px 0px #050608',
        'neo-lg': '6px 6px 0px #050608',
      },
    },
  },
};
