'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle, RotateCcw, XCircle } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'
import type { PracticeQ, PracticeTopic } from '@/lib/practice'
import { saveScore } from '../../scores'

export default function PracticeSet({ bank, topic, setNo, next, questions }: {
  bank: string; topic: PracticeTopic; setNo: number; next: string | null; questions: PracticeQ[]
}) {
  const { t } = useLanguage()
  const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null))
  const answered = picked.filter((p) => p !== null).length
  const score = picked.filter((p, i) => p === questions[i].a).length
  const done = answered === questions.length

  useEffect(() => {
    if (done) saveScore(bank, `${topic.key}/${setNo}`, score, questions.length)
  }, [done, score, bank, topic.key, setNo, questions.length])

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link href={`/practice/${bank}`} className="inline-flex items-center gap-1 text-sm text-brand-600 font-semibold hover:underline">
        <ArrowLeft size={15} /> {t('सभी टॉपिक', 'All topics')}
      </Link>
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3 mb-5">{t(topic.hi, topic.en)} <span className="text-gray-500 font-semibold">{t('सेट', 'Set')} {setNo}</span></h1>

      <ol className="flex flex-col gap-5">
        {questions.map((q, i) => {
          const p = picked[i]
          const open = p !== null
          return (
            <li key={q.id} className="bg-white border border-gray-200 rounded-xl p-5">
              <p className="font-semibold text-gray-900 leading-relaxed whitespace-pre-line mb-4">{i + 1}. {t(q.q.hi, q.q.en)}</p>
              <div className="flex flex-col gap-2">
                {q.o.map((o, k) => {
                  const right = open && k === q.a
                  const wrong = open && k === p && k !== q.a
                  return (
                    <button key={k} type="button" disabled={open}
                      onClick={() => setPicked((s) => s.map((v, j) => (j === i ? k : v)))}
                      className={`w-full flex items-start gap-3 text-left px-4 py-3 rounded-lg border text-sm transition-colors ${
                        right ? 'border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold'
                          : wrong ? 'border-rose-300 bg-rose-50 text-rose-900'
                          : open ? 'border-gray-200 text-gray-600'
                          : 'border-gray-200 text-gray-800 hover:border-brand-400 hover:bg-brand-50'}`}>
                      <span className="font-bold">{'ABCD'[k]}.</span>
                      <span className="flex-1">{t(o.hi, o.en)}</span>
                      {right && <CheckCircle size={18} className="shrink-0 text-emerald-600" aria-label={t('सही उत्तर', 'Correct answer')} />}
                      {wrong && <XCircle size={18} className="shrink-0 text-rose-600" aria-label={t('गलत', 'Wrong')} />}
                    </button>
                  )
                })}
              </div>
              {/* Kept in the page from the start, so it can be read by search engines and without a reload. */}
              <div hidden={!open} className="mt-4 text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-lg px-4 py-3">
                <strong>{t('उत्तर', 'Answer')}: {'ABCD'[q.a]}.</strong> {t(q.e.hi, q.e.en)}
              </div>
            </li>
          )
        })}
      </ol>

      <div className="mt-6 bg-white border border-gray-200 rounded-xl p-5 flex flex-wrap items-center gap-3" aria-live="polite">
        <p className="font-bold text-gray-900 mr-auto">
          {done ? t(`आपका स्कोर: ${score}/${questions.length}`, `Your score: ${score}/${questions.length}`)
                : t(`हल किए: ${answered}/${questions.length}`, `Answered: ${answered}/${questions.length}`)}
        </p>
        {answered > 0 && (
          <button type="button" onClick={() => { setPicked(questions.map(() => null)); window.scrollTo({ top: 0 }) }}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-brand-500 text-brand-600 font-semibold rounded-lg hover:bg-brand-50">
            <RotateCcw size={16} /> {t('फिर से हल करें', 'Try again')}
          </button>
        )}
        {next && (
          <Link href={`/practice/${bank}/${next}`} className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-500 text-white font-semibold rounded-lg hover:bg-brand-600">
            {t('अगला सेट', 'Next set')} <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </div>
  )
}
