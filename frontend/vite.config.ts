import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    allowedHosts: [
      "sgtlxnqd-5173.brs.devtunnels.ms",
      "sgtlxnqd-3000.brs.devtunnels.ms",
    ],
  },
  plugins: [react()],
})
