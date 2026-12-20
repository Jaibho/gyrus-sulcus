import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTopicQuestions, getTopicSets, SET_SIZE, TOPICS } from '@/lib/practice'
import PracticeSet from './PracticeSet'

export const dynamicParams = false

type Props = { params: Promise<{ topic: string; set: string }> }

export function generateStaticParams() {
  return getTopicSets().flatMap((t) => Array.from({ length: t.sets }, (_, i) => ({ topic: t.key, set: String(i + 1) })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic, set } = await params
  const tp = TOPICS.find((x) => x.key === topic)
  if (!tp) return { title: 'Not found' }
  return {
    title: `${tp.en} MCQs, Set ${set}`,
    description: `${tp.hi}: अभ्यास प्रश्न, सेट ${set}, उत्तर और व्याख्या सहित। ${tp.en}: practice MCQs with answers and explanations.`,
    alternates: { canonical: `/practice/human-body/${topic}/${set}` },
  }
}

export default async function PracticeSetPage({ params }: Props) {
  const { topic, set } = await params
  const sets = getTopicSets()
  const i = sets.findIndex((x) => x.key === topic)
  const n = Number(set)
  if (i < 0) notFound()
  const next = n < sets[i].sets ? `${topic}/${n + 1}` : sets[i + 1] ? `${sets[i + 1].key}/1` : null
  const questions = getTopicQuestions(topic).slice((n - 1) * SET_SIZE, n * SET_SIZE)
  return <PracticeSet key={`${topic}/${n}`} topic={sets[i]} setNo={n} next={next} questions={questions} />
}
