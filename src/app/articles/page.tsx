import ArticleList from './ArticleList'
import { getAllArticles, toSummary, ARTICLES_PAGE_SIZE as PAGE_SIZE } from '@/lib/content'

// Server-rendered: titles, links, dates and excerpts are in the HTML itself.
export const revalidate = 600

export default async function ArticlesPage() {
  const all = await getAllArticles()
  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE))
  return (
    <ArticleList
      articles={all.slice(0, PAGE_SIZE).map(toSummary)}
      page={1}
      totalPages={totalPages}
      total={all.length}
    />
  )
}
