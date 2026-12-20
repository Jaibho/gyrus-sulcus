'use client'
import Link from 'next/link'
import { Download } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'
import type { Cell, DownloadDoc } from '@/lib/downloads'
import { monthHi, pdfHref, pdfSize } from '@/lib/downloadUtils'

export default function DownloadDocView({ doc }: { doc: DownloadDoc }) {
  const { t } = useLanguage()
  const text = (c: Cell) => (typeof c === 'string' ? c : t(c.hi, c.en))
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link href="/downloads" className="text-brand-500 text-sm font-medium hover:underline">← {t('सभी PDF', 'All PDFs')}</Link>
      <h1 className="text-3xl font-bold text-gray-900 mt-4 mb-2">{t(doc.title_hi, doc.title_en)}</h1>
      <p className="text-gray-600 mb-5">{t(doc.summary_hi, doc.summary_en)}</p>
      <div className="flex flex-wrap items-center gap-4 mb-8">
        {(['hi', 'en'] as const).map((l) => (
          <a key={l} href={pdfHref(doc.id, l)} download className="inline-flex items-center gap-2 px-5 py-3 bg-brand-500 text-white font-semibold rounded-xl hover:bg-brand-600">
            <Download size={18} /> {l === 'hi' ? 'हिंदी PDF' : 'English PDF'}
            <span className="font-normal text-sm">({doc.files[l].pages} {t('पेज', 'pages')}, {pdfSize(doc.files[l].bytes)})</span>
          </a>
        ))}
        <span className="text-sm text-gray-500">{t('जानकारी की तिथि', 'Information as of')}: {t(monthHi(doc.as_of), doc.as_of)}</span>
      </div>

      {doc.sections.map((s, i) => (
        <section key={i} className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">{t(s.heading_hi, s.heading_en)}</h2>
          <div className="overflow-x-auto bg-white rounded-xl border border-gray-200">
            <table className="w-full text-left text-[15px]">
              <thead>
                <tr className="bg-brand-500 text-white">
                  <th scope="col" className="px-3 py-2 font-semibold w-10">#</th>
                  {s.columns.map((c, k) => <th scope="col" key={k} className="px-3 py-2 font-semibold">{t(c.hi, c.en)}</th>)}
                </tr>
              </thead>
              <tbody>
                {s.rows.map((r, n) => (
                  <tr key={n} className="border-t border-gray-100 even:bg-gray-50 align-top">
                    <td className="px-3 py-2 text-gray-500">{n + 1}</td>
                    {r.map((c, k) => <td key={k} className={`px-3 py-2 ${k === 0 ? 'font-medium text-gray-900' : 'text-gray-700'}`}>{text(c)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      {doc.tips?.length > 0 && (
        <section className="mb-8 bg-brand-50 rounded-xl p-5">
          <h2 className="text-xl font-bold text-gray-900 mb-3">{t('परीक्षा के लिए ध्यान दें', 'Exam points')}</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-800">{doc.tips.map((x, i) => <li key={i}>{t(x.hi, x.en)}</li>)}</ul>
        </section>
      )}
      {doc.sources?.length > 0 && <p className="text-sm text-gray-500">{t('और पढ़ें', 'Further reading')}: {doc.sources.join('; ')}</p>}
    </div>
  )
}
