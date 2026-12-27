/**
 * This configuration file lets you run `$ sanity [command]` in this folder
 * Go to https://www.sanity.io/docs/cli to learn more.
 **/

import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: 'a9gf0xp7',
    dataset: 'production',
  },
  deployment: {
    autoUpdates: false,
    appId: 'l65h4wjzmja8fzmvysrwmb2q',
  },
  typegen: {
    path: './src/**/*.{js,ts,jsx,tsx}',
    schema: './src/sanity/extract.json',
    generates: './src/sanity/types.ts',
  },
});
