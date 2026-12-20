/**
 * Server-side MCQ loader. Merges public/data/mcqs.json with the approved MCQs in
 * Supabase ONCE on the server, so a visitor's phone downloads only the few
 * questions it needs instead of the whole question bank (several MB).
 */
import { promises as fs } from 'fs'
import path from 'path'

export interface McqRow {
  date: string
  subject: string
  question_hi: string
  question_en: string
  option_a_hi: string; option_a_en: string
  option_b_hi: string; option_b_en: string
  option_c_hi: string; option_c_en: string
  option_d_hi: string; option_d_en: string
  correct_answer: string
  explanation_hi: string
  explanation_en: string
}

type DbMcq = Partial<McqRow> & { correct_option?: string; publish_at?: string | null; created_at?: string }

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://nwzoruewmarehspjkegs.supabase.co'
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_3S0lDSwvcuWokDd7ARYGAw_W_sCE0jY'
// Same cut-off as the daily-review pipeline in content.ts.
const PIPELINE_START = '2026-10-26T00:00:00Z'
const PAGE = 300 // keeps each response under Next's 2 MB data-cache limit
const PARALLEL = 6
const TTL_MS = 10 * 60 * 1000

function istDate(iso: string): string {
  return new Date(new Date(iso).getTime() + 330 * 60 * 1000).toISOString().slice(0, 10)
}

async function sb<T>(query: string): Promise<T[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${query}`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    next: { revalidate: 600 }, // 'no-store' would make the static test pages dynamic
  })
  if (!res.ok) throw new Error(`Supabase ${res.status}`)
  return (await res.json()) as T[]
}

async function loadDb(seen: Set<string>): Promise<McqRow[]> {
  const since = encodeURIComponent(PIPELINE_START)
  const readMcqs = async () => {
    const rows: DbMcq[] = []
    for (let from = 0; from < 50000; from += PAGE * PARALLEL) {
      const pages = await Promise.all(Array.from({ length: PARALLEL }, (_, i) => sb<DbMcq>(
        `mcqs?select=*&review_status=eq.approved&publish_at=gte.${since}&order=publish_at.asc,id.asc&limit=${PAGE}&offset=${from + i * PAGE}`)))
      for (const page of pages) rows.push(...page)
      if (pages[PARALLEL - 1].length < PAGE) break
    }
    return rows
  }
  const [mcqs, arts] = await Promise.all([
    readMcqs(),
    sb<{ slug: string; publish_at: string | null }>(`articles?select=slug,publish_at&publish_at=gte.${since}&limit=1000`),
  ])
  // Pipeline MCQs carry no quiz date; the articles uploaded in the same run have
  // slugs ending with the batch date, which tells us the day.
  const runDate = new Map<string, string>()
  for (const a of arts) {
    const m = /(\d{4}-\d{2}-\d{2})$/.exec(a.slug || '')
    if (m && a.publish_at) runDate.set(a.publish_at.slice(0, 19), m[1])
  }
  return mcqs
    .map((r) => {
      const when = r.publish_at || r.created_at || ''
      return {
        date: r.date || runDate.get(when.slice(0, 19)) || (when ? istDate(when) : ''),
        subject: r.subject,
        question_hi: r.question_hi, question_en: r.question_en,
        option_a_hi: r.option_a_hi, option_a_en: r.option_a_en,
        option_b_hi: r.option_b_hi, option_b_en: r.option_b_en,
        option_c_hi: r.option_c_hi, option_c_en: r.option_c_en,
        option_d_hi: r.option_d_hi, option_d_en: r.option_d_en,
        correct_answer: (r.correct_answer || r.correct_option || '').toLowerCase(),
        explanation_hi: r.explanation_hi, explanation_en: r.explanation_en,
      } as McqRow
    })
    .filter((r) => r.date && /^[abcd]$/.test(r.correct_answer) && !seen.has((r.question_en || '').slice(0, 80)))
}

let cache: { at: number; rows: McqRow[] } | null = null
let pending: Promise<McqRow[]> | null = null
/** True while Supabase questions are missing from what getAllMcqs() returns. */
let dbMissing = false

async function load(): Promise<McqRow[]> {
  const raw = await fs.readFile(path.join(process.cwd(), 'public', 'data', 'mcqs.json'), 'utf-8')
  const json = JSON.parse(raw) as McqRow[]
  try {
    const db = await loadDb(new Set(json.map((r) => (r.question_en || '').slice(0, 80))))
    const rows = [...json, ...db]
    cache = { at: Date.now(), rows }
    dbMissing = false
    return rows
  } catch {
    // Supabase is down: keep serving the last good copy, or the file alone.
    dbMissing = !cache
    return cache?.rows || json
  }
}

export async function getAllMcqs(): Promise<McqRow[]> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.rows
  if (!pending) pending = load().finally(() => { pending = null })
  return pending
}

/** Quiz days up to today (IST), newest first. Scheduled future days are left out. */
export async function getQuizDays(): Promise<string[]> {
  const today = istDate(new Date().toISOString())
  const rows = await getAllMcqs()
  // Fail the render instead of caching pages without the Supabase days; Next then
  // keeps serving the last good version.
  if (dbMissing) throw new Error('Supabase MCQs unavailable')
  return [...new Set(rows.map((r) => r.date))].filter((d) => d <= today).sort().reverse()
}
