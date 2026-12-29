import type { MetadataRoute } from 'next'
import { CASE_STUDIES } from '@/constants/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://minar.agency'
  
  const static_pages = [
    { url: base, priority: 1.0 },
    { url: `${base}/services`, priority: 0.8 },
    { url: `${base}/case-studies`, priority: 0.8 },
    { url: `${base}/contact`, priority: 0.9 },
  ]
  
  const case_study_pages = CASE_STUDIES.map(cs => ({
    url: `${base}/case-studies/${cs.slug}`,
    priority: 0.7,
  }))
  
  return [...static_pages, ...case_study_pages].map(page => ({
    ...page,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
  }))
}
