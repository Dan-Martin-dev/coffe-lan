import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  output: 'static', // Static for landing pages (best performance on Cloudflare Pages)
  image: {
    // Easy to swap to Bunny CDN later by changing domains here
    domains: ['localhost', 'images.unsplash.com'],
    remotePatterns: [{ protocol: 'https' }],
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
