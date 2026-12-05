import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CAArticleView, { CAArticle } from './CAArticle'
import { getAllArticles, AUTHOR_NAME } from '@/lib/content'

export const revalidate = 600
export const dynamicParams = true

async function getAll(): Promise<CAArticle[]> {
  return (await getAllArticles()) as CAArticle[]
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = await getAll().then((all) => all.find((a) => a.slug === slug) || null)
  if (!article) return { title: 'Article not found' }
  const title = article.title_en || article.title
  const description = article.excerpt_en || article.excerpt || undefined
  return {
    title,
    description,
    authors: [{ name: AUTHOR_NAME }],
    // The same story is also published at /articles/<slug>; point search engines there.
    alternates: { canonical: `/articles/${slug}` },
    openGraph: { title: `${title} | Gyrus Sulcus`, description, type: 'article', url: `/articles/${slug}`, publishedTime: article.created_at },
  }
}

export async function generateStaticParams() {
  const all = await getAll()
  return all.map((a) => ({ slug: a.slug }))
}

export default async function CurrentAffairsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const all = await getAll()
  const i = all.findIndex((a) => a.slug === slug)
  const article = i >= 0 ? all[i] : null

  if (!article || (!article.content && !article.content_en)) notFound()

  // all[] is newest-first, so the *newer* story sits at a lower index.
  const newer = i > 0 ? all[i - 1] : null
  const older = i < all.length - 1 ? all[i + 1] : null

  const trim = (a: CAArticle | null) =>
    a ? { slug: a.slug, title: a.title, title_en: a.title_en } : null

  const related = all
    .filter((a) => a.slug !== article!.slug && a.category === article!.category)
    .slice(0, 3)
    .map((a) => ({ ...a, content: '', content_en: '' }))

  return (
    <CAArticleView
      article={article!}
      prev={trim(older)}
      next={trim(newer)}
      related={related}
    />
  )
}
