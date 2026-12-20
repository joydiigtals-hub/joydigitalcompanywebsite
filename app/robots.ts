import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/thank-you', '/*?*'],
        crawlDelay: 10,
      },
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'PerplexityBot',
          'ClaudeBot',
          'Google-Extended',
          'bingbot',
          'Applebot-Extended',
          'Meta-ExternalAgent',
        ],
        allow: '/',
        disallow: ['/api/', '/admin/', '/thank-you', '/*?*'],
        crawlDelay: 10,
      },
      {
        userAgent: [
          'Bytespider',
          'PetalBot',
          'MJ12bot',
          'SemrushBot',
          'AhrefsBot',
          'DotBot',
          'BLEXBot',
          'DataForSeoBot',
          'CCBot',
        ],
        disallow: '/',
      },
    ],
    sitemap: 'https://www.joydigital.in/sitemap.xml',
    host: 'https://www.joydigital.in',
  };
}

