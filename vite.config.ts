import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { fileURLToPath } from 'node:url';
import { securityHeaders } from './security.config.mjs';

export default defineConfig(({command}) => ({
 cacheDir: '.vite-trace-cache',
 optimizeDeps: {entries:['src/main.tsx']},
 server: {host:'127.0.0.1',port:8080,strictPort:true,allowedHosts:['localhost'],cors:false,headers:securityHeaders(true),watch:{ignored:['**/node_modules-before-security/**']}},
 preview: {host:'127.0.0.1',port:4173,strictPort:true,allowedHosts:['localhost'],cors:false,headers:securityHeaders()},
 plugins:[react(),{name:'trace-build-csp',transformIndexHtml(html){
  if(command!=='build') return html;
  const policy=securityHeaders()['Content-Security-Policy'].replace("; frame-ancestors 'none'",'');
  return html.replace('<head>','<head><meta http-equiv="Content-Security-Policy" content="'+policy+'">');
 }}],
 resolve:{alias:{'@':fileURLToPath(new URL('./src',import.meta.url))}},
}));
