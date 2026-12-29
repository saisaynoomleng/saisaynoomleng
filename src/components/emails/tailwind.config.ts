import { pixelBasedPreset, type TailwindConfig } from 'react-email';

export default {
  darkMode: ['variant', '&:not(.light *)'],
  presets: [pixelBasedPreset],
  theme: {
    extend: {
      colors: {
        primary: '#8ceebf',
        secondary: '#a78bfa',
        accent: '#fdb330',
        red: '#cf203e',
      },
    },
  },
} satisfies TailwindConfig;
