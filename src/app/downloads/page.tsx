import type { Metadata } from 'next'
import { getDownloads } from '@/lib/downloads'
import DownloadsList from './DownloadsList'

export const metadata: Metadata = {
  title: 'Free PDF Downloads for UPSC, RAS and State PCS',
  description: 'राष्ट्रीय उद्यान, संविधान के अनुच्छेद, इतिहास की तिथियाँ, प्रसिद्ध पुस्तकें और अन्य द्विभाषी PDF मुफ़्त डाउनलोड करें। Free bilingual revision PDFs: national parks, Constitution articles, history dates, famous books and more.',
  alternates: { canonical: '/downloads' },
}

export default function DownloadsPage() {
  const cards = getDownloads().map(({ id, title_hi, title_en, subject, summary_hi, summary_en, files }) =>
    ({ id, title_hi, title_en, subject, summary_hi, summary_en, files }))
  return <DownloadsList cards={cards} />
}
