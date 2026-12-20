import fs from 'fs'
import path from 'path'

/** Practice question banks. Each bank is a folder in src/data/practice with one JSON per topic
 *  and a _topics.json that fixes their order; questions are shown in sets of 10. */
export type Bi = { hi: string; en: string }
export interface PracticeQ { id: string; q: Bi; o: Bi[]; a: number; e: Bi }
export interface PracticeTopic extends Bi { key: string }
export interface PracticeBank { key: string; title: Bi; seoTitle: string; description: string }

export const SET_SIZE = 10
export const BANKS: PracticeBank[] = [
  {
    key: 'human-body',
    title: { hi: 'मानव शरीर: प्रश्न बैंक', en: 'Human Body: Question Bank' },
    seoTitle: 'Human Body MCQ Question Bank (Hindi and English)',
    description: 'मानव शरीर के अभ्यास प्रश्न: पाचन, श्वसन, रक्त, तंत्रिका, हार्मोन, कंकाल, जनन। Human body practice MCQs with answers and explanations for UPSC, RAS and State PCS.',
  },
  {
    key: 'world-geography',
    title: { hi: 'विश्व भूगोल: प्रश्न बैंक', en: 'World Geography: Question Bank' },
    seoTitle: 'World Geography MCQ Question Bank (Hindi and English)',
    description: 'विश्व भूगोल के अभ्यास प्रश्न: महाद्वीप, सौरमंडल, पर्वत, नदियाँ, उद्योग, जनजातियाँ, प्रसिद्ध स्थान। World geography practice MCQs on continents, the solar system, mountains, rivers, industries, tribes and famous places.',
  },
]

const dir = (bank: string) => path.join(process.cwd(), 'src/data/practice', bank)

export function getTopics(bank: string): PracticeTopic[] {
  if (!BANKS.some((b) => b.key === bank)) return []
  return JSON.parse(fs.readFileSync(path.join(dir(bank), '_topics.json'), 'utf8'))
}

export function getTopicQuestions(bank: string, topic: string): PracticeQ[] {
  if (!getTopics(bank).some((t) => t.key === topic)) return []
  return JSON.parse(fs.readFileSync(path.join(dir(bank), `${topic}.json`), 'utf8'))
}

/** Every topic of a bank with its number of sets. */
export function getTopicSets(bank: string) {
  return getTopics(bank).map((t) => ({ ...t, sets: Math.ceil(getTopicQuestions(bank, t.key).length / SET_SIZE) }))
}
