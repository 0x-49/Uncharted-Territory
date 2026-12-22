import { MetadataRoute } from 'next';
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://joinunchartedterritory.com';
  return [
    { url: baseUrl + "", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 1 },
    { url: baseUrl + "/blog", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/glossary", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/vs/warrior-trading", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/vs/bear-bull-traders", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/blog/uncharted-territory-review", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/blog/uncharted-territory-vs-warrior-trading", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/blog/best-trading-discord-communities-2026", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/blog/what-is-pre-market-trading", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/blog/are-trading-discords-worth-it", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/blog/day-trading-vs-swing-trading", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/blog/what-is-deepvue-ai", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/blog/trading-risk-management-guide", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/blog/how-to-choose-a-trading-community", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/blog/uncharted-territory-vs-bear-bull-traders", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/blog/trading-psychology-for-beginners", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/privacy", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + "/terms", lastModified: new Date('2026-12-11'), changeFrequency: 'monthly' as const, priority: 0.6 },
  ];
}
