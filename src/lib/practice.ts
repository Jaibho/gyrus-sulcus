import fs from 'fs'
import path from 'path'
import topics from '@/data/practice/human-body/_topics.json'

/** Human-body practice bank: one JSON per topic in src/data/practice/human-body, shown in sets of 10. */
export type Bi = { hi: string; en: string }
export interface PracticeQ { id: string; q: Bi; o: Bi[]; a: number; e: Bi }
export interface PracticeTopic extends Bi { key: string }

export const SET_SIZE = 10
export const TOPICS = topics as PracticeTopic[]

export function getTopicQuestions(key: string): PracticeQ[] {
  if (!TOPICS.some((t) => t.key === key)) return []
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/practice/human-body', `${key}.json`), 'utf8'))
}

/** Every topic with its number of sets. */
export function getTopicSets() {
  return TOPICS.map((t) => ({ ...t, sets: Math.ceil(getTopicQuestions(t.key).length / SET_SIZE) }))
}
