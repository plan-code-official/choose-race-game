import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { imagetools } from 'vite-imagetools';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    imagetools({
      defaultDirectives: (url) => {
        if (/\.(png|jpe?g)$/i.test(url.pathname)) {
          const isBg = /BG\.png$/i.test(url.pathname);
          return new URLSearchParams({
            format: 'webp',
            quality: '82',
            w: isBg ? '1600' : '1280',
            withoutEnlargement: 'true',
          });
        }
        return new URLSearchParams();
      },
    }),
  ],
  server: {
    port: 5174,
  }
});
