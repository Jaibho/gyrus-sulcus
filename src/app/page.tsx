import HomeClient from './HomeClient'
import { getAllArticles, getMcqCount, toSummary } from '@/lib/content'

// Server wrapper for the homepage: the latest articles and the real article /
// MCQ totals are fetched here so they appear in the HTML without JavaScript.
export const revalidate = 600

export default async function HomePage() {
  const [all, mcqCount] = await Promise.all([getAllArticles(), getMcqCount()])
  const latest = all.slice(0, 10).map((a) => {
    const s = toSummary(a)
    return {
      slug: s.slug, title: s.title, title_en: s.title_en, category: s.category,
      excerpt: s.excerpt, excerpt_en: s.excerpt_en, created_at: s.created_at,
    }
  })
  return <HomeClient initialArticles={latest} articleCount={all.length} mcqCount={mcqCount} />
}
