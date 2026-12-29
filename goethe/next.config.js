/*
 * Security headers on every page. The site loads its own files, Vercel statistics
 * and the shared Supabase project (accounts); no camera, microphone or location until the oral practice opens.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self' https://va.vercel-scripts.com https://losobefiezietwpurwok.supabase.co",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(process.env.VERCEL ? ['upgrade-insecure-requests'] : []),
].join('; ');

/** @type {import('next').NextConfig} */
module.exports = {
  // Images déjà compressées : on les sert telles quelles (le quota d’optimisation Vercel du compte est épuisé).
  images: { unoptimized: true },
  trailingSlash: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  // Ancienne adresse : tout renvoie vers deutsch.paulworldtravel.com, en gardant le chemin.
  async redirects() {
    return [
      // Plus de comptes élèves : ces pages renvoient vers l’accueil.
      ...['/inscription', '/inscription/', '/espace', '/espace/', '/espace/vocabulaire', '/espace/vocabulaire/'].map((source) => ({ source, destination: '/', permanent: false })),
      { source: '/:path*', has: [{ type: 'host', value: 'goethe.paulworldtravel.com' }], destination: 'https://deutsch.paulworldtravel.com/:path*', permanent: true },
    ];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'Content-Security-Policy', value: csp },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
      ],
    }];
  },
};
