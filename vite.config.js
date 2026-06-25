import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";

// El portal del personal usa el 5173; este portal del cliente usa el 5174.
export default defineConfig({
  plugins: [react(),tailwindcss(),],
  server: {
    port: 5174,
    strictPort: true,
  },
})
