// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Alamat website dipakai untuk SEO. Di Vercel terisi otomatis.
// Kalau sudah punya domain sendiri, isi SITE_URL di pengaturan Vercel, misalnya https://edutrip.id
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercel ? `https://${vercel}` : 'http://localhost:4321');

export default defineConfig({
  site,
  integrations: [sitemap()],
});
