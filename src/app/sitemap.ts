import { MetadataRoute } from 'next';
import { businessConfig } from '@/config/business';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = businessConfig.domain;
  const currentDate = new Date().toISOString();

  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/solar-solutions', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/solar-solutions/on-grid', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/solar-solutions/off-grid', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/solar-solutions/hybrid', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/net-metering', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/government-solar-subsidy', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/projects', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/faqs', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/terms-and-conditions', priority: 0.3, changeFrequency: 'yearly' },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: currentDate,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
