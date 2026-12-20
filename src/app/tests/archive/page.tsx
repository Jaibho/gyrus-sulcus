import type { Metadata } from 'next'
import { getAllMcqs, getQuizDays } from '@/lib/mcqs'
import { fmtDate } from '@/lib/content'
import ArchiveList from './ArchiveList'

export const revalidate = 600

export const metadata: Metadata = {
  title: 'All MCQ Tests: Solved Papers by Date',
  description: 'दिनांक के अनुसार सभी MCQ टेस्ट, उत्तर और व्याख्या सहित। Every daily MCQ test by date, with answers and explanations.',
  alternates: { canonical: '/tests/archive' },
}

export default async function TestArchivePage() {
  const [days, rows] = await Promise.all([getQuizDays(), getAllMcqs()])
  const n: Record<string, number> = {}
  for (const r of rows) n[r.date] = (n[r.date] || 0) + 1
  return (
    <ArchiveList days={days.map((d) => ({
      date: d, count: n[d],
      hi: fmtDate(`${d}T12:00:00+05:30`, 'hi'), en: fmtDate(`${d}T12:00:00+05:30`, 'en'),
    }))} />
  )
}
