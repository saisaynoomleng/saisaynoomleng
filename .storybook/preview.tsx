import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { withThemeByClassName } from '@storybook/addon-themes';
import { definePreview, type ReactRenderer } from '@storybook/nextjs-vite';

import '@fontsource/space-grotesk';
import '@fontsource/gugi';
import './styles.css';
import '../src/app/globals.css';
import { Toaster } from '../src/components/ui/sonner';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster closeButton richColors position="bottom-center" />
      </>
    ),
    withThemeByClassName<ReactRenderer>({
      themes: {
        light: 'light',
        dark: 'dark',
      },
      defaultTheme: 'dark',
    }),
  ],
});
