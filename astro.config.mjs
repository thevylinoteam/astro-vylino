import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: 'https://archana-yadav-portfolio-demo.pages.dev',
  integrations: [mdx(), tailwind()]
});
