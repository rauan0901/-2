export function securityHeaders(development = false) {
 const policy = ["default-src 'self'", `script-src 'self'${development ? " 'unsafe-inline'" : ''}`, "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:", "font-src 'self'", `connect-src 'self' https://ipapi.co${development ? ' ws://127.0.0.1:* ws://localhost:*' : ''}`, "object-src 'none'", "base-uri 'none'", "frame-src 'none'", "frame-ancestors 'none'", "form-action 'self'", "worker-src 'self' blob:"].join('; ');
 return {'Content-Security-Policy':policy,'X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Permissions-Policy':'camera=(), microphone=(), geolocation=()','Cross-Origin-Opener-Policy':'same-origin'};
}
