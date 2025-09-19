// playwright.config.js
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    headless: false,  // 👈 Esto abre el navegador
    viewport: { width: 1280, height: 720 },
    screenshot: 'on',
    video: 'on-first-retry',
  },
  reporter: [['html', { open: 'never' }]], // Genera reporte HTML
});