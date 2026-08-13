import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    // Relative base: the built site works from the repo root, from a GitHub Pages
    // project path (/Hox-Infotech/) and from a custom domain without a rebuild.
    base: './',

    plugins: [react()],

    build: {
        // Bundles land in dist/build/ so they never mix with the hand-maintained
        // files copied from public/ (dist/assets/images/hox-infotech-logo.png is
        // referenced by the JSON-LD and sitemap — that path must not change).
        assetsDir: 'build',
    },
});
