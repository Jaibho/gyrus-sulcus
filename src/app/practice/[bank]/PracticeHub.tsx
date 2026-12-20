'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/lib/LanguageContext'
import type { Bi, PracticeTopic } from '@/lib/practice'
import { readScores, type Scores } from './scores'

export default function PracticeHub({ bank, title, topics }: { bank: string; title: Bi; topics: (PracticeTopic & { sets: number })[] }) {
  const { t } = useLanguage()
  const [scores, setScores] = useState<Scores>({})
  useEffect(() => setScores(readScores(bank)), [bank])
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{t(title.hi, title.en)}</h1>
      <p className="text-gray-600 mb-8">
        {t('टॉपिक चुनिए और सेट हल कीजिए। हर उत्तर के साथ व्याख्या तुरंत दिखेगी।',
           'Pick a topic and solve a set. The explanation appears as soon as you answer.')}
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        {topics.map((tp) => (
          <section key={tp.key} className="bg-white border border-gray-200 rounded-xl p-5">
            <h2 className="font-bold text-gray-900 text-lg leading-snug mb-4">{t(tp.hi, tp.en)}</h2>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: tp.sets }, (_, i) => {
                const s = scores[`${tp.key}/${i + 1}`]
                return (
                  <Link key={i} href={`/practice/${bank}/${tp.key}/${i + 1}`}
                    className={`px-3.5 py-2 rounded-lg border text-sm font-semibold ${s ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'border-brand-200 text-brand-600 hover:bg-brand-50'}`}>
                    {t('सेट', 'Set')} {i + 1}{s && <span className="ml-1.5 font-normal">{s}</span>}
                  </Link>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
