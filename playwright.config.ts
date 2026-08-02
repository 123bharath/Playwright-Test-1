import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: 'html',
  testDir: './tests',
  use: {
    baseURL: 'https://www.saucedemo.com/',
  },
});