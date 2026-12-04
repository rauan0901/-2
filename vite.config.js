import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

const policy = (development) => [
  "default-src 'self'", "script-src 'self'" + (development ? " 'unsafe-inline'" : ''),
  "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:",
  "connect-src 'self' https://ipapi.co" + (development ? ' ws://127.0.0.1:* ws://localhost:*' : ''),
  "object-src 'none'", "base-uri 'none'", "frame-src 'none'", "form-action 'self'",
].join('; ');
const headers = (development) => ({
  'Content-Security-Policy': policy(development) + "; frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
});

export default defineConfig({
  // Относительная база работает и в подпапке GitHub Pages.
  base: './',
  plugins: [react(), {
    name: 'trace-production-policy', apply: 'build',
    transformIndexHtml(html) { return html.replace('<head>', '<head>\n    <meta http-equiv="Content-Security-Policy" content="' + policy(false) + '">'); },
  }],
  server: { host: '127.0.0.1', port: 8080, strictPort: true, cors: false, headers: headers(true) },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true, headers: headers(false) },
  optimizeDeps: { entries: ['src/main.jsx'] },
});
