import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ArticleContent from './ArticleContent'
import { getAllArticles, getArticleBySlug, AUTHOR_NAME } from '@/lib/content'

export const revalidate = 600
export const dynamicParams = true // new daily articles render on demand

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return { title: 'Article not found' }
  const title = article.title_en || article.title
  const description = article.excerpt_en || article.excerpt || undefined
  return {
    title,
    description,
    authors: [{ name: AUTHOR_NAME }],
    alternates: { canonical: `/articles/${slug}` },
    openGraph: {
      title: `${title} | Gyrus Sulcus`, description, type: 'article', url: `/articles/${slug}`,
      publishedTime: article.created_at, authors: [AUTHOR_NAME],
    },
  }
}

export async function generateStaticParams() {
  const arts = await getAllArticles()
  return arts.map((a) => ({ slug: a.slug }))
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article || (!article.content && !article.content_en)) notFound()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title_en || article.title,
    datePublished: article.created_at,
    author: { '@type': 'Person', name: AUTHOR_NAME, url: 'https://gyrussulcus.com/about' },
    publisher: { '@type': 'Organization', name: 'Gyrus Sulcus', url: 'https://gyrussulcus.com' },
    mainEntityOfPage: `https://gyrussulcus.com/articles/${slug}`,
    inLanguage: ['hi', 'en'],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleContent article={article} />
    </>
  )
}
