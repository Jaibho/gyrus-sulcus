/**
 * Server-side content loader (used by Server Components only).
 *
 * Articles come from two places:
 *  1. public/data/articles.json  — the original file-based articles.
 *  2. The Supabase `articles` table — articles approved by the owner on his
 *     daily review page and uploaded from 26 Oct 2026 onward. These use
 *     title_hi / content_hi field names, so they are mapped to the site's shape
 *     here. Earlier Supabase rows are old, superseded drafts and are ignored.
 *
 * Everything is fetched on the server so that article titles, links, dates
 * and excerpts are present in the HTML (no JavaScript needed to see them).
 * Pages using this revalidate every few minutes, so a newly approved article
 * appears without a redeploy.
 */
import { promises as fs } from 'fs'
import path from 'path'

export interface SiteArticle {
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
  image_url?: string
  image_credit?: string
  image_license?: string
  image_source?: string
  tags?: string[]
}

/** Light version for list pages (no article bodies → much smaller HTML). */
export type ArticleSummary = Omit<SiteArticle, 'content' | 'content_en'>

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://nwzoruewmarehspjkegs.supabase.co'
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_3S0lDSwvcuWokDd7ARYGAw_W_sCE0jY'

/** Supabase rows uploaded before this date are old drafts already covered by articles.json. */
export const PIPELINE_START = '2026-10-26T00:00:00Z'

export const REVALIDATE_SECONDS = 600

/** Articles per page on /articles and /articles/archive/N. */
export const ARTICLES_PAGE_SIZE = 24

const CATEGORY_HI: Record<string, string> = {
  science_tech: 'विज्ञान',
  polity: 'राजव्यवस्था',
  economy: 'अर्थव्यवस्था',
  geography: 'भूगोल',
  current_affairs: 'समसामयिकी',
}

export const AUTHOR_NAME = 'Dharmendra Sir'

type DbArticle = {
  id: string
  slug: string
  title_hi?: string
  title_en?: string
  content_hi?: string
  content_en?: string
  category?: string
  tags?: string[] | string | null
  is_published?: boolean
  review_status?: string
  created_at?: string
  publish_at?: string | null
}

/**
 * The daily articles are plain text: headings are short lines that start with
 * an emoji (e.g. "📌 Key facts"). Turn those into Markdown headings so they
 * render like the rest of the site.
 */
function plainToMarkdown(text: string): string {
  const emojiStart = /^\p{Extended_Pictographic}/u
  return (text || '')
    .split('\n')
    .map((raw) => {
      const line = raw.trim()
      if (line && line.length <= 90 && emojiStart.test(line) && !/[.।]$/.test(line)) return `## ${line}`
      return raw
    })
    .join('\n')
}

/** First real paragraph of an article, trimmed to about two lines. */
export function makeExcerpt(text: string, max = 220): string {
  const para =
    (text || '')
      .split(/\n\s*\n/)
      .map((p) => p.replace(/^#+\s*/, '').replace(/\*\*/g, '').trim())
      .find((p) => p.length > 60 && !/^[-|>]/.test(p)) || ''
  if (para.length <= max) return para
  const cut = para.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  return cut.slice(0, lastSpace > 120 ? lastSpace : max).trim() + '…'
}

/**
 * Publish date for a daily-review article. Several days' batches were sometimes
 * uploaded together, so the upload time is not the real date; the slug ends with
 * the batch date (…-2026-12-03), which is. Morning (07:00 IST) of that day.
 */
function dbDate(a: DbArticle, indexInDay: number): string {
  const m = /(\d{4}-\d{2}-\d{2})$/.exec(a.slug || '')
  if (m) {
    const minutes = 7 * 60 + indexInDay * 10
    const hh = String(Math.floor(minutes / 60)).padStart(2, '0')
    const mm = String(minutes % 60).padStart(2, '0')
    return new Date(`${m[1]}T${hh}:${mm}:00+05:30`).toISOString()
  }
  return a.publish_at || a.created_at || new Date().toISOString()
}

async function getJsonArticles(): Promise<SiteArticle[]> {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), 'public', 'data', 'articles.json'), 'utf-8')
    return JSON.parse(raw) as SiteArticle[]
  } catch {
    return []
  }
}

async function getDbArticles(): Promise<SiteArticle[]> {
  const url =
    `${SUPABASE_URL}/rest/v1/articles?select=*` +
    `&review_status=eq.approved&is_published=eq.true` +
    `&created_at=gte.${encodeURIComponent(PIPELINE_START)}` +
    `&order=created_at.asc&limit=2000`
  try {
    const res = await fetch(url, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
      next: { revalidate: REVALIDATE_SECONDS },
    })
    if (!res.ok) return []
    const rows = (await res.json()) as DbArticle[]
    const perDay: Record<string, number> = {}
    return rows
      .filter((r) => r.slug && (r.content_hi || r.content_en))
      .map((r) => {
        const day = (/(\d{4}-\d{2}-\d{2})$/.exec(r.slug)?.[1]) || ''
        const idx = (perDay[day] = (perDay[day] ?? -1) + 1)
        const content = plainToMarkdown(r.content_hi || r.content_en || '')
        const content_en = plainToMarkdown(r.content_en || r.content_hi || '')
        let tags: string[] | undefined
        if (Array.isArray(r.tags)) tags = r.tags
        else if (typeof r.tags === 'string') {
          try { const t = JSON.parse(r.tags); if (Array.isArray(t)) tags = t } catch { /* ignore */ }
        }
        return {
          id: `db-${r.id}`,
          slug: r.slug,
          title: r.title_hi || r.title_en || r.slug,
          title_en: r.title_en || r.title_hi,
          category: CATEGORY_HI[r.category || ''] || 'समसामयिकी',
          excerpt: makeExcerpt(content),
          excerpt_en: makeExcerpt(content_en),
          content,
          content_en,
          is_published: true,
          created_at: dbDate(r, idx),
          tags,
        }
      })
  } catch {
    return []
  }
}

/** All published, non-future articles, newest first, de-duplicated by slug. */
export async function getAllArticles(): Promise<SiteArticle[]> {
  const [json, db] = await Promise.all([getJsonArticles(), getDbArticles()])
  const now = Date.now()
  const seen = new Set<string>()
  const out: SiteArticle[] = []
  for (const a of [...json, ...db]) {
    if (!a?.slug || seen.has(a.slug)) continue
    if (a.is_published === false) continue
    if (!a.content && !a.content_en) continue
    if (a.created_at && new Date(a.created_at).getTime() > now) continue // scheduled for later
    seen.add(a.slug)
    out.push(a)
  }
  return out.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
}

export function toSummary(a: SiteArticle): ArticleSummary {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { content, content_en, ...rest } = a
  return {
    ...rest,
    excerpt: a.excerpt || makeExcerpt(content),
    excerpt_en: a.excerpt_en || makeExcerpt(content_en || content),
  }
}

export async function getArticleBySlug(slug: string): Promise<SiteArticle | null> {
  const all = await getAllArticles()
  return all.find((a) => a.slug === slug) || null
}

/** Total MCQs on the site: file-based + approved daily-review MCQs in Supabase. */
export async function getMcqCount(): Promise<number | null> {
  let json = 0
  try {
    const raw = await fs.readFile(path.join(process.cwd(), 'public', 'data', 'mcqs.json'), 'utf-8')
    json = (JSON.parse(raw) as unknown[]).length
  } catch { /* ignore */ }
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/mcqs?select=id&review_status=eq.approved&publish_at=gte.${encodeURIComponent(PIPELINE_START)}`,
      {
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, Prefer: 'count=exact', Range: '0-0' },
        next: { revalidate: REVALIDATE_SECONDS },
      }
    )
    const total = Number((res.headers.get('content-range') || '').split('/')[1])
    return json + (Number.isFinite(total) ? total : 0)
  } catch {
    return json || null
  }
}

/** Format a date for display in Indian style, e.g. "4 दिसंबर 2026" / "4 December 2026". */
export function fmtDate(iso: string, lang: 'hi' | 'en' = 'hi'): string {
  try {
    return new Date(iso).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata',
    })
  } catch {
    return iso.slice(0, 10)
  }
}
