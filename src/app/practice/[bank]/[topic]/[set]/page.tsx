import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTopicQuestions, getTopics, getTopicSets, BANKS, SET_SIZE } from '@/lib/practice'
import PracticeSet from './PracticeSet'

export const dynamicParams = false

type Props = { params: Promise<{ bank: string; topic: string; set: string }> }

export function generateStaticParams() {
  return BANKS.flatMap((b) => getTopicSets(b.key).flatMap((t) =>
    Array.from({ length: t.sets }, (_, i) => ({ bank: b.key, topic: t.key, set: String(i + 1) }))))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { bank, topic, set } = await params
  const tp = getTopics(bank).find((x) => x.key === topic)
  if (!tp) return { title: 'Not found' }
  return {
    title: `${tp.en} MCQs, Set ${set}`,
    description: `${tp.hi}: अभ्यास प्रश्न, सेट ${set}, उत्तर और व्याख्या सहित। ${tp.en}: practice MCQs with answers and explanations.`,
    alternates: { canonical: `/practice/${bank}/${topic}/${set}` },
  }
}

export default async function PracticeSetPage({ params }: Props) {
  const { bank, topic, set } = await params
  const sets = getTopicSets(bank)
  const i = sets.findIndex((x) => x.key === topic)
  const n = Number(set)
  if (i < 0) notFound()
  const next = n < sets[i].sets ? `${topic}/${n + 1}` : sets[i + 1] ? `${sets[i + 1].key}/1` : null
  const questions = getTopicQuestions(bank, topic).slice((n - 1) * SET_SIZE, n * SET_SIZE)
  return <PracticeSet bank={bank} key={`${topic}/${n}`} topic={sets[i]} setNo={n} next={next} questions={questions} />
}
