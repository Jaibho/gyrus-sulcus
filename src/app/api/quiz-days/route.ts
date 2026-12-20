import { NextResponse } from 'next/server'
import { getAllMcqs, getQuizDays } from '@/lib/mcqs'

// Prebuilt and refreshed in the background every 10 minutes, so no student waits
// for the question bank to load.
export const dynamic = 'force-static'
export const revalidate = 600

/** { days: { "2026-12-21": { polity: 5, … } } } for every day up to today. */
export async function GET() {
  const open = new Set(await getQuizDays())
  const days: Record<string, Record<string, number>> = {}
  for (const r of await getAllMcqs()) {
    if (!open.has(r.date)) continue
    const d = (days[r.date] ||= {})
    d[r.subject] = (d[r.subject] || 0) + 1
  }
  return NextResponse.json({ days })
}
