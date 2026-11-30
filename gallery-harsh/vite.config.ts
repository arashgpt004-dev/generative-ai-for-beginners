import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The Base44 sandbox serves the preview through a public proxied host, which the
// Vite dev server's host check rejects. Allow that host family only when the
// platform preview flag is set; plain local development keeps Vite's defaults.
const previewMode = process.env.BASE44_PREVIEW_MODE === '1'
const publicSuffix = process.env.BASE44_PUBLIC_HOST_SUFFIX || ''
// The preview host is "<port>-<suffix>", so the wildcard has to cover the
// suffix's parent domain rather than the suffix itself.
const publicParent = publicSuffix.split('.').slice(-2).join('.')
const previewHosts = previewMode
  ? [
      publicParent && `.${publicParent}`,
      process.env.BASE44_SANDBOX_HOST_DOMAIN && `.${process.env.BASE44_SANDBOX_HOST_DOMAIN}`,
    ].filter((host): host is string => Boolean(host))
  : []

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    ...(previewHosts.length > 0
      ? {
          allowedHosts: ['.localhost', ...previewHosts],
          hmr: { protocol: 'wss', clientPort: 443 },
        }
      : {}),
  },
})
