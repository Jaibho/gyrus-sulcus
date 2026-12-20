import type { MetadataRoute } from 'next'
import { getAllArticles, ARTICLES_PAGE_SIZE as PAGE_SIZE } from '@/lib/content'
import { getQuizDays } from '@/lib/mcqs'
import { getDownloads } from '@/lib/downloads'
import { BANKS, getTopicSets } from '@/lib/practice'

// Canonical production domain (Cloudflare → Vercel). Keep in sync with robots.txt.
const BASE = 'https://gyrussulcus.com'

// Rebuilt every 10 minutes so newly approved daily articles are listed.
export const revalidate = 600

// Content-rich, indexable pages only. We deliberately exclude /admin, /login,
// /store and 'ras-english' (a "Coming Soon" placeholder).
const STATIC_PATHS = [
  '', 'tests', 'tests/archive', 'articles', 'current-affairs', 'courses', 'resources', 'downloads', 
  'about', 'contact', 'privacy', 'disclaimer', 'terms',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const articles = await getAllArticles()

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((p) => ({
    url: p ? `${BASE}/${p}` : BASE,
    lastModified: p === '' || p === 'articles' || p === 'current-affairs' ? (articles[0] ? new Date(articles[0].created_at) : now) : now,
    changeFrequency: p === '' || p === 'tests' || p === 'articles' || p === 'current-affairs' ? 'daily' : 'monthly',
    priority: p === '' ? 1 : p === 'tests' || p === 'articles' || p === 'current-affairs' ? 0.9 : 0.5,
  }))

  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE))
  const listPages: MetadataRoute.Sitemap = Array.from({ length: totalPages - 1 }, (_, i) => ({
    url: `${BASE}/articles/archive/${i + 2}`,
    changeFrequency: 'daily' as const,
    priority: 0.4,
  }))

  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${BASE}/articles/${a.slug}`,
    lastModified: a.created_at ? new Date(a.created_at) : now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const testEntries: MetadataRoute.Sitemap = (await getQuizDays()).map((d) => ({
    url: `${BASE}/tests/${d}`,
    lastModified: new Date(`${d}T00:00:00+05:30`),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const downloadEntries: MetadataRoute.Sitemap = getDownloads().map((d) => ({
    url: `${BASE}/downloads/${d.id}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const practiceEntries: MetadataRoute.Sitemap = BANKS.flatMap((b) => [
    `${BASE}/practice/${b.key}`,
    ...getTopicSets(b.key).flatMap((t) => Array.from({ length: t.sets }, (_, i) => `${BASE}/practice/${b.key}/${t.key}/${i + 1}`)),
  ]).map((url) => ({ url, changeFrequency: 'monthly' as const, priority: 0.6 }))

  return [...staticEntries, ...downloadEntries, ...practiceEntries, ...testEntries, ...listPages, ...articleEntries]
}
