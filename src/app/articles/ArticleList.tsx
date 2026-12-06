'use client'
import Link from 'next/link'
import { useLanguage } from '@/lib/LanguageContext'
import ArticleThumb from '@/components/ArticleThumb'
import type { ArticleSummary } from '@/lib/content'
import { Calendar, ArrowRight, ArrowLeft, BookOpen, User } from 'lucide-react'

function pageHref(n: number) {
  return n <= 1 ? '/articles' : `/articles/archive/${n}`
}

function fmt(iso: string, lang: 'hi' | 'en') {
  try {
    return new Date(iso).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata',
    })
  } catch {
    return iso.slice(0, 10)
  }
}

export default function ArticleList({
  articles,
  page,
  totalPages,
  total,
}: {
  articles: ArticleSummary[]
  page: number
  totalPages: number
  total: number
}) {
  const { t, lang } = useLanguage()

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-1">
        {t('लेख', 'Articles')}
      </h1>
      <p className="text-gray-500 mb-2">
        {t('गहन विश्लेषण और परीक्षा-उन्मुख अध्ययन सामग्री।', 'In-depth analysis and exam-oriented study material.')}
      </p>
      <p className="text-sm text-gray-400 mb-8">
        {t(`कुल ${total} लेख · पृष्ठ ${page} / ${totalPages}`, `${total} articles · Page ${page} of ${totalPages}`)}
      </p>

      {articles.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <BookOpen size={48} className="mx-auto mb-3 opacity-40" />
          <p>{t('कोई लेख नहीं मिला', 'No articles found')}</p>
        </div>
      )}

      {articles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article key={article.slug} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all group">
              <Link href={`/articles/${article.slug}`} className="block">
                <ArticleThumb
                  title={t(article.title, article.title_en || article.title)}
                  category={article.category}
                  date={article.created_at}
                  slug={article.slug}
                  imageUrl={article.image_url}
                  credit={article.image_credit}
                />
              </Link>
              <div className="p-4">
                <h2 className="font-bold text-gray-900 text-lg leading-snug line-clamp-3 group-hover:text-brand-500 transition-colors">
                  <Link href={`/articles/${article.slug}`}>{t(article.title, article.title_en || article.title)}</Link>
                </h2>
                {(article.excerpt || article.excerpt_en) && (
                  <p className="text-gray-500 text-sm mt-2 line-clamp-3">
                    {t(article.excerpt || '', article.excerpt_en || article.excerpt || '')}
                  </p>
                )}
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-gray-400 flex items-center gap-3">
                    <span className="flex items-center gap-1"><Calendar size={12} />
                      <time dateTime={article.created_at}>{fmt(article.created_at, lang)}</time>
                    </span>
                    <span className="flex items-center gap-1"><User size={12} /> Dharmendra Sir</span>
                  </span>
                  <Link href={`/articles/${article.slug}`} className="text-brand-500 text-sm font-medium flex items-center gap-1">
                    {t('पढ़ें', 'Read')} <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label={t('पृष्ठ', 'Pages')} className="mt-10 flex flex-wrap items-center justify-center gap-2 text-sm">
          {page > 1 && (
            <Link href={pageHref(page - 1)} rel="prev" className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-200 bg-white hover:border-brand-300">
              <ArrowLeft size={14} /> {t('नए लेख', 'Newer')}
            </Link>
          )}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={pageHref(n)}
              aria-current={n === page ? 'page' : undefined}
              className={`px-3 py-2 rounded-lg border ${n === page ? 'bg-brand-500 text-white border-brand-500' : 'bg-white border-gray-200 hover:border-brand-300'}`}
            >
              {n}
            </Link>
          ))}
          {page < totalPages && (
            <Link href={pageHref(page + 1)} rel="next" className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-200 bg-white hover:border-brand-300">
              {t('पुराने लेख', 'Older')} <ArrowRight size={14} />
            </Link>
          )}
        </nav>
      )}
    </div>
  )
}
