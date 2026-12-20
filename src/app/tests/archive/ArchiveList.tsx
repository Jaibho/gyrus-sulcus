'use client'
import Link from 'next/link'
import { useLanguage } from '@/lib/LanguageContext'

export default function ArchiveList({ days }: { days: { date: string; count: number; hi: string; en: string }[] }) {
  const { t } = useLanguage()
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('सभी टेस्ट: उत्तर और व्याख्या सहित', 'All tests, with answers and explanations')}</h1>
      <p className="text-gray-600 mb-6">{t('दिनांक चुनें और उस दिन के सभी प्रश्न पढ़ें।', 'Choose a date to read all the questions from that day.')}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {days.map((d) => (
          <Link key={d.date} href={`/tests/${d.date}`} prefetch={false}
            className="bg-white border border-gray-200 rounded-xl p-4 hover:border-brand-300 hover:shadow-sm transition-all">
            <span className="block font-semibold text-gray-900">{t(d.hi, d.en)}</span>
            <span className="text-sm text-gray-500">{d.count} {t('प्रश्न', 'questions')}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
