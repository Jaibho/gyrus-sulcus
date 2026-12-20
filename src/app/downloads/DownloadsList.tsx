'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Download } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'
import type { DownloadCard } from '@/lib/downloads'
import { DOWNLOAD_SUBJECTS, pdfHref, pdfSize } from '@/lib/downloadUtils'

export default function DownloadsList({ cards }: { cards: DownloadCard[] }) {
  const { t } = useLanguage()
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('मुफ़्त PDF डाउनलोड', 'Free PDF Downloads')}</h1>
      <p className="text-gray-600 mb-8">
        {t(`परीक्षा में बार-बार पूछे जाने वाले ${cards.length} विषय, हर एक की हिंदी और English में अलग PDF। लॉगिन की ज़रूरत नहीं।`,
           `${cards.length} topics that exams keep asking, each as a separate Hindi and English PDF. No login needed.`)}
      </p>
      {DOWNLOAD_SUBJECTS.map((s) => {
        const list = cards.filter((c) => c.subject === s.key)
        if (!list.length) return null
        return (
          <section key={s.key} className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">{t(s.hi, s.en)}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {list.map((c) => (
                <div key={c.id} className="bg-white rounded-xl border border-gray-200 p-4 flex gap-4">
                  <Image src="/logo.jpg" alt="Gyrus Sulcus" width={56} height={56} className="w-14 h-14 rounded-lg shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900 leading-snug">
                      <Link href={`/downloads/${c.id}`} className="hover:text-brand-600">{t(c.title_hi, c.title_en)}</Link>
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{t(c.summary_hi, c.summary_en)}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-sm">
                      <span className="flex gap-2">
                        {(['hi', 'en'] as const).map((l) => (
                          <a key={l} href={pdfHref(c.id, l)} download title={`${c.files[l].pages} ${t('पेज', 'pages')}, ${pdfSize(c.files[l].bytes)}`}
                            className="inline-flex items-center gap-1.5 px-3 py-2 bg-brand-500 text-white font-semibold rounded-lg hover:bg-brand-600">
                            <Download size={15} /> {l === 'hi' ? 'हिंदी PDF' : 'English PDF'}
                          </a>
                        ))}
                      </span>
                      <Link href={`/downloads/${c.id}`} className="text-brand-600 font-medium hover:underline">{t('यहीं पढ़ें', 'Read online')}</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
