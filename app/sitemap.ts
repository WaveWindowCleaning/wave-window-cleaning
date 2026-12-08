import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return [
    { url: SITE.url, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE.url}/quote`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE.url}/solar-panel-cleaning`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/window-cleaning-washington-ut`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/window-cleaning-hurricane-ut`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/hard-water-stain-removal`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/es`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE.url}/privacy`, lastModified, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE.url}/terms`, lastModified, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE.url}/accessibility`, lastModified, changeFrequency: 'yearly', priority: 0.2 },
  ]
}
