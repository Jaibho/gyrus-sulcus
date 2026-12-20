'use client'
import Link from 'next/link'
import { useLanguage } from '@/lib/LanguageContext'
import { SUBJECTS } from '@/lib/subjects'
import type { McqRow } from '@/lib/mcqs'

const LETTERS = ['a', 'b', 'c', 'd'] as const

export default function DayQuestions({ date, dateHi, dateEn, rows, newer, older }: {
  date: string; dateHi: string; dateEn: string; rows: McqRow[]; newer: string | null; older: string | null
}) {
  const { t } = useLanguage()
  const groups = SUBJECTS.map((s) => ({ ...s, rows: rows.filter((r) => r.subject === s.key) })).filter((g) => g.rows.length)
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Link href="/tests/archive" className="text-brand-500 text-sm font-medium hover:underline">
        ← {t('सभी दिनों के टेस्ट', 'Tests from all days')}
      </Link>
      <h1 className="text-3xl font-bold text-gray-900 mt-4 mb-2">
        {t(`${dateHi} का टेस्ट: प्रश्न, उत्तर और व्याख्या`, `${dateEn} test: questions, answers and explanations`)}
      </h1>
      <p className="text-gray-600 mb-6">
        {t(`${groups.length} विषयों के ${rows.length} प्रश्न। पहले खुद हल करें, फिर उत्तर खोलें।`,
           `${rows.length} questions from ${groups.length} subjects. Try each one first, then open the answer.`)}
      </p>
      <div className="flex flex-wrap gap-2 mb-8">
        {groups.map((g) => (
          <Link key={g.key} href={`/tests?subject=${g.key}&date=${date}`}
            className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-brand-600 hover:border-brand-300">
            {t(`${g.hi}: टाइमर के साथ दें`, `${g.en}: take with timer`)}
          </Link>
        ))}
      </div>

      {groups.map((g) => (
        <section key={g.key} className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t(g.hi, g.en)}</h2>
          <ol className="space-y-4">
            {g.rows.map((r, n) => {
              const key = (LETTERS as readonly string[]).indexOf(r.correct_answer)
              const opts = LETTERS.map((l) => t(r[`option_${l}_hi`], r[`option_${l}_en`]))
              return (
                <li key={n} className="bg-white rounded-xl border border-gray-100 p-5">
                  <h3 className="font-semibold text-gray-900 whitespace-pre-line leading-relaxed">
                    {n + 1}. {t(r.question_hi, r.question_en)}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-gray-700">
                    {opts.map((o, k) => <li key={k}>({LETTERS[k].toUpperCase()}) {o}</li>)}
                  </ul>
                  <details className="mt-4 rounded-lg bg-emerald-50 px-4 py-3">
                    <summary className="cursor-pointer font-semibold text-emerald-800">{t('उत्तर और व्याख्या', 'Answer and explanation')}</summary>
                    <p className="mt-2 font-semibold text-gray-900">
                      {t('सही उत्तर', 'Correct answer')}: ({LETTERS[key]?.toUpperCase()}) {opts[key]}
                    </p>
                    <p className="mt-1 text-gray-700 whitespace-pre-line leading-relaxed">{t(r.explanation_hi, r.explanation_en)}</p>
                  </details>
                </li>
              )
            })}
          </ol>
        </section>
      ))}

      <nav className="flex justify-between text-brand-500 font-medium">
        {older ? <Link href={`/tests/${older}`} className="hover:underline">← {t('पिछला टेस्ट', 'Previous test')}</Link> : <span />}
        {newer ? <Link href={`/tests/${newer}`} className="hover:underline">{t('अगला टेस्ट', 'Next test')} →</Link> : <span />}
      </nav>
    </div>
  )
}
