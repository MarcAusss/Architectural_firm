import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'GrandArch Design Studio',
    short_name: 'GrandArch',
    description: 'Architecture and interior design studio based in Manila, Philippines.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FCFCFC',
    theme_color: '#080807',
    icons: [{ src: '/favicon.ico', sizes: 'any', type: 'image/x-icon' }],
  };
}
