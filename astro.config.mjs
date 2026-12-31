import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // global.css already loads Tailwind's base styles.
  integrations: [tailwind({ applyBaseStyles: false })],
  output: 'static',
});
