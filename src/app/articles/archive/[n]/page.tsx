import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import ArticleList from '../../ArticleList'
import { getAllArticles, toSummary, ARTICLES_PAGE_SIZE as PAGE_SIZE } from '@/lib/content'

export const revalidate = 600
export const dynamicParams = true

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params
  return {
    title: `Articles — Page ${n}`,
    alternates: { canonical: `/articles/archive/${n}` },
  }
}

export async function generateStaticParams() {
  const all = await getAllArticles()
  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE))
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({ n: String(i + 2) }))
}

export default async function ArticlesPageN({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params
  const page = Number(n)
  if (!Number.isInteger(page) || page < 1) notFound()
  if (page === 1) redirect('/articles')
  const all = await getAllArticles()
  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE))
  if (page > totalPages) notFound()
  const start = (page - 1) * PAGE_SIZE
  return (
    <ArticleList
      articles={all.slice(start, start + PAGE_SIZE).map(toSummary)}
      page={page}
      totalPages={totalPages}
      total={all.length}
    />
  )
}
