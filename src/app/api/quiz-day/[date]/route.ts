import { NextResponse } from 'next/server'
import { getAllMcqs, getQuizDays } from '@/lib/mcqs'

export const dynamic = 'force-static'
export const revalidate = 600
export const dynamicParams = true

export async function generateStaticParams() {
  return (await getQuizDays()).map((date) => ({ date }))
}

/** All questions of one quiz day. */
export async function GET(_req: Request, { params }: { params: Promise<{ date: string }> }) {
  const { date } = await params
  if (!(await getQuizDays()).includes(date)) return NextResponse.json({ rows: [] }, { status: 404 })
  return NextResponse.json({ rows: (await getAllMcqs()).filter((r) => r.date === date) })
}
