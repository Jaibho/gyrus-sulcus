import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllMcqs, getQuizDays } from '@/lib/mcqs'
import { fmtDate } from '@/lib/content'
import DayQuestions from './DayQuestions'

// Solved paper for one quiz day, rendered on the server so every question,
// answer and explanation can be read (and found by search engines) without JavaScript.
export const revalidate = 600
export const dynamicParams = true

type Props = { params: Promise<{ date: string }> }

export async function generateStaticParams() {
  return (await getQuizDays()).map((date) => ({ date }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { date } = await params
  if (!(await getQuizDays()).includes(date)) return { title: 'Test not found' }
  const en = fmtDate(`${date}T12:00:00+05:30`, 'en')
  const hi = fmtDate(`${date}T12:00:00+05:30`, 'hi')
  return {
    title: `${en} MCQ Test: Solved Questions with Explanations`,
    description: `${hi} के MCQ टेस्ट के सभी प्रश्न, उत्तर और व्याख्या। All questions, answers and explanations from the ${en} test for UPSC, RAS and State PCS.`,
    alternates: { canonical: `/tests/${date}` },
  }
}

export default async function TestDayPage({ params }: Props) {
  const { date } = await params
  const days = await getQuizDays()
  const i = days.indexOf(date)
  if (i < 0) notFound()
  const rows = (await getAllMcqs()).filter((r) => r.date === date)
  return (
    <DayQuestions
      date={date}
      dateHi={fmtDate(`${date}T12:00:00+05:30`, 'hi')}
      dateEn={fmtDate(`${date}T12:00:00+05:30`, 'en')}
      rows={rows}
      newer={days[i - 1] || null}
      older={days[i + 1] || null}
    />
  )
}
