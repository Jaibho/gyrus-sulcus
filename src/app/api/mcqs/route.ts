import { NextRequest, NextResponse } from 'next/server'
import { getAllMcqs } from '@/lib/mcqs'

export const dynamic = 'force-dynamic'

const DAY = /^\d{4}-\d{2}-\d{2}$/

/**
 * GET /api/mcqs?today=YYYY-MM-DD                → available days + question count of the day shown
 * GET /api/mcqs?today=…&subject=polity[&date=…] → that day's questions for one subject
 * If the requested day has none, falls back to the latest day that is today or
 * earlier (never a future scheduled day).
 */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams
  const today = q.get('today') || ''
  const date = q.get('date') || today
  const subject = q.get('subject')
  if (!DAY.test(today) || !DAY.test(date)) {
    return NextResponse.json({ error: 'bad date' }, { status: 400 })
  }
  const headers = { 'Cache-Control': 'public, max-age=60, s-maxage=600, stale-while-revalidate=86400' }
  const all = await getAllMcqs()

  const pool = subject ? all.filter((r) => r.subject === subject) : all
  const dates = [...new Set(pool.map((r) => r.date))].sort()
  let shown = date
  if (!dates.includes(date) && dates.length) {
    shown = dates.filter((d) => d <= today).pop() || dates[dates.length - 1]
  }
  if (subject) {
    return NextResponse.json({ date: shown, rows: pool.filter((r) => r.date === shown) }, { headers })
  }
  // days: { "2026-12-21": { polity: 5, … } }
  const days: Record<string, Record<string, number>> = {}
  for (const r of all) {
    const d = (days[r.date] ||= {})
    d[r.subject] = (d[r.subject] || 0) + 1
  }
  return NextResponse.json({ date: shown, days }, { headers })
}
