import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://dwh-tech-preview.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/work', '/about', '/legal'];
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date('2026-12-27'),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));
}
