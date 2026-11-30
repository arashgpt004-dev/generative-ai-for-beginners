import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The sandbox preview reaches the dev server through a proxied host, so the
// allowed hosts are derived from the Base44 environment variables when they
// are present. Outside the sandbox the list stays empty (Vite default).
const previewHosts = [
  process.env.BASE44_PUBLIC_HOST_SUFFIX && `3000-${process.env.BASE44_PUBLIC_HOST_SUFFIX}`,
  process.env.BASE44_SANDBOX_HOST_DOMAIN && `.${process.env.BASE44_SANDBOX_HOST_DOMAIN}`,
].filter(Boolean) as string[]

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: previewHosts.length > 0 ? previewHosts : undefined,
    watch: process.env.BASE44_PREVIEW_MODE === '1' ? { usePolling: true, interval: 300 } : undefined,
  },
})
