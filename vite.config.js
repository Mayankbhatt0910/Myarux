import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  ssr: { noExternal: ['gsap'] },
  server: { proxy: { '/api': 'http://localhost:3000' } },
  build: isSsrBuild
    ? {}
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules/three') || id.includes('@react-three')) {
                return 'three-vendor'
              }
            }
          }
        }
      }
}))