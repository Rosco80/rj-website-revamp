import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 6000,
    rollupOptions: {
      // The SSR build (src/entry-server.jsx, used only for prerendering) externalises
      // node_modules, so vendor manual chunks apply to the client build only.
      output: isSsrBuild
        ? {}
        : {
          manualChunks: {
            // No Sanity manual chunk: forcing `sanity` here pulled the whole Studio (~5 MB) into a
            // chunk modulepreloaded on every page. Rollup's automatic splitting keeps the client
            // with Blog/BlogPost and the Studio inside StudioPage's lazy chunk.
            'lucide-vendor': ['lucide-react'],
          }
        }
    }
  }
}))
