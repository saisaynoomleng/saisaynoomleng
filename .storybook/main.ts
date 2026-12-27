import { defineMain } from '@storybook/nextjs-vite/node';
import { mergeConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineMain({
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
  ],
  framework: '@storybook/nextjs-vite',
  staticDirs: ['../public'],
  viteFinal: (config) => {
    return mergeConfig(config, {
      plugins: [tailwindcss()],
    });
  },
});
