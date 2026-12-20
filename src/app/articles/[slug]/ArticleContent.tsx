'use client'
import Link from 'next/link'
import { useLanguage } from '@/lib/LanguageContext'
import AdSlot from '@/components/AdSlot'
import { AD_SLOTS } from '@/lib/ads'
import { Calendar, ArrowLeft, Tag, User } from 'lucide-react'

export interface Article {
  id: string
  title: string
  title_en?: string
  slug: string
  category?: string
  excerpt?: string
  excerpt_en?: string
  content: string
  content_en?: string
  is_published?: boolean
  created_at: string
}

// Inline formatting: **bold** and *italic*
function renderInline(text: string, keyBase: string): React.ReactNode[] {
  const parts: React.ReactNode[] = []
  // **bold** (may contain *italic*) or *italic*; a lone asterisk such as 5 * 3 stays as text
  const regex = /\*\*(.+?)\*\*|\*(?=\S)([^*]*[^*\s])\*/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push(m[1] !== undefined
      ? <strong key={`${keyBase}-b${i++}`}>{renderInline(m[1], `${keyBase}-n${i}`)}</strong>
      : <em key={`${keyBase}-i${i++}`}>{m[2]}</em>)
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

// Lightweight Markdown → JSX (headings, lists, blockquotes, paragraphs)
function renderMarkdown(md: string) {
  const lines = (md || '').split('\n')
  const out: React.ReactNode[] = []
  let list: string[] = []
  let k = 0
  let table: string[][] = []
  const flushTable = () => {
    if (table.length) {
      const [head, ...rows] = table
      out.push(
        <div key={`tb${k++}`} className="my-4 overflow-x-auto rounded-xl border border-gray-200">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-brand-50 text-gray-900">
              <tr>{head.map((c, i) => <th key={i} className="px-3 py-2 font-semibold border-b border-gray-200">{renderInline(c, `th${k}-${i}`)}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={ri} className={ri % 2 ? 'bg-gray-50/60' : ''}>
                  {r.map((c, ci) => <td key={ci} className="px-3 py-2 align-top text-gray-700 border-b border-gray-100">{renderInline(c, `td${k}-${ri}-${ci}`)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
      table = []
    }
  }
  const flush = () => {
    flushTable()
    if (list.length) {
      out.push(
        <ul key={`ul${k++}`} className="list-disc pl-6 my-3 space-y-1.5 text-gray-700">
          {list.map((li, i) => (
            <li key={i}>{renderInline(li, `li${k}-${i}`)}</li>
          ))}
        </ul>
      )
      list = []
    }
  }
  for (const raw of lines) {
    const line = raw.trim()
    if (!line) { flush(); continue }
    if (line.startsWith('### ')) { flush(); out.push(<h3 key={`h${k++}`} className="text-lg font-bold text-gray-900 mt-6 mb-2">{renderInline(line.slice(4), `h${k}`)}</h3>) }
    else if (line.startsWith('## ')) { flush(); out.push(<h2 key={`h${k++}`} className="text-2xl font-bold text-gray-900 mt-8 mb-3">{renderInline(line.slice(3), `h${k}`)}</h2>) }
    else if (line.startsWith('# ')) { flush(); out.push(<h2 key={`h${k++}`} className="text-2xl font-bold text-gray-900 mt-8 mb-3">{renderInline(line.slice(2), `h${k}`)}</h2>) }
    else if (line.startsWith('|')) {
      // Markdown table: collect consecutive '|' rows; the '|---|' separator row marks the header.
      if (/^\|\s*:?-{2,}/.test(line)) { continue }
      table.push(line.replace(/^\||\|$/g, '').split('|').map(c => c.trim()))
    }
    else if (line.startsWith('> ')) { flush(); out.push(<blockquote key={`q${k++}`} className="border-l-4 border-brand-300 bg-brand-50/50 pl-4 py-2 my-4 text-sm text-gray-600 italic">{renderInline(line.slice(2), `q${k}`)}</blockquote>) }
    else if (/^[-*]\s+/.test(line)) { flushTable(); list.push(line.replace(/^[-*]\s+/, '')) }
    else { flush(); out.push(<p key={`p${k++}`} className="my-3 text-gray-700 leading-relaxed">{renderInline(line, `p${k}`)}</p>) }
  }
  flush()
  return out
}

export default function ArticleContent({ article }: { article: Article }) {
  const { t, lang } = useLanguage()
  const title = t(article.title, article.title_en || article.title)
  const body = t(article.content, article.content_en || article.content) || article.content_en || article.content || ''

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Link href="/articles" className="inline-flex items-center gap-1.5 text-sm text-brand-500 font-medium hover:underline mb-6">
        <ArrowLeft size={16} /> {t('सभी लेख', 'All Articles')}
      </Link>

      <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
        {article.category && (
          <span className="inline-flex items-center gap-1 bg-brand-50 text-brand-600 px-2.5 py-1 rounded-full font-medium">
            <Tag size={12} /> {article.category}
          </span>
        )}
      </div>

      <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-3">{title}</h1>

      {/* Byline: author + publish date */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 mb-6">
        <span className="inline-flex items-center gap-1.5">
          <User size={14} /> {t('लेखक', 'By')}:{' '}
          <Link href="/about" rel="author" className="font-medium text-gray-700 hover:text-brand-500">Dharmendra Sir</Link>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Calendar size={14} /> {t('प्रकाशित', 'Published')}:{' '}
          <time dateTime={article.created_at}>
            {new Date(article.created_at).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })}
          </time>
        </span>
      </div>

      <article className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
        {renderMarkdown(body)}
      </article>

      {/* Ad — below the article content */}
      <AdSlot slot={AD_SLOTS.articleFooter} />

      <div className="mt-8">
        <Link href="/articles" className="inline-flex items-center gap-1.5 text-sm text-brand-500 font-medium hover:underline">
          <ArrowLeft size={16} /> {t('और लेख पढ़ें', 'Read more articles')}
        </Link>
      </div>
    </div>
  )
}
