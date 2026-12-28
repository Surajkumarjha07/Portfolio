import type { MetadataRoute } from 'next'
import { profile } from './data/content'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: profile.url }, { url: `${profile.url}${profile.resume}` }]
}
