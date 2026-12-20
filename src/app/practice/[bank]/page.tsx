import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BANKS, getTopicSets } from '@/lib/practice'
import PracticeHub from './PracticeHub'

export const dynamicParams = false

type Props = { params: Promise<{ bank: string }> }

export function generateStaticParams() {
  return BANKS.map((b) => ({ bank: b.key }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { bank } = await params
  const b = BANKS.find((x) => x.key === bank)
  if (!b) return { title: 'Not found' }
  return { title: b.seoTitle, description: b.description, alternates: { canonical: `/practice/${bank}` } }
}

export default async function PracticeBankPage({ params }: Props) {
  const { bank } = await params
  const b = BANKS.find((x) => x.key === bank)
  if (!b) notFound()
  return <PracticeHub bank={bank} title={b.title} topics={getTopicSets(bank)} />
}
