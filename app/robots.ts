import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://mujeeb-portfolio-v1.vercel.app/sitemap.xml',
  }
}
