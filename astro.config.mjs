// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// Web expositor 100 % estática (sin base de datos ni panel).
export default defineConfig({
  site: 'https://www.eventosvortice.com',
  trailingSlash: 'never',
  adapter: vercel({
    // Vercel redimensiona las fotos y las sirve en AVIF/WebP.
    imageService: true,
    imagesConfig: {
      sizes: [320, 480, 640, 960, 1280, 1600],
      formats: ['image/avif', 'image/webp'],
      minimumCacheTTL: 31536000,
    },
  }),
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
