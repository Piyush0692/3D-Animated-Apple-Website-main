import { sentryVitePlugin } from "@sentry/vite-plugin";
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), sentryVitePlugin({
    org: "jsm-x9",
    project: "javascript-react"
  })],
  base: process.env.VITE_BASE_PATH || '/3D-Animated-Apple-Website-main',

  build: {
    sourcemap: true
  }
})