import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:8787',
        changeOrigin: true,
      },
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React framework
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          
          // State management
          'state-vendor': ['@tanstack/react-query', 'zustand'],
          
          // Heavy libraries that benefit most from separate chunks
          'pdf-reader': ['react-pdf'],
          'epub-reader': ['react-reader'],
          'charts': ['recharts'],
          'editor': ['@uiw/react-md-editor'],
          
          // UI utilities and helpers
          'ui-utils': [
            'class-variance-authority',
            'clsx',
            'tailwind-merge',
            'sonner',
            'next-themes',
            'lucide-react',
            'date-fns',
            'react-hook-form',
            '@hookform/resolvers',
            'react-markdown',
            'zod',
            'cmdk',
            'vaul'
          ]
        },
      },
    },
  },
}));