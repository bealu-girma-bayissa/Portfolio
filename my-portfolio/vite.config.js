import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Generate source maps for production debugging
    sourcemap: true,
    // Rollup options for chunk optimization
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendor dependencies into a separate chunk
          'vendor': ['react', 'react-dom'],
        },
      },
    },
  },
})
