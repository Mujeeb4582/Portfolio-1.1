import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/app/lib/constant'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date() /* the page is static, so this is the deploy date */,
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
